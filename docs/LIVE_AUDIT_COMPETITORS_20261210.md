# Ocarina Spa — live checkpoint and competitor benchmark

**Date:** 2026-12-10 (America/Toronto)  
**Repository:** `takatakca/ocarinaspa` — `main`  
**Scope:** public read-only web checks, GitHub repository/CI review, and publicly visible competitor positioning. No customer forms, CRM writes, payments, admin logins, private APIs, provider changes, or production credentials were used.

## Verified live and source state

- Latest public monitor run before this revision guard: [#48664285521](https://github.com/takatakca/ocarinaspa/actions/runs/48664285521), 2026-12-10 22:38 UTC (17:38 EST). Its job log records six successful HTTP/content checks: Miel Aissa apex/www, Ocarina apex/www, Ocarina `/services`, and TAKATAK `/transfert`.
- The Ocarina apex currently displays the approved “Bonjour, notre serveur a déménagé !” notice, the TAKATAK transfer link, and the emergency Ocarina phone fallback. `/services` remains publicly available.
- Latest Node release build run: [#48664285391](https://github.com/takatakca/ocarinaspa/actions/runs/48664285391), on `main` revision `1a59f9adfea68301bbcce520b5bb8e1ba58076e1`. Node 22 dependency install, pre-live gate, TypeScript, unit/SEO tests, standalone Node build, built-server revision verification and artifact packaging passed.
- The release workflow's `deploy` job was **skipped**. This workflow's deploy job only supports an explicitly confirmed legacy MochaHost target; the project notes identify Coolify as the actual host.
- The public monitor did not previously inspect `/ocarina-release.json`. Therefore the six PASS results establish current public content/availability, not which Git SHA is running in Coolify.
- A read-only seventh probe is being added on branch `fix/ocarina-release-revision-monitor-20261210`: it checks that the public `no-store` release manifest equals the exact `GITHUB_SHA` for the monitor run. Its result is pending the first post-merge run.

## Competitor benchmark

Public website review on 2026-12-10:

| Competitor | Public positioning observed | Practical lesson for Ocarina |
| --- | --- | --- |
| [SpaFixe](https://spafixe.ca/fr/) | Mobile service in Montréal, North Shore and South Shore; a photo-by-text intake flow; published starting prices including a $160 service call, $180 maintenance and $250 insurance estimate; highlights electrical troubleshooting. | Transparent price anchors and a low-friction photo intake reduce uncertainty. Ocarina should publish prices only after Matt approves its real service schedule, and offer SMS/photo intake only after the phone line and routing are verified. |
| [Les Pros du Spa](https://www.lesprosduspa.ca/en/cities-served/montreal) | Publishes granular Montréal neighbourhood coverage and claims more than 20 years focused on spa repair/maintenance, plus a work/parts guarantee. | Specific coverage and verifiable trust evidence help customers decide. Ocarina should publish only service areas and guarantees it can substantiate. |
| [Generation Spas](https://generationspas.com/) | Local Mirabel showroom, repair/service/parts and after-sales support; states it has operated since 1999. | Combine after-sales support and local presence with repair expertise; add only verified Ocarina credentials and real authorized job photography. |

### Ocarina opportunities visible without private business data

1. The public `/services` route repeats generic copy across service cards and currently renders awkward phrases such as “Service de entretien” / “Service de repair”; all cards send the visitor to the city selector. A small copy/CTA refinement is safe, but must be built and deployed through the actual Coolify pipeline.
2. A competitor's public starting prices are an advantage; Ocarina's live price schedule is not established in this repository. Do not invent or copy competitor prices.
3. Ocarina's site already lists repair categories, brands, an emergency fallback and service areas. Strengthen trust with authentic technician/job photos only with permission, and with real warranty/experience claims only after owner verification.
4. A photo-first intake could be useful, but do not present SMS as working until the phone number is confirmed SMS-capable and the authorized recipient/CRM path is tested.
5. Keep EN/ES scope honest. The project audit states that the entire invoicing, diagnostics, survey, legal/privacy and service flows are not yet route-by-route localized.

## Remaining hard blockers — not resolved here

- **Coolify deployment proof:** no Coolify/SSH action is available in this session. The active Coolify release SHA and server configuration cannot be read or changed here. GitHub's successful build and public HTTP monitor are not a substitute.
- **Database:** project notes record Matt's decision that Ocarina must leave Supabase for PostgreSQL on Coolify. The app still contains Supabase auth/RPC and 14 migrations. A safe migration requires owner-provided Coolify access, a complete backup and a verified restore. No migration was attempted.
- **Email:** project notes direct SMTP/Nodemailer only and state Resend is cancelled. The source still references Resend; separate SMTP branches already exist, so this branch deliberately does not duplicate that work.
- **MIMT phone approach:** PR #10 remains open and unreviewed; number cutover and customer message require Matt and client approval. No number change or message was made.
- **Financial/admin acceptance:** live Stripe account/webhook, Québec tax configuration, Supabase/PostgreSQL migration, authenticated `/admin/qa`, email provider and lead delivery need authorized real-environment evidence. No secret was read or changed; no payment/refund/order/lead was submitted.
- **Private Drive:** no Google Drive connector is available in this session. No Drive-only price/message or private hosting record was read.

## Next safe sequence

1. Merge the isolated read-only revision monitor only after its checks pass.
2. Confirm whether the public manifest matches the current main SHA. If it does not, stop: deploy/restore requires authorized Coolify access and a deliberate owner-approved release.
3. Have Matt resolve the database/SMTP/provider/acceptance gates and approve or reject the MIMT proposal; then continue the existing assigned branches rather than duplicate them.
4. After verified staging and backup, correct the public service-card copy and implement only owner-approved conversion improvements; re-run CI and the live monitor.

**Status: NOT 100% LIVE.** The public notice and service endpoint are responding, but current production revision, authenticated business acceptance, database migration, mail and lead/payment operations are not certified.
