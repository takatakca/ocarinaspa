# Ocarina Spa — SMTP / Nodemailer migration handoff

Date: 2026-12-09
Status: BLOCKED before code implementation; no production changes made.

## Verified repository state
- Repository: `takatakca/ocarinaspa`, default branch `main`.
- Main SHA at inspection: `48f650851dab6a742a44947e54ef8136e536decc`.
- PR #8 and PR #9 are merged. They are not open reconciliation targets.
- PR #10 is open: public-phone centralization and MIMT approach preparation. Preserve it; do not enable a phone override or initiate client contact without Matt's approval.
- Current `src/lib/email-queue.server.ts` sends through the Resend HTTP API using `RESEND_API_KEY`.
- Current `tests/email-delivery.test.ts` mock Resend HTTP calls.
- `package.json` and `package-lock.json` do not contain Nodemailer.

## Owner directive overrides historical notes
SMTP with Nodemailer only. Resend is cancelled; no Resend fallback, credentials, DNS verification or provider setup. MongoDB prohibited. PostgreSQL self-hosted on Coolify only. Do not claim a database migration until verified.

## Implementation still required
1. Add Nodemailer as a production dependency and regenerate the lockfile with npm in a working Node 22/npm environment. Do not hand-edit the lockfile.
2. Replace the Resend adapter with a server-only Nodemailer transport. Suggested runtime variables, pending owner/provider confirmation: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`. Validate required values and fail closed; never log credentials, message bodies or recipient PII.
3. Keep the existing boolean delivery contract so service-request and follow-up code creates durable undelivered tasks on SMTP failure.
4. Rewrite tests to mock Nodemailer transport creation/sendMail and cover missing config, accepted send, rejected send, timeout/network error and no sensitive logging.
5. Add a pre-live guard that rejects Resend SDK/API/key references and confirms SMTP-only configuration.
6. Run `npm ci`, `npm run prelive:check`, `npx vitest run tests/email-delivery.test.ts`, full `npm test`, TypeScript, `npm run build:node`, built-server smoke tests.
7. Reconcile PR #10 after reading its current diff/reviews; keep its phone/MIMT approval boundaries unchanged.
8. Configure SMTP secrets in the existing Coolify production app only after Matt supplies/approves the provider settings. Confirm sender authorization for `factures@ocarinaspa.ca`; establish the destination/forwarding for `info@ocarinaspa.ca`.
9. Deploy via the existing approved Coolify pipeline; verify exact deployed SHA, public routes, and one real received SMTP message. No customer email or external send without item-specific approval.

## Environment limitation encountered
A public Git clone was attempted from the available execution environment but DNS resolution for `github.com` failed. Without a functioning Node/npm build environment, a trustworthy regenerated `package-lock.json` and CI/test proof cannot be produced. No code, dependency, secret, or production setting was changed in this handoff.

## Production acceptance remains blocked
The repository's `LAUNCH_CHECKLIST.md` still lists migration, server-secret, live Stripe account/webhook/tax, admin QA, manual end-to-end, visual asset, localization and transactional email gates. The existing Drive hosting register also shows the Ocarina quote/payment/email flows were not accepted as live and the old Resend configuration steps are now superseded by the SMTP-only owner directive.

## Competitive observation
A direct Quebec repair competitor, Aloha Piscines & Spas, promotes repair of a broad range of spa brands, service requests/quotes, in-store help, and a long-standing local reputation. Ocarina's differentiators visible publicly include mobile repair, pre-diagnostic/error-code guidance, emergency winter messaging, and multi-region service. Best parity improvements to validate before coding: clear appointment/request status tracking, transparent service-area/availability confirmation, real technician/intervention photos, and a bilingual missed-call capture workflow. Source: https://www.alohaspas.ca/services/reparation-de-spas/ (public page; verify current commercial details before making claims).
