const support = 'support@wordmill.app';
const response = (data, status = 200) =>
    Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

const limits = { email: 254, version: 80, os: 120, summary: 180, details: 6000, token: 2048 };

export async function handleReport(request, env = process.env, send = fetch) {
    const { TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, RESEND_API_KEY, SUPPORT_FROM } = env;
    if (request.method !== 'GET' && request.method !== 'POST') {
        return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
    }
    if (!TURNSTILE_SITE_KEY || !TURNSTILE_SECRET_KEY || !RESEND_API_KEY || !SUPPORT_FROM) {
        return response({ error: 'The report form is temporarily unavailable. You can use GitHub to report a problem.' }, 503);
    }
    if (request.method === 'GET') return response({ siteKey: TURNSTILE_SITE_KEY });

    const hostname = new URL(request.url).hostname;
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin) {
        return response({ error: 'Please submit the report from the Wordmill site.' }, 403);
    }
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
        return response({ error: 'Expected a JSON report.' }, 415);
    }

    let data;
    try {
        const body = await request.text();
        if (Buffer.byteLength(body) > 36_000) return response({ error: 'The report is too long.' }, 413);
        data = JSON.parse(body);
    } catch {
        return response({ error: 'The report could not be read.' }, 400);
    }
    for (const [field, limit] of Object.entries(limits)) {
        if (typeof data?.[field] !== 'string' || !data[field].trim() || data[field].length > limit) {
            return response({ error: 'Please complete each field within its length limit.' }, 400);
        }
        data[field] = data[field].trim();
    }
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)) {
        return response({ error: 'Please enter a valid reply email.' }, 400);
    }

    try {
        const verification = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: data.token }),
            signal: AbortSignal.timeout(8000),
        });
        if (!verification.ok) throw new Error('Verification unavailable');
        const result = await verification.json();
        if (!result.success || result.hostname !== hostname || result.action !== 'wordmill_report') {
            return response({ error: 'The verification expired or failed. Please try again.' }, 403);
        }

        const delivery = await send('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: SUPPORT_FROM,
                to: [support],
                reply_to: data.email,
                subject: 'Wordmill problem report',
                text: [
                    data.summary, `Wordmill: ${data.version}`, `Operating system: ${data.os}`,
                    `Reply email: ${data.email}`, '', data.details,
                ].join('\n'),
            }),
            signal: AbortSignal.timeout(8000),
        });
        if (!delivery.ok) throw new Error('Mail provider refused delivery');
        return response({ ok: true }, 202);
    } catch {
        return response({ error: 'The report could not be confirmed. Please try again in a moment.' }, 502);
    }
}

export default { fetch: (request) => handleReport(request) };
