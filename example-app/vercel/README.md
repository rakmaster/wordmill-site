# Wordmill report form

Deploy with Vercel’s Root Directory set to `site` so Vercel discovers
`site/api/report.mjs` beside the static pages. Regenerate both with
`sh scripts/export-static.sh https://wordmill.app` from `example-app`.

Create a managed Cloudflare Turnstile widget and allow `wordmill.app` and any
other hostname that serves the form. Verify a sending domain with Resend.
A dedicated subdomain such as `mail.wordmill.app` lets you keep Porkbun’s
inbound forwarding for `support@wordmill.app`.

Set these values in the Vercel project’s Production environment and redeploy.

| Variable | Value |
| --- | --- |
| `TURNSTILE_SITE_KEY` | Widget site key |
| `TURNSTILE_SECRET_KEY` | Widget secret key |
| `RESEND_API_KEY` | Resend sending API key |
| `SUPPORT_FROM` | Address on the verified sending domain, such as `reports@mail.wordmill.app` |

Visit `/how-to/reporting` on the production domain and submit a test report.
Check that it reaches the forwarded support inbox and that Reply addresses
the email entered in the form. The GitHub issue link stays available.
