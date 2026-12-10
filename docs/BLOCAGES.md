# Blocages — ocarinaspa.ca

Signé : Taktak — mis à jour le 2026-12-10 vers 11 h HNE. Le plus récent en premier. Rayer une ligne quand elle est levée et vérifiée en direct.

## État vérifié le 2026-12-10

- `main` = 48f6508 (inchangé depuis le 2026-12-06). PR #10 ouverte, tête c3b6f94, à jour avec `main`, fusionnable ; **non revue** (la revue automatique a été sautée faute de crédit), **non fusionnée**. Aucune autre PR ni issue ouverte.
- Sur la tête de la PR #10, réinstallation propre (`npm ci`) : prelive PASS, TypeScript OK, **87/87 tests**, `build:node` OK, `verify-built-release` PASS (avis activé, `/services` 200). CI GitHub de la PR : 2 builds verts.
- En direct : le moniteur horaire du 2026-12-10 07:40 UTC donne Ocarina 4/4 PASS (apex, www, `/services`, page de transfert TAKATAK). L'échec de cette exécution vient seulement des deux contrôles Miel Aissa.
- Aucune réponse de Matt trouvée (GitHub, notes Drive, boîte courriel) sur l'approche MIMT, sur le texte du message ni sur les preuves de configuration en production.

## Blocages ouverts

| Depuis | Blocage | Qui débloque | État / ce qui est fait en attendant |
| --- | --- | --- | --- |
| 2026-12-08 | **Approche MIMT du client** : pas d'approbation de Matt, ni sur l'approche ni sur le texte. Aucun envoi externe sans son oui, par item. | Matt | Dossier d'approche privé dans Drive (non envoyé). Bascule du numéro préparée dans le code, éteinte par défaut (PR #10). |
| 2026-12-08 | **La ligne MIMT réservée ne répond pas encore.** Progrès côté MIMT : un sous-compte téléphonique « Ocarina Spa » a été créé par Matt (modèle : un sous-compte par client). Restent : poser le jeton du sous-compte dans Coolify, déployer le code multi-compte de MIMT, déplacer la ligne, configurer les 3 adresses voix/SMS/statut, appel de test. | Matt + session MIMT | Rien fait ici ; aucune facturation Ocarina ou Upmind. |
| 2026-12-08 | **PR #10 à revoir et fusionner.** La fusion ne change rien en ligne (numéro actuel par défaut). | Matt | CI verte, tests et build revérifiés le 2026-12-10. |
| 2026-12-09 | **Base de données : sortie de Supabase.** Décision confirmée par Matt le 2026-12-09 : garder seulement TAKATAK V1 et ALKAO sur Supabase ; Ocarina migre vers PostgreSQL auto-hébergé sur Coolify. MongoDB interdit. Le site utilise encore Supabase (Auth admin, RPC, 14 migrations dans `supabase/migrations`). | Matt : inventaire du 2026-12-07, accès Coolify, cible PostgreSQL approuvée, sauvegarde + restauration testée | Rien migré. L'export historique d'Ocarina n'était que partiel (clé publique seulement). Suivi transversal : takatakca/takatak-v1 issue #556. |
| 2026-12-09 | **Courriel : SMTP/Nodemailer seulement, Resend annulé** (directive de Matt). Le code utilise encore Resend (`src/lib/email-queue.server.ts`). Les étapes Resend de `docs/OWNER_ACTIONS.md` (O-02 partie Resend, O-04, C-04) sont obsolètes. | Autre session (branches `fix/ocarina-smtp-20261207` avec un candidat SMTP, et `fix/ocarinaspa-smtp-nodemailer-20261209`) ; puis Matt pour les réglages SMTP dans Coolify | Pas repris ici : le travail appartient à ces branches (règle du journal de travail). |
| 2026-12-05 | **Preuves de configuration en production** : clés serveur, webhook Stripe, taxes TPS/TVQ, alias info@, acceptation `/admin/qa`. | Matt | Aucune réponse. Pas de rotation ni suppression de clés Stripe, pas de courriel client. |
| 2026-12-08 | **Vérification directe depuis l'atelier** : le terminal de l'agent ne joint pas ocarinaspa.ca (proxy 403). | — | Le moniteur GitHub Actions horaire sert de preuve en direct. |
