# SMTP runtime — Ocarina Spa

Transactional email is SMTP-only. The runtime must provide these variables in the existing Coolify application; do not commit secret values:

- `SMTP_HOST`
- `SMTP_PORT` (defaults to 587)
- `SMTP_SECURE=true` only for implicit TLS, normally port 465
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM` (preferred) or existing `EMAIL_FROM`

Port 587 requires STARTTLS; plaintext authenticated SMTP is intentionally rejected. The application logs only generic SMTP status/error messages and does not log credentials or provider response bodies.

Legacy `RESEND_API_KEY` is no longer used by `src/lib/email-queue.server.ts`. Remove it from the production environment only after the Coolify operator has verified the SMTP variables and a controlled delivery receipt; this repository change does not itself alter provider settings.
