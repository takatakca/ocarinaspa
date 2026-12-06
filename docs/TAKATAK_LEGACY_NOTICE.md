> **Current LIVE finding (2026-12-06 15:24 UTC):** GitHub Actions live run [#47666654692](https://github.com/takatakca/ocarinaspa/actions/runs/47666654692) confirms HTTP 200 but **no approved notice on either Ocarina homepage**; `/services` and TAKATAK `/transfert` respond 200. The 2026-11-07 release handoff below records the *historical* approved notice deployment, not today's live state. Current code change makes the notice the **default in production builds when the optional VITE_ flag is absent**. An explicit `VITE_TAKATAK_MIGRATION_NOTICE_HOME=false` remains the deliberate rollback. This does not repair a separate failed Coolify webhook/deployment or certify CRM lead receipt.

# Ocarina Spa → TAKATAK legacy transfer notice

**Prepared 2026-11-05. No live activation by this PR.** Based on merged [TAKATAK PR #254](https://github.com/takatakca/takatak-v1/pull/254).

## Why
The owner wants `ocarinaspa.ca` to show “Bonjour, notre serveur a déménagé !” with a clear **Demander mon transfert** button pointing to `https://takatak.ca/transfert`. Customers must **not** be locked into a MochaHost login, charged, or transferred automatically.

## Implemented
- `src/components/TakatakMigrationNotice.tsx`: branded, responsive notice with TAKATAK CTA and an Ocarina emergency/service fallback.
- `src/routes/index.tsx`: approved transition notice is the **default for production builds**. Setting `VITE_TAKATAK_MIGRATION_NOTICE_HOME=false` **at build time** restores the original spa homepage; `true` explicitly enables the notice. Development continues showing the service homepage when the setting is absent.
- `public/serveur-demenage.html`: static staging/preview copy, served at `/serveur-demenage.html` after this version is deployed. It is *not* automatically the homepage.

## Preconditions before activating the homepage
1. Verify `https://takatak.ca/transfert` is live, usable without login, and a controlled test request appears in TAKATAK's authorized lead inbox. Confirm `WEBSITE_LEADS_ENABLED` and its workspace routing.
2. Confirm a recent restorable Ocarina production backup and the rollback route. Do not modify domain DNS, mail records, database, Stripe, or service endpoints.
3. Deploy the app version to **staging**, verify `/serveur-demenage.html`, test in desktop/mobile and confirm service links and 819-913-7727 work.
4. Obtain owner/operations approval to replace this *active business homepage*. Ocarina Spa advertises emergency repair; maintain customer access to `/services` and phone support.
5. In the build environment of the **verified active Ocarina Coolify app**, keep `VITE_TAKATAK_MIGRATION_NOTICE_HOME=true` to pin the approved notice. When this optional setting is **absent**, new production builds also show the approved notice by default; an explicit `false` is the only rollback. Build/redeploy and verify both apex and www, revision and active Coolify image. The `VITE_` setting is compiled at build time, not an SSH/runtime secret.
6. Check root is notice, `/services` remains available, `/serveur-demenage.html` is available, transfer CTA lands at TAKATAK and creates a lead. Observe errors.

## Rollback
Set `VITE_TAKATAK_MIGRATION_NOTICE_HOME=false` **explicitly at build time**, rebuild and redeploy the previously validated application. **Removing the flag will no longer disable the notice**, by design, to prevent silent regression after a Coolify rebuild. The original homepage React code is preserved unmodified behind the toggle. No irreversible migration is done.

## Current hosting source of truth
Repository PR #2 documents Coolify vps2 for ocarinaspa.ca (rather than assuming current public site is served by MochaHost). Reconfirm live routing on release day. Do not deploy by copying static HTML onto an unknown cPanel root.

**Note:** GitHub merge or CI success alone does not prove live activation. This PR leaves the homepage in its original state by default.
