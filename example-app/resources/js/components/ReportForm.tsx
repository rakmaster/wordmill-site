import { useEffect, useRef, useState, type FormEvent } from 'react';

type Turnstile = {
    render: (element: HTMLElement, options: {
        sitekey: string;
        action: string;
        callback: (token: string) => void;
        'expired-callback': () => void;
        'error-callback': () => void;
    }) => string;
    reset: (id: string) => void;
    remove: (id: string) => void;
};

const turnstile = () => (window as Window & { turnstile?: Turnstile }).turnstile;
const fieldClass = 'mt-1 w-full rounded-lg border border-ink/20 bg-paper px-3 py-2 text-ink';
const unavailable = 'The report form is temporarily unavailable. You can use the GitHub link above.';

export default function ReportForm() {
    const container = useRef<HTMLDivElement>(null);
    const widget = useRef<string | undefined>(undefined);
    const [token, setToken] = useState('');
    const [sending, setSending] = useState(false);
    const [formError, setFormError] = useState('');
    const [status, setStatus] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        let script: HTMLScriptElement | undefined;

        async function load() {
            try {
                const config = await fetch('/api/report', { signal: controller.signal });
                if (!config.ok) throw new Error(unavailable);
                const { siteKey } = await config.json();
                if (typeof siteKey !== 'string') throw new Error(unavailable);

                const render = () => {
                    const api = turnstile();
                    if (!api || !container.current || controller.signal.aborted) return;
                    widget.current = api.render(container.current, {
                        sitekey: siteKey,
                        action: 'wordmill_report',
                        callback: (value) => { setToken(value); setFormError(''); },
                        'expired-callback': () => setToken(''),
                        'error-callback': () => {
                            setToken('');
                            setFormError('Verification is unavailable. Reload the page to try again or use GitHub.');
                        },
                    });
                };

                if (controller.signal.aborted) return;
                if (turnstile()) {
                    render();
                } else {
                    script = document.createElement('script');
                    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
                    script.async = true;
                    script.onload = render;
                    script.onerror = () => setFormError(unavailable);
                    document.head.append(script);
                }
            } catch {
                if (!controller.signal.aborted) setFormError(unavailable);
            }
        }

        void load();
        return () => {
            controller.abort();
            script?.remove();
            if (widget.current !== undefined) turnstile()?.remove(widget.current);
            widget.current = undefined;
        };
    }, []);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!token || sending) return;
        const form = event.currentTarget;
        const fields = Object.fromEntries(new FormData(form));
        setSending(true);
        setStatus('');
        try {
            const result = await fetch('/api/report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...fields, token }),
            });
            const data = await result.json();
            if (!result.ok || data.ok !== true) {
                setStatus(data.error ?? 'Could not send the report. Please try again.');
                return;
            }
            form.reset();
            setStatus('Your report was submitted.');
        } catch {
            setStatus('Could not confirm submission. Please try again.');
        } finally {
            setToken('');
            if (widget.current !== undefined) turnstile()?.reset(widget.current);
            setSending(false);
        }
    }

    return (
        <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-xl bg-paper-deep/50 p-5 ring-1 ring-ink/10">
            <h2 className="font-serif text-2xl font-semibold">Send a report to Wordmill support</h2>
            <p className="text-ink-soft">You can use this form without a GitHub account. Leave out private manuscript text and passwords.</p>
            <fieldset disabled={sending} className="grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2">Reply email
                    <input className={fieldClass} name="email" type="email" autoComplete="email" maxLength={254} required />
                </label>
                <label>Wordmill version
                    <input className={fieldClass} name="version" maxLength={80} required />
                </label>
                <label>Operating system
                    <input className={fieldClass} name="os" maxLength={120} required />
                </label>
                <label className="sm:col-span-2">Summary
                    <input className={fieldClass} name="summary" maxLength={180} required />
                </label>
                <label className="sm:col-span-2">What happened?
                    <textarea className={fieldClass} name="details" rows={6} maxLength={6000} required aria-describedby="report-details-help" />
                    <span id="report-details-help" className="text-sm text-ink-soft">Include what you expected and the steps to reproduce the problem.</span>
                </label>
            </fieldset>
            <div ref={container} />
            {formError && <p role="alert">{formError}</p>}
            <button className="rounded-full bg-rust px-5 py-2 font-medium text-white disabled:opacity-50" type="submit" disabled={!token || sending}>
                {sending ? 'Sending…' : 'Send report'}
            </button>
            <p role="status">{status}</p>
        </form>
    );
}
