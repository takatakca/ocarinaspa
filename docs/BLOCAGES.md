# Blocages — ocarinaspa.ca

Signé : Taktak — 2026-12-08. Le plus récent en premier. Rayer une ligne quand elle est levée et vérifiée en direct.

| Date | Blocage | Qui débloque | Ce qui est fait en attendant |
| --- | --- | --- | --- |
| 2026-12-08 | **Approche MIMT du client** : en attente de l'approbation de Matt. Aucun envoi externe sans son oui, par item. La ligne MIMT réservée ne répond pas encore (routage vocal non configuré). | Matt (oui sur l'approche et sur le texte), puis configuration vocale MIMT | Dossier d'approche privé dans Drive ; bascule du numéro préparée dans le code, éteinte par défaut — voir `docs/MIMT_APPROCHE_OCARINA.md` |
| 2026-12-08 | **Règle base de données « PostgreSQL sur Coolify seulement »** : le site utilise encore Supabase hébergé (projet `jbdkvdowxwrwyuhglxgu`, PostgreSQL, 14 migrations dans `supabase/migrations`). Pas de MongoDB. Le déménagement vers un PostgreSQL sur Coolify touche l'authentification admin (Supabase Auth), les politiques RLS et les données clients en production : il demande une décision et un accès que cette session n'a pas. | Matt : confirmer si la règle vise aussi Ocarina, et donner l'accès Coolify + la sauvegarde de la base | Rien n'a été migré ni touché. Inventaire des dépendances Supabase à faire dans une PR dédiée si Matt confirme. |
| 2026-12-05 → | **Preuves fournisseurs en production** (clés serveur, webhook Stripe, taxes, domaine Resend, alias info@) : O-02 à O-05 de `docs/OWNER_ACTIONS.md`. | Matt | Inchangé. Pas de rotation ni suppression de clés Stripe, pas de courriel client. |
| 2026-12-08 | **Vérification en direct depuis l'atelier** : le terminal de l'agent ne peut pas joindre ocarinaspa.ca (proxy 403). | — | Vérifié par lecture web : `/` (avis TAKATAK) et `/services` chargent, numéro 819-913-7727. Le moniteur GitHub Actions (PR #8) reste la preuve horaire. |
