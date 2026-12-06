# Contrôle public LIVE — Miel Aissa / Ocarina Spa / TAKATAK transferts

**2026-12-06 — Taktak / GPT-6.** Source: GitHub main and authorized Drive hosting/merchant notes. This document is an operational runbook, not a live completion certificate.

## Actual observed public state on 2026-12-06

- `https://mielaissa.ca/`: public static message "Bonjour, notre serveur a déménagé !" and `https://takatak.ca/transfert` link observed. **This does not verify the WordPress/MySQL database, WooCommerce customer records, orders, or checkout.**
- `https://ocarinaspa.ca/`: public spa-repair homepage observed, **not** the owner-approved TAKATAK moved notice, although the Nov 6 WORKLOG records an earlier manually deployed notice. Main's `src/routes/index.tsx` still enables the notice **only when** `VITE_TAKATAK_MIGRATION_NOTICE_HOME=true` at build time. This is a public regression to investigate in the actual Coolify deployment; GitHub cannot persist the Coolify setting.
- `https://takatak.ca/transfert`: source contains a public FR/EN transfer form, but this session's public-site fetch was unsuccessful; neither its live page rendering nor actual Lead Inbox receipt is certified. The prior TAKATAK Nov 20 production audit reported `503 not_enabled` from `/api/public/website-requests`; that historic result must not be projected onto the present without an authenticated live receipt.

## What this repository adds

- `scripts/verify-live-transfer-notices.mjs` checks apex and www for both notice domains, Ocarina's `/services` route, and the public `/transfert` form. It verifies HTTP 200, expected content, allowed redirect host, and that the public notices link to TAKATAK rather than to a required MochaHost login.
- `.github/workflows/live-transfer-notices.yml` runs on `main` push, manual dispatch and once every hour; PR execution checks script syntax without executing network requests. A failing public URL causes a **red Action job**, not a false success. A seven-day sanitized JSON receipt and Action step summary preserve each check's timestamp/HTTP status.
- The monitor does **not** submit leads, query private clients, verify WordPress database tables, authorize a domain transfer, change DNS, mail, prices or payments, prove signed-in user flows, or self-heal a broken deployment. No secrets are needed or written. HTTP failures can also be temporary provider connectivity issues; inspect repeated evidence before changing production.

## LIVE receipt and subsequent production-default correction (2026-12-06)

[GitHub Actions run #47666654692](https://github.com/takatakca/ocarinaspa/actions/runs/47666654692), actual public HTTP requests at 15:24 UTC, **failed honestly**: Miel Aissa apex/www both PASS 200 with moved notice + transfer link; Ocarina apex/www both FAIL 200 with normal homepage (notice absent); `ocarinaspa.ca/services` PASS 200; `takatak.ca/transfert` PASS 200 with transfer form. Four of six checks passed. This is **not** a customer lead receipt or an authenticated business acceptance check.

A follow-up code correction changes only the **production build fallback** in `src/routes/index.tsx`: when the optional `VITE_TAKATAK_MIGRATION_NOTICE_HOME` is missing, the previously approved notice remains enabled. Explicit `false` keeps the rollback path; the emergency `/services` route and phone number remain unchanged. The Node release verification and CI must cover unset, true and false builds. **Source merge alone is not LIVE remediation:** the actual active Coolify app still needs to rebuild/redeploy the fixed commit and a fresh public six-check receipt must pass before reporting that the Ocarina regression is fixed.

## Exact next LIVE fixes (do not re-run an old deployment blindly)

1. In the **actual** Ocarina Coolify app and its build environment, inspect current `VITE_TAKATAK_MIGRATION_NOTICE_HOME` and active served commit/image. Persist `true` at **build time**, rebuild and redeploy using the existing approved rollback image. Verify apex + www present the intended notice, `/services` still responds, and `ocarina-release.json` matches the deployed SHA. Do not destroy the spa website or payment/invoice data.
2. In TAKATAK production, verify real `/transfert` load and (only with an authorized controlled request) confirm that `WEBSITE_LEADS_ENABLED` and `WEBSITE_LEADS_CLIENT_ID` are configured and a reference is received in the correct authorized Lead Inbox. The existing public email fallback requires the visitor to **send** the email and is not equivalent to CRM receipt.
3. Resolve the separately documented TAKATAK scheduler failure: issue #522 records an actual Actions run with empty `CRON_SECRET`; owner configures the matching production secret in GitHub Actions and re-runs the scheduled route. Current-main Coolify release gates also require authorized webhook/token settings. Never copy secrets into GitHub source, Drive notes or ChatGPT.
4. For Miel Aissa, diagnose and restore actual WordPress/MySQL health independently from the static notice. Obtain a verified full files + SQL backup and respect the owner's rejected Node prototype and required faithful clone. Preserve WooCommerce, coupons, inventory, invoices, customer loyalty `[mielaissa_points]`, `_miel_diamonds` and `/en-ca/games/`.
5. Existing Ocarina owner/provider tasks O-02–O-05 (Supabase service role, Resend verified sender, Stripe webhook/taxes, email forwarder) remain distinct. Confirm them in real provider accounts before certifying invoice, lead or payment handling. Never alter mail DNS or billing to merely satisfy a monitor.

## One direct competitor: Hostinger

- Hostinger advertises **managed website migration** bundled without a migration fee for eligible purchased hosting, and a **client-visible migration tracker** with pending, in progress, completed and needs-attention states.
- Official references:
  - https://www.hostinger.com/website-migration
  - https://www.hostinger.com/support/8385661-how-to-check-the-website-migration-status-in-hostinger/
- Current TAKATAK `/transfert` gives a submission reference but no verified real authenticated customer status tracker. A future feature should bind status to authorized request ownership and actual Lead Inbox records; **never** expose a bare reference status endpoint that leaks a customer's domain, name, email or billing. The explicit TAKATAK managed service currently proposes **CAD 500 + taxes** as a one-time, quote-approved operation; Hostinger's free offering does not authorize an unapproved change to TAKATAK pricing.
- **Immediate safe addition**: this independent LIVE availability/drift monitor checks real customer-facing endpoints each hour and retains operational receipts. It improves observability but **does not provide full status-tracker parity or complete business migration**.

## Claim discipline

PR/CI success means only source checks are complete. The monitor must run against production and produce its own receipt; a successful web GET does not prove form submission or provider billing. Report **not 100% complete** until live record-creation, Ocarina notice, Miel data recovery, and required owner/provider gates are proven.
