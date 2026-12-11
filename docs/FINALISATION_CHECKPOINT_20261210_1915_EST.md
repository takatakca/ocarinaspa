# Ocarina — finalisation checkpoint — 2026-12-10 19:15 EST

## Rotation screen 8 — second pass

Source baseline at start: `1a59f9adfea68301bbcce520b5bb8e1ba58076e1`.

### Newly verified
- Fresh public read of `https://ocarinaspa.ca/`: approved TAKATAK moved-server notice is served today, with transfer CTA, existing-account CTA, emergency phone and /services fallback.
- Fresh public read of `https://ocarinaspa.ca/services`: HTTP content available; Ocarina services remain reachable.
- Fresh public read of `https://ocarinaspa.ca/en`: English landing content exists, but service-request form and much of the footer remain French. EN is therefore overview/partial, not full route-by-route localization.
- Fresh public read of `https://ocarinaspa.ca/confidentialite`: privacy policy exposes purposes, providers, consent choices and access/rectification/withdrawal rights; it names only the privacy role, not Pierre Lévesque.
- Public reads of `www.ocarinaspa.ca`, `/ocarina-release.json`, `/es` and `https://takatak.ca/transfert` were unavailable through the current public fetcher. This is not evidence they are down.
- Source search confirms `src/site.config.ts` still has `privacyOfficer.name: undefined`.
- Source search confirms `src/lib/email-queue.server.ts` still sends directly through Resend using `RESEND_API_KEY`; SMTP-only requirement is not met.
- Source search confirms public service requests are inserted server-side into Supabase/PostgreSQL table `service_requests`.
- Connected Supabase project `jbdkvdowxwrwyuhglxgu` rejected project/migration/SQL/advisor reads with permission denied. No re-authentication, password or code flow was attempted.
- GitHub core REST endpoints returned 403 rate-limit exceeded. No rate-limit reset was attempted. Git object creation remained available.

### Direct competitor improvement
SpaFixe publicly presents a low-friction three-step intake centered on sending a spa/model photo and getting service. Safe Ocarina improvement: show a clear three-step intake and ask clients to prepare model/nameplate information/photo before service. Do not promise SMS or photo upload until the receiving channel is implemented and verified.

### Remaining technical work
1. Replace Resend transport with SMTP-only implementation; update env contract, runtime status, tests and docs. Keep credentials outside GitHub.
2. Set Loi 25 responsible person to Pierre Lévesque and complete EN/ES legal/privacy + essential customer flows, or explicitly label EN/ES as overview-only until complete.
3. Integrate the three-step service-intake improvement without inventing pricing or an unverified receiving channel.
4. Run CI for the resulting exact head.
5. Deploy through the existing Coolify Ocarina application, then compare `ocarina-release.json` revision with source/deployed SHA.
6. Obtain a fresh public monitor receipt proving apex + www notice, /services and TAKATAK /transfert.
7. Verify real PostgreSQL migrations/RLS and SMTP delivery with authorized provider access.
8. Verify an authorized TAKATAK Lead Inbox receipt using a controlled request only when access is available.

### Constraints honored
- Drive bypassed; no Google reconnect.
- Chrome bypassed.
- No sign-out, purchase, payment, provider reset, rate-limit reset, password/code entry, secret extraction or disconnect.
- Do not send closure mail or declare 100% until all LIVE gates above are evidenced.
