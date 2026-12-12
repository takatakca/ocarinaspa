> **Preuve LIVE finale — 2026-12-11 19:43 EST — ChatGPT (note d'agent; pas approbation Matt ni signature cryptographique) :** le contrôle public [#48907780144](https://github.com/takatakca/ocarinaspa/actions/runs/48907780144) est terminé **SUCCESS 7/7 PASS**. Le premier essai de ce run avait été marqué cancelled malgré des étapes de probe réussies; le job public GET a été relancé explicitement et la seconde tentative est terminée SUCCESS. Résultats actuels : Miel Aissa apex/www — HTTP 200 et assertion avis statique de déménagement + lien TAKATAK satisfaite; Ocarina apex/www — PASS; manifeste de révision non caché — PASS; /services — PASS; TAKATAK /transfert — PASS. Reçu : [artefact 16587155045](https://github.com/takatakca/ocarinaspa/actions/runs/48907780144/artifacts/16587155045).
>
> **Chronologie des changements observés :** le contrôle immédiatement précédent [#48860482488](https://github.com/takatakca/ocarinaspa/actions/runs/48860482488) avait échoué 5/7, car les deux réponses Miel Aissa renvoyaient HTTP 200 sans satisfaire l'assertion de contenu. La vérification ultérieure a obtenu 7/7 sans changement effectué par cet agent sur Miel, ni assouplissement du moniteur. Il s'agit donc d'un résultat public plus récent; l'échec antérieur demeure conservé comme historique.
>
> **Révision publique et PR #14 :** le manifeste Ocarina indique toujours l'application 2a4b5e9463f335e8bc8cf0a84d9b1d39453f6b87; les commits main postérieurs sont des notes uniquement. Node release main [#48907780082](https://github.com/takatakca/ocarinaspa/actions/runs/48907780082) SUCCESS, y compris serveur/révision et artefact; deploy SKIPPED, car ce workflow ne publie pas vers Coolify. PR [#14](https://github.com/takatakca/ocarinaspa/pull/14) reste OPEN / UNMERGED, mergeable=false, head 49d01227644e944f411eaeece18b9ac0b058c63d. CI exact head : Node [#48859619636](https://github.com/takatakca/ocarinaspa/actions/runs/48859619636), migration/notice [#48859619538](https://github.com/takatakca/ocarinaspa/actions/runs/48859619538), syntaxe moniteur [#48859619524](https://github.com/takatakca/ocarinaspa/actions/runs/48859619524) — SUCCESS. Son public-live-probe reste SKIPPED sur événement PR; EN/ES de PR #14 ne sont donc pas encore certifiés LIVE.
>
> **Garde-fous / blocages :** aucun changement Miel, aucune règle d'assertion abaissée, aucun merge ni déploiement Coolify; aucun mail, lead, paiement, secret, base de données, reset, logout ou action fournisseur. Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE, aucun outil Drive n'est disponible dans cette session; pas d'écriture ni de reconnexion. La note finale correspondante a été consignée dans WORKLOG.md et un commentaire de suivi a été ajouté sur PR #14.
>
> **Suite propriétaire/opérateur :** conserver la surveillance des deux domaines Miel afin de détecter toute régression; la PR #14 et ses routes /en et /es nécessitent encore publication par opérateur Coolify autorisé puis validation publique dédiée. Les autres blocages de cutover/acceptance restent ci-dessous.
>
> — ChatGPT, agent rédacteur; ni signature cryptographique ni approbation de Matt.
>
> **Relevé direct — 2026-12-11 19:42 EST — ChatGPT (note d'agent, non-approbation Matt et non-signature cryptographique) :** le moniteur public [#48860482488](https://github.com/takatakca/ocarinaspa/actions/runs/48860482488) a été relancé sur son seul job public GET et termine toujours **FAIL 5/7**. Résultats frais : Miel Aissa apex et www — HTTP 200, mais assertion de contenu « static moved notice and TAKATAK transfer link » toujours absente; Ocarina apex, www, manifeste, /services et TAKATAK /transfert — **PASS 5/5**. Le manifeste public Ocarina correspond exactement au main courant au moment de la sonde (2a4b5e9463f335e8bc8cf0a84d9b1d39453f6b87), et non au head PR #14. Reçu expurgé : [artefact 16586794604](https://github.com/takatakca/ocarinaspa/actions/runs/48860482488/artifacts/16586794604). Le Node main [#48860482455](https://github.com/takatakca/ocarinaspa/actions/runs/48860482455) est SUCCESS (build/tests/serveur/révision); le job deploy est SKIPPED, ce workflow ne publie pas sur Coolify.
>
> **PR #14 en direct :** toujours OPEN / UNMERGED, mergeable=false, head 49d01227644e944f411eaeece18b9ac0b058c63d. CI de ce head : Node [#48859619636](https://github.com/takatakca/ocarinaspa/actions/runs/48859619636) SUCCESS; validation migration/notice [#48859619538](https://github.com/takatakca/ocarinaspa/actions/runs/48859619538) SUCCESS; syntaxe moniteur [#48859619524](https://github.com/takatakca/ocarinaspa/actions/runs/48859619524) SUCCESS; le job public-live-probe est SKIPPED sur événement PR par conception. Aucun événement de fusion opérateur observé. EN/ES de cette PR ne sont donc pas certifiés LIVE. Ne pas confondre le marqueur main ci-dessus avec le head de PR #14.
>
> **Garde-fous maintenus :** aucune assertion ni aucun seuil du moniteur abaissé; aucune correction spéculative sur Miel; aucune fusion ou publication Coolify; aucun courriel, lead, paiement, secret, base de données, reset, logout ou action fournisseur. Google Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE et aucun outil Drive n'est exposé ici; aucune écriture/reconnexion effectuée.
>
> **Actions propriétaire/opérateur :** (1) examiner les corps HTTP actuels apex/www Miel afin d'expliquer pourquoi ils ne satisfont pas l'assertion, puis corriger le site uniquement sur preuve et avec autorisation; ne pas affaiblir le contrôle; (2) publication PR #14 seulement via opérateur Coolify autorisé, puis exiger les sondes live /en et /es PASS; (3) autres blocages d'exploitation déjà consignés ci-dessous, sans exécuter de geste sensible sans autorisation.
>
> — ChatGPT, agent rédacteur; ce reçu n'est ni une signature cryptographique ni un accord de Matt.
>
> **Reçu actualisé — 2026-12-11 14:38 EST — ChatGPT (statut agent, non-approbation Matt) :** dernier moniteur main [#48860250170](https://github.com/takatakca/ocarinaspa/actions/runs/48860250170) **FAIL 5/7**. Les cinq contrôles Ocarina réussissent : apex, www, manifeste de révision, /services et transfert TAKATAK. Les deux assertions Miel Aissa (apex/www) sont en échec malgré HTTP 200. Le lecteur externe montre, avec un crawl vieux de cinq jours, l'avis de déménagement et un CTA transfert sur l'apex; www et le corps brut du runner ne sont pas accessibles. Aucun changement du site Miel ni affaiblissement du moniteur n'a été entrepris. Le dernier Node main [#48860250166](https://github.com/takatakca/ocarinaspa/actions/runs/48860250166) est encore IN_PROGRESS au dernier contrôle.
>
> PR #14 reste ouverte/non fusionnée et non LIVE; son CI source exact a réussi, mais son public-live-probe est skippé sur événement PR. Les nouveaux avis /en et /es ne peuvent être certifiés qu'après publication Coolify autorisée puis nouvelle sonde publique. Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune écriture/reconnexion. PR #10 MIMT reste ouverte et non approuvée. Aucun mail, lead, paiement, secret, DB, logout, reset ou action Coolify n'a été fait.

> **État final — 2026-12-11 14:37 EST — ChatGPT (note de statut de l'agent, non-approbation de Matt) :** PR [#14](https://github.com/takatakca/ocarinaspa/pull/14) reste OUVERTE / NON fusionnée, prête après CI mais bloquée avant LIVE par la publication Coolify autorisée. Le code de la branche fix/language-scope-honesty-20261211 (head source testé cf02fdc63700b1ab260f53aaa4c2a3b5c86fc3d4) a passé [Node CI #48859256835](https://github.com/takatakca/ocarinaspa/actions/runs/48859256835), [validation migration/notice #48859257119](https://github.com/takatakca/ocarinaspa/actions/runs/48859257119) et [syntaxe moniteur #48859256890](https://github.com/takatakca/ocarinaspa/actions/runs/48859256890). Les commits de note plus récents sur la branche n'ont pas modifié le code applicatif. Cette PR ajoute les avertissements de portée EN/ES, des textes alt honnêtes, les notes checklist/pré-live, des tests et deux contrôles GET publics; le probe public est ignoré sur événement PR, donc ces deux routes ne sont pas encore prouvées LIVE. Le statut a été commenté sur la PR (commentaire #7632322161).

> **Reçu main le plus récent :** moniteur public [#48860053138](https://github.com/takatakca/ocarinaspa/actions/runs/48860053138) **FAIL 6/7**. PASS : Miel Aissa apex/www; Ocarina apex/www; manifeste de révision; Ocarina /services. FAIL : TAKATAK /transfert — TypeError, aucune réponse HTTP. L'artefact expurgé est retenu dans le run. La sonde n'a écrit aucune donnée. Le lecteur web externe ne peut pas ouvrir /transfert; /en n'est visible qu'avec un crawl ancien (quatre mois) sans le nouvel avertissement, et /es n'est pas accessible par ce lecteur. Ces observations ne prouvent pas le nouveau contenu EN/ES sur la production.

> Le Node de main [#48860052762](https://github.com/takatakca/ocarinaspa/actions/runs/48860052762) était encore en attente de runner lors du contrôle; le dernier Node terminé avant ce checkpoint [#48858467129](https://github.com/takatakca/ocarinaspa/actions/runs/48858467129) avait réussi. Le workflow de déploiement ignore son job deploy parce qu'il cible MochaHost, pas le Coolify actuel. Le manifeste prouve le marqueur source servi, mais aucun accès Coolify n'est disponible pour confirmer l'image/conteneur ou publier PR #14.

> **Drive :** Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE. Aucun accès d'écriture Drive, reconnect ou contournement. Notes GitHub seulement.

> **Blocages propriétaires restants :** autorisation et accès opérateur Coolify pour déployer PR #14; rétablir ou diagnostiquer /transfert et obtenir le reçu public HTTP; migration Supabase vers PostgreSQL Coolify avec backup complet, restauration testée, migration schéma/données/auth et validation RLS/tenant; accès /admin/qa pour Stripe/webhooks/taxes/Interac/cron; preuve SMTP réelle (aucun email envoyé); Lead Inbox contrôlé nécessitant une écriture client (non tenté); décision Matt/client sur PR #10 MIMT (laissée intacte). Aucun reset, logout, paiement, achat, secret, migration DB, action serveur ou email n'a eu lieu.

> — ChatGPT, agent rédacteur (pas de signature cryptographique ni de consentement propriétaire).

> **Clôture du travail autonome — 2026-12-11 14:34 EST — ChatGPT (statut rédigé par l'agent; pas une autorisation de Matt) :** PR [#14](https://github.com/takatakca/ocarinaspa/pull/14) reste OUVERTE et NON fusionnée. La branche `fix/language-scope-honesty-20261211` contient les clarifications EN/ES « overview », les notes visibles signalant que des parcours légaux/compte/facture/paiement peuvent rester en français, les textes alternatifs honnêtes pour les illustrations synthétiques, l'actualisation de la checklist et du pré-live audit, le test de régression et les deux sondes GET publiques exigeant les nouveaux messages sur `/en` et `/es`.
>
> **CI exact du code :** Node release [#48859256835](https://github.com/takatakca/ocarinaspa/actions/runs/48859256835) SUCCESS; validation migration/notice [#48859257119](https://github.com/takatakca/ocarinaspa/actions/runs/48859257119) SUCCESS (trois modes et vérification de serveur); syntaxe moniteur [#48859256890](https://github.com/takatakca/ocarinaspa/actions/runs/48859256890) SUCCESS. Le public-live-probe est ignoré sur événements PR par conception; les nouvelles routes EN/ES ne sont donc pas prouvées LIVE. La revue Claude automatique a été ignorée faute de crédits; diff inspecté manuellement et aucune règle PASS/FAIL affaiblie.
>
> **Preuve de production actuelle, distincte de la PR :** moniteur de `main` [#48858467249](https://github.com/takatakca/ocarinaspa/actions/runs/48858467249) SUCCESS 7/7 et Node build [#48858467129](https://github.com/takatakca/ocarinaspa/actions/runs/48858467129) SUCCESS. Le job deploy de ce workflow est SKIPPED car il vise l'ancien MochaHost, pas Coolify. La comparaison Git confirme que main depuis le marqueur applicatif `81e85301361063725d342f6b114afc74415c8aa5` n'a reçu que deux notes (`WORKLOG.md` et ce fichier); le code de la PR #14 n'est donc pas déployé. PR #14 reste ouverte jusqu'à la publication par un opérateur Coolify autorisé. Après publication, les deux nouvelles sondes doivent passer pour prouver l'affichage public EN/ES.
>
> **Drive :** le catalogue du connecteur renvoie `DISABLED_BY_ADMIN` et `NOT_AVAILABLE`; aucun outil ni contexte navigateur exploitable. Aucune note Drive n'a été écrite, aucun reconnect tenté. Seules les notes GitHub sont synchronisées.
>
> **Autres blocages propriétaires :** migration Supabase vers PostgreSQL Coolify avec sauvegarde complète, restauration testée, migration schéma/données/auth et validation RLS; accès authentifié `/admin/qa` et validation Stripe/webhook/TPS/TVQ/Interac/cron; preuve de livraison SMTP (aucun email envoyé); receipt Lead Inbox contrôlé (aucune donnée client écrite); PR #10 MIMT laissée ouverte et non approuvée. Aucun reset, logout, paiement, secret ou changement de fournisseur/serveur n'a été fait.
>
> — ChatGPT, agent rédacteur (signature de statut, pas signature cryptographique ni consentement de Matt).

> **Début de travail — 2026-12-11 09:40 EST · ChatGPT :** audit préliminaire signé par l'agent. La seule tâche de code retenue est une clarification éditoriale/accessibilité sans effet backend : signaler clairement que /en et /es sont des aperçus, et décrire les visuels synthétiques comme des illustrations plutôt que comme des photos d'employés. AGENTS.md, LAUNCH_CHECKLIST.md, PRE_LIVE_AUDIT.md, WORKLOG.md et le reçu public 7/7 ont été relus. Google Drive a été recherché via le catalogue d'intégrations et retourne DISABLED_BY_ADMIN / installation NOT_AVAILABLE; aucun outil Drive n'est installé, aucune écriture ni reconnexion n'est possible ici. Aucun formulaire client, courriel, paiement, secret ou action d'hébergement ne sera utilisé.

> **Dernière revalidation — 2026-12-11 09:37 EST:** public monitor [run #48804373638](https://github.com/takatakca/ocarinaspa/actions/runs/48804373638) **SUCCESS 7/7**: Miel Aissa apex/www, Ocarina apex/www, Ocarina release marker, /services, TAKATAK /transfert. Reçu expurgé: artifact 16532676613. Le manifeste public /ocarina-release.json retourne maintenant cd3e1584fa3e58b45c44548143cec4f5e01554c6; main à cette vérification était 8c610e4b11799d95bc3a536a4ec03982626b841d, et le seul écart depuis le marqueur est WORKLOG.md. Le code applicatif est donc au dernier commit qui modifie le site. Le build Node exact de ce commit applicatif [#48804017903](https://github.com/takatakca/ocarinaspa/actions/runs/48804017903) est SUCCESS; le run postérieur de documentation seule #48804373692 était encore en attente de runner.
>
> Aucun accès direct Coolify/SSH n'a été utilisé : le marqueur public confirme la révision source servie, mais l'ID d'image/containeur et la configuration active ne sont pas lisibles ici. Les autres blocages (migration PostgreSQL, admin QA, Stripe/taxes/Interac/cron, SMTP réel, Lead Inbox, autorisation MIMT et Google Drive) demeurent ceux énumérés ci-dessous.

> **Suivi final — PR #13 fusionnée, 2026-12-11 09:36 EST:** PR [#13](https://github.com/takatakca/ocarinaspa/pull/13) merged at 09:35:33 EST (commit `cd3e1584fa3e58b45c44548143cec4f5e01554c6`). It corrects the monitor's false success wording for failed content assertions; PASS/FAIL criteria were not relaxed. Exact-head PR CI passed: syntax run [#48803816513](https://github.com/takatakca/ocarinaspa/actions/runs/48803816513), Node release run [#48803816385](https://github.com/takatakca/ocarinaspa/actions/runs/48803816385) SUCCESS (prelive, TypeScript, tests, Node build, server/revision verification, artifact).
>
> Post-merge public monitor [#48804017848](https://github.com/takatakca/ocarinaspa/actions/runs/48804017848) is **SUCCESS 7/7**: Miel Aissa apex/www, Ocarina apex/www, Ocarina live release revision, Ocarina `/services`, TAKATAK `/transfert`. The public release marker `c9cd77b5c6414a51446f4eb7fafa617c189a2d45` is an ancestor of main `cd3e1584fa3e58b45c44548143cec4f5e01554c6`; all later changes are docs/monitor-only. Sanitized receipt artifact ID `16534435291`. The final-main Node release [#48804017903](https://github.com/takatakca/ocarinaspa/actions/runs/48804017903) is **SUCCESS**; its deploy job is **SKIPPED** because the workflow only deploys to legacy MochaHost, whereas production hosting is Coolify.
>
> **100% LIVE still blocked:** the live app is running the previously verified application-source marker, but no authorized Coolify action/session exists to verify active container image or perform/confirm a Coolify deploy. Application data still uses Supabase `supabaseAdmin`, not PostgreSQL on Coolify; no `DATABASE_URL`/PostgreSQL driver implementation was found. A complete authorized backup, restore test, schema/data/auth migration and RLS/tenant validation are outstanding. `/admin/qa` is not accessible here, so Stripe live account/webhook, TPS/TVQ rates, Interac, cron, admin allow-list, Google/Facebook destinations and migrations are not certified. SMTP-only code exists, but actual Coolify SMTP values and live delivery cannot be verified; no email/test email was sent. Public transfer page works, but no controlled request was submitted and no Lead Inbox receipt exists; that would write customer data and could trigger email. PR #10 MIMT remains open/unapproved and existing number is unchanged.
>
> **Google Drive** remains unavailable: connector `DISABLED_BY_ADMIN`, installation policy `NOT_AVAILABLE`; local browser requires its originating connected context. This session cannot update the Drive note and did not attempt reconnect or workaround. GitHub notes are updated and reread.
>

> **Fusion et reçu LIVE — 2026-12-11 09:31 EST:** PR [#12](https://github.com/takatakca/ocarinaspa/pull/12) merged (squash commit `63018f8164896c1b0e31ec1d3e010b8458fb549c`). Le moniteur public post-fusion [run #48803127104](https://github.com/takatakca/ocarinaspa/actions/runs/48803127104) est **SUCCESS 7/7** : Miel Aissa apex/www, Ocarina apex/www, manifeste de révision Ocarina, `/services`, TAKATAK `/transfert` — tous HTTP 200 / contenu attendu. Le manifeste public reste au commit applicatif `99a78a03017609b66011e4cccb32de138e888355`; main est `63018f8164896c1b0e31ec1d3e010b8458fb549c`. La comparaison de l'historique complet a confirmé que les commits depuis ce marqueur ne touchent que le workflow du moniteur, `WORKLOG.md` et les notes Markdown; **aucun changement de code applicatif n'est en attente de déploiement**. Reçu expurgé conservé dans l'artefact 16531007438.
>
> Le build de publication Node [run #48803127184](https://github.com/takatakca/ocarinaspa/actions/runs/48803127184) est **SUCCESS** : Node 22, installation, pré-live, TypeScript, tests, build Node, vérification HTTP/manifeste et artefact. Son job `deploy` est **SKIPPED** : le workflow ne déploie que sur l'ancien MochaHost, alors que le site utilise Coolify. Ce succès CI ne constitue donc pas une preuve de conteneur Coolify redéployé ni d'acceptation authentifiée.
>
> **Blocages finaux inchangés :** PostgreSQL sur Coolify non réalisé/non prouvé (handler de demandes et client serveur utilisent encore Supabase; aucune implémentation `DATABASE_URL`/PostgreSQL repérée). Le passage demande accès autorisé, sauvegarde complète, restauration testée, migration schéma/données/auth et validation RLS/tenant. Les secrets/env Coolify et `/admin/qa` restent inaccessibles; SMTP est implémenté mais livraison réelle non testée (aucun courriel n'a été envoyé selon l'instruction). Stripe live/compte/webhook, TPS/TVQ, Interac, cron, destinataires sociaux, allow-list admin et migration DB sont encore à vérifier dans le vrai environnement. Le formulaire `/transfert` répond, mais aucun lead de contrôle n'a été créé ni reçu dans le Lead Inbox (aucune écriture de données client). PR #10 (bascule téléphonique MIMT) demeure ouverte et non approuvée; le numéro reste inchangé.
>
> **Google Drive :** le connecteur Google Drive est marqué `DISABLED_BY_ADMIN` / `installation_policy=NOT_AVAILABLE`; aucune action Drive n'est disponible ici. Le navigateur demande le contexte d'origine connecté. Aucune reconnexion ou tentative de contournement n'a été faite; seuls les fichiers GitHub ont été mis à jour.
>

> **Reprise finale — 2026-12-11 09:21 EST:** latest main is `99a78a03017609b66011e4cccb32de138e888355`. Node release run [#48799149240](https://github.com/takatakca/ocarinaspa/actions/runs/48799149240) succeeded end-to-end (Node 22, install, prelive, TypeScript, tests, build, built-server revision verification, artifact); the deploy job was skipped because this workflow deploys only the legacy MochaHost target, not Coolify. Public monitor [#48799149245](https://github.com/takatakca/ocarinaspa/actions/runs/48799149245): six checks pass (Miel apex/www, Ocarina apex/www, `/services`, TAKATAK `/transfert`); the seventh returns HTTP 200 with a valid no-store marker but sees live revision `28886b4bc1ecb445e3acf3afeb61860878bc69d4` vs expected `99a78a03017609b66011e4cccb32de138e888355`. GitHub compare of those revisions confirms that only `WORKLOG.md` and `docs/OWNER_ACTIONS.md` changed, so the app-source tree has not changed since the live marker; this is documentation-only revision drift, not proof of an app-code mismatch. A read-only monitor correction is prepared in PR #12 to accept an older ancestor marker only when every intervening path is documentation or monitor infrastructure; application-code changes still fail until deployed. Authenticated `/admin/qa` is not accessible here.
>
> **Production gates still open:** the current public service-request handler still writes to Supabase via `supabaseAdmin`; the backend client requires `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`, and the package/runtime has no PostgreSQL driver or `DATABASE_URL` evidence. The mandated PostgreSQL-on-Coolify cutover therefore remains unproven and requires owner-authorized full backup, restore test, schema/data/auth migration and RLS/tenant validation. SMTP code is present, but Coolify environment values and authenticated delivery status are not accessible; no email was sent or test-send attempted under the no-email instruction. Stripe live account/webhook, TPS/TVQ, Interac, admin gates, scheduled reconciliation, Google/Facebook destinations and mailbox forwarding remain unverified in `/admin/qa` or provider accounts. A controlled service-request/Lead Inbox receipt was not created because it would write customer lead data and can trigger email. PR #10 MIMT phone change remains unapproved; existing number stays unchanged.
>
> **Drive:** the Google Drive connector is disabled by the workspace administrator and cannot be connected from this session (`installation_policy=NOT_AVAILABLE`); no Drive document was changed, no reconnect or alternate account was attempted. A GitHub checkpoint records the full evidence and this limitation.

> **Fresh follow-up — 2026-12-11 00:22 EST:** public recovery confirmed. Exact monitor rerun #48687055672 / job 149764469347 gives Ocarina apex PASS 200, www PASS 200, /services PASS 200, and TAKATAK `/transfert` PASS 200. The public release marker now matches documentation head `28886b4bc1ecb445e3acf3afeb61860878bc69d4`; the monitor still compares against historical application SHA `42535876…`, so that revision check fails only because later documentation commits auto-deployed. Authenticated `/admin/qa` is still unavailable in this Chat context because browser access requires user approval/origin context and was declined. The LIVE/source head still writes `service_requests` through `supabaseAdmin` and exposes no direct `DATABASE_URL`/PostgreSQL driver runtime, so **PostgreSQL-on-Coolify remains NOT certified**; the project notes still require authorized production DB access with restorable backup/export and restore proof. SMTP code is present and checks `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, and `SMTP_FROM`, but **SMTP LIVE remains NOT certified** without authenticated QA or server runtime access. Therefore no controlled Lead Inbox receipt was attempted. Drive again required login/approval and was not reconnected. No email was sent per instruction.

> **Fresh follow-up — 2026-12-10 23:00 EST:** exact-release monitor rerun #48687055672 / job 149730448650 confirms Ocarina apex, www and /services PASS 200. The public release marker is now `645734a2652bcf6c204729442913c4c32b278472`, not `42535876a43fe3b70caf83d20bdee29086816c43`; GitHub compare proves that transition changes only `WORKLOG.md`, so no application code changed. The marker advanced because the documentation commit auto-deployed. TAKATAK `/transfert` did **not** reproduce the prior HTTP 503; the fresh probe received no HTTP response (TypeError), so the transfer/Lead Inbox path remains unhealthy and uncertified. One requested Gmail retry to `takatak@muse.ai` with subject `TERMINÉ — Ocarina` failed `RATE_LIMITED`; no reset or second retry was used. Drive remains unavailable without reconnect because no `/Google Drive` Library mount exists. PostgreSQL-on-Coolify, authenticated `/admin/qa`, SMTP LIVE and controlled Lead Inbox receipt remain owner-access blockers.

> **Follow-up — 2026-12-10 22:15 EST:** application release `42535876a43fe3b70caf83d20bdee29086816c43` is now VERIFIED LIVE by the exact-SHA public monitor (apex/www/services 200 and release manifest exact match). After this proof, GitHub `main` advanced only because the WORKLOG was updated; that documentation-only commit does not represent an unverified application-code change. Remaining acceptance blockers are separate: TAKATAK `/transfert` returned HTTP 503 on the latest rerun; authenticated `/admin/qa` cannot be read from this Chat context because browser access requires the originating extension context; Supabase project reads (project/tables/migrations/SQL) are permission-denied; current LIVE source still uses `supabaseAdmin` and exposes no `DATABASE_URL`/direct `pg` runtime, so PostgreSQL-on-Coolify is NOT certified; SMTP LIVE cannot be certified without authenticated QA/server access. Google Drive required reconnect/approval and was declined, and no mounted `/Google Drive` Library path exists, so no Drive write was possible without violating the no-reconnect constraint.

> **Finalisation checkpoint — 2026-12-10 20:03 EST:** verified source head `9df60180ce8dbc0b148b20fbcbbf60b1c93dd152` has a fully successful Node release run (#48686632391). Public monitor #48686632514 proves apex, www and /services plus TAKATAK /transfert are available, but production still serves release `93be1bcd51e032b82693be36e1eb17dd9dd2a66e`. Source is now SMTP-only and names Pierre Lévesque for Law 25; these changes are **not LIVE until Coolify deploys current main**. The current application still depends on Supabase auth/data, so the required PostgreSQL-on-Coolify migration remains an owner/environment gate and must include backup + restore proof. Drive/Chrome were deliberately bypassed.

> Current release handoff (2026-11-07 11:16 UTC): see [RELEASE_20261107.md](RELEASE_20261107.md). Production is the existing Coolify app on VPS1, controlled by VPS2; the approved notice is already visible. Provider/commerce activation remains separately unverified. The instructions below include historical context. Signed: Codex — ChatGPT Work.

# Owner actions — ocarinaspa.ca

Updated 2026-10-29. Hands-on checklist for the hosting move (MochaHost → Coolify). The main file for all sites is in Google Drive › 00 — Opérations TAKATAK: “2026-10-29 — TAKATAK hosting (MochaHost → Coolify) — MAIN FILE — OWNER and CLAUDE actions”. Item numbers are the same everywhere. This repository is public: no secret values and no hosting-account details are written here, only key names, settings and steps; account-level steps are in the private Drive main file.

**Labels**

- 🔧 OWNER — you do it by hand (accounts, keys, payments, approvals, merges, WHM)
- 🤖 CLAUDE — the agent does it; usually waits for an OWNER item
- ✅ DONE — finished and verified

## Where this site runs

- Website: https://ocarinaspa.ca (www redirects) — Coolify server vps2, project OCARINASPA, app `ocarinaspa`, auto-deploys `main`
- Supabase project: `jbdkvdowxwrwyuhglxgu`
- DNS zone: the old MochaHost account until O-13, then the main MochaHost account (copy already prepared). Only the website records point to Coolify; mail stays at MochaHost
- Transactional email is SMTP-only (no Lovable/Resend runtime). SMTP credentials belong in the Coolify environment; mailbox/forwarder routing remains a separate mail-hosting task.

## 🔧 OWNER — manual work

### O-01 · 🔧 OWNER · ⬜ TO DO — Merge the open pull requests
- ocarinaspa #3 (removes Lovable; it also contains #2, so #2 closes by itself)
- The notes/fix PRs opened on 2026-10-29: revers-canada-hope (header fix + notes), droneair (revision + health check + notes), mimtcaapp (notes), r2neet (notes)
- mimtcaapp #77 (from another agent: removes the old FTP uploads from the Deploy workflow)

### O-02 · 🔧 OWNER · ⬜ TO DO — Deploy current main and complete the database/runtime cutover in Coolify
- Where: Coolify → Projects → OCARINASPA → production → ocarinaspa. Confirm the active release marker first, then deploy current `main`; do not touch DNS, Stripe data or payment records merely to satisfy a monitor.
- **Database final state:** PostgreSQL on Coolify. The current source/runtime is still Supabase-backed; do not treat `SUPABASE_SERVICE_ROLE_KEY` as the final architecture. Before any data cutover, create a complete restorable backup/export, provision the target PostgreSQL database, prove a restore, then migrate schema/data/auth-dependent flows with row-level authorization preserved. This requires authorized production database access and cannot be certified from GitHub alone.
- **Mail final state:** configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` server-side. Do not restore Resend runtime.
- Keep secret values outside GitHub; build-time exposure stays OFF except for intentional public `VITE_*` values.
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM — use the existing authorized mail provider; keep SMTP_PASSWORD server-only. Port 587 uses STARTTLS; port 465 uses implicit TLS.
- STRIPE_SECRET_KEY (sk_…), STRIPE_PUBLISHABLE_KEY (pk_…) — Stripe → Developers → API keys
- STRIPE_ACCOUNT_ID (acct_…) — Stripe → Settings → Business → Account details
- GST_REGISTRATION_NUMBER, QST_REGISTRATION_NUMBER — your TPS/TVQ numbers
- ADMIN_EMAILS — the login email(s) of the admins, comma-separated
- INTERAC_RECIPIENT_EMAIL, INTERAC_RECIPIENT_NAME (INTERAC_SECURITY_QUESTION only if Autodeposit is off)
- GOOGLE_REVIEW_URL, FACEBOOK_PAGE_URL — public links
- *Waits on:* O-01 (merge #3 first)

### O-03 · 🔧 OWNER · ⬜ TO DO — Stripe webhook and tax rates
- Stripe → Developers → Webhooks → Add endpoint https://ocarinaspa.ca/api/public/stripe-webhook
- Events: invoice.paid, invoice.payment_succeeded, charge.refunded → copy the Signing secret into STRIPE_WEBHOOK_SECRET
- Stripe → Product catalog → Tax rates: TPS 5 % and TVQ 9.975 % (exclusive) → STRIPE_GST_TAX_RATE_ID, STRIPE_QST_TAX_RATE_ID

### O-04 · 🔧 OWNER · ⬜ TO DO — Verify the SMTP sending identity
- Confirm the existing authorized SMTP account can send as the configured `SMTP_FROM` address for ocarinaspa.ca.
- If the mail provider requires SPF/DKIM records, provide only the record names/values needed for the live DNS update; do not expose the SMTP password.

### O-05 · 🔧 OWNER · ⬜ TO DO — Choose where info@ocarinaspa.ca forwards
- New service-request alerts are sent to info@ocarinaspa.ca, which does not exist yet
- Tell Claude the destination address (Claude creates the forwarder: C-05)

### O-13 · 🔧 OWNER · ⬜ TO DO — Retire the old MochaHost account of this domain
- Only after this site works on Coolify; first download that account's backup
- The exact account, backup file and WHM steps are in the private Drive main file (item O-13)
- *Waits on:* each site working (O-02…O-11)

## 🤖 CLAUDE — agent work

### C-04 · 🤖 CLAUDE · ⏳ WAITING — Apply required SMTP sender-authentication DNS records
- Only if the authorized mail provider requires SPF/DKIM changes; preserve existing MX/mail routing.
- *Waits on:* O-04

### C-05 · 🤖 CLAUDE · ⏳ WAITING — Create the info@ocarinaspa.ca forwarder
- In the old account and in the main MochaHost account
- *Waits on:* O-05

### C-07 · 🤖 CLAUDE · ⏳ WAITING — Hourly watchdog task in Coolify
- Scheduled task calling /api/internal/automation-reconcile with AUTOMATION_CRON_SECRET_V2 (already set)
- *Waits on:* O-02, O-03 (Stripe keys)

### C-08 · 🤖 CLAUDE · ⏳ WAITING — Test each site end to end after its keys are in
- Restart/redeploy, then forms, emails, Stripe test payment, /readyz; update the GitHub notes and this main file
- *Waits on:* O-02…O-11

### C-10 · 🤖 CLAUDE · ⏳ WAITING — After the old account is retired, check that DNS and mail are served by the main MochaHost account
- Compare the served zone with the prepared copy, re-save it if needed, then check the website and mail
- *Waits on:* O-13

### C-12 · 🤖 CLAUDE · 🔁 ONGOING — Keep the notes current
- docs/OWNER_ACTIONS.md in each repo and this main file

When you finish an OWNER item, tell the agent its number (for example “O-02 done”); the agent then does the CLAUDE items waiting on it and updates this file.

## Archive — notes initiales de préparation PR #14 (historique)

> **Étape de preuve LIVE — 2026-12-11 09:44 EST · ChatGPT :** le build Node exact PR #14 a réussi (#48858764067) et le workflow de notice a réussi les variantes sans notice/avec notice/avec drapeau Coolify manquant (#48858764197, serveur final encore en cours à cet instant). Pour éviter toute confusion « fusion ≠ LIVE », le moniteur public est étendu pour vérifier les pages /en et /es et exiger que chacune affiche son avertissement de portée linguistique; les résultats resteront rouges tant que Coolify ne sert pas réellement la nouvelle copie. Ces vérifications sont des GET publics, sans données client ni soumission. Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE, sans action possible.

> **Point d'étape — 2026-12-11 09:42 EST · ChatGPT :** les changements sont appliqués à la branche `fix/language-scope-honesty-20261211`, pas sur la production. Le sélecteur nomme maintenant les choix English overview et Español (resumen); les deux pages affichent une note de périmètre; les textes alternatifs de l'illustration synthétique évitent de l'identifier comme un employé; la checklist et l'audit pré-live documentent ce choix; un test unitaire vérifie les libellés. Diff attendu : Header, routes /en et /es, alt du hero, checklist/audit et test. Aucun changement backend, paiement, lead, courriel, secret ou configuration hébergeur. CI exacte non encore passée. Drive est toujours désactivé par l'administrateur; aucun write ni reconnect effectué.
