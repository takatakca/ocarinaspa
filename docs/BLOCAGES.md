# Blocages — ocarinaspa.ca

Signé : Taktak — mis à jour le 2026-12-12 vers 14 h 15 HNE. Version précédente : branche `taktak/mimt-approche-ocarina-20261208` (PR #10, fermée). Le plus récent en premier. Rayer une ligne quand elle est levée et vérifiée en direct.

## Ce qui a changé depuis le 2026-12-10

- **PR #10 fermée sans fusion** le 2026-12-12. Une autre session (ChatGPT, agent opérateur) a remplacé la PR #10 par la **PR #15**, fusionnée en `4746272`. La PR #10 était devenue conflictuelle sur une base ancienne. La PR #15 reprend sa partie technique : un seul numéro public dans `src/lib/public-phone.ts`, avec par défaut **819-913-7727, inchangé**. Le test anti-numéro codé en dur est conservé et `VITE_PUBLIC_PHONE` reste vide. **Aucune activation MIMT.**
- **Le courriel est maintenant SMTP seulement dans le code** (`src/lib/email-queue.server.ts`, `docs/SMTP_RUNTIME.md`). C'est un client SMTP intégré, sans la bibliothèque Nodemailer : à confirmer avec Matt si la directive « Nodemailer » visait la bibliothèque elle-même. Il reste à saisir les réglages et le mot de passe SMTP dans Coolify (geste de Matt).
- **Sur `main` (e593626), revérifié ici** : `npm ci`, TypeScript OK, **89/89 tests**, `build:node` et `verify-built-release` PASS.
- **En direct**, le moniteur public #49014007135 donne 10/10 SUCCESS. Il vérifie notamment que `/contact` affiche 819-913-7727 avec un lien `tel:+18199137727`. Une lecture web faite ici confirme ce numéro et ses liens `tel:`.
- **La publication de la PR #15 n'est pas certifiée en direct** selon le journal Drive de l'autre session : aucun canal de déploiement Coolify n'est utilisable dans les sessions actuelles.

## Réponses de Matt

Aucune réponse de Matt trouvée depuis le 2026-12-10 à 10 h 47, ni sur l'approche MIMT, ni sur le texte du message, ni sur les preuves de configuration en production. Recherche faite dans GitHub (PR, issues, journal de travail), dans les notes Drive (journal en direct, journal du 2026-12-12, fiche MIMT, journal de finalisation Ocarina, registre Supabase Exit) et dans la boîte courriel.

Remarque : le journal d'une autre session mentionne une « autorité opérateur permanente » pour les fusions, déploiements et migrations. Pour Ocarina, cette session-ci applique l'ordre de Taktak : aucune fusion, aucun déploiement, aucun envoi.

## Points de contrôle

- **2026-12-13, 02 h 15 HNE (Taktak)** : rien n'a changé depuis le 2026-12-12 à 19 h 31. `main` est toujours à `1cbb4e9`. La PR #16 est ouverte, non fusionnée et à jour avec `main`. Aucune nouvelle PR ni issue. Le moniteur planifié du 2026-12-12 à 21 h 02 HNE a réussi. Aucune décision ni note de Matt sur Ocarina dans GitHub, dans Drive (journal en direct, journal du 2026-12-13, fiche MIMT, fichier de coordination) ni dans la boîte courriel. Blocages inchangés. Aucune fusion, aucun déploiement, aucun envoi.

## Blocages ouverts

| Depuis | Blocage | Qui débloque | État |
| --- | --- | --- | --- |
| 2026-12-08 | **Approche MIMT du client** : pas d'approbation de Matt, ni sur l'approche ni sur le texte. Aucun envoi externe sans son oui, par item. | Matt | Dossier d'approche privé dans Drive, non envoyé. Bascule du numéro dans le code, éteinte par défaut (PR #15). |
| 2026-12-08 | **La ligne MIMT réservée ne répond pas encore.** Le sous-compte téléphonique « Ocarina Spa » existe. Restent : le jeton du sous-compte dans Coolify, le code multi-compte MIMT déployé, le transfert de la ligne, les adresses voix/SMS/statut et un appel de test. | Matt + session MIMT | Inchangé. Aucune facturation Ocarina ni Upmind. |
| 2026-12-12 | **Publication de la PR #15 en direct.** La fusion est faite, mais le moniteur indique que l'application en ligne n'a pas changé de source. Sans effet visible tant que `VITE_PUBLIC_PHONE` reste vide. | Accès Coolify (opérateur) | Non fait ici : ordre de ne rien déployer. |
| 2026-12-09 | **Sortie de Supabase vers PostgreSQL sur Coolify** (décision de Matt du 2026-12-09). Vérifié dans le code : 15 fichiers de `src/` utilisent `supabaseAdmin`, et il n'y a ni `DATABASE_URL` ni pilote PostgreSQL. L'accès au projet Supabase historique d'Ocarina est refusé et Ocarina n'apparaît pas parmi les projets accessibles. Aucun reçu de sauvegarde avec restauration testée. | Matt : accès source, cible PostgreSQL approuvée, sauvegarde restaurable | Rien migré. Suivi : takatakca/takatak-v1 issue #556. |
| 2026-12-09 | **Courriel SMTP en production** : le code est SMTP seulement. Il manque les variables SMTP dans Coolify (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, etc.) et la destination de l'alias info@ocarinaspa.ca. | Matt (secret saisi par lui) | Aucun courriel envoyé. |
| 2026-12-05 | **Preuves de configuration en production** : clés serveur, webhook Stripe, taxes TPS/TVQ, acceptation `/admin/qa`. | Matt | Aucune réponse. |
| 2026-12-08 | **Vérification directe depuis l'atelier** : le terminal de l'agent ne joint pas ocarinaspa.ca (proxy 403). | — | Le moniteur GitHub Actions et la lecture web servent de preuve. |

## Levé

- ~~PR #10 à revoir et fusionner~~ : remplacée par la PR #15, fusionnée le 2026-12-12.
- ~~Courriel : le code utilise Resend~~ : le code est SMTP seulement (il reste la configuration en production, voir plus haut).
