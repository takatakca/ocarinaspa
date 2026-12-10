# Approche MIMT — Ocarina Spa : PRÉPARÉE, NON LANCÉE

Signé : Taktak — 2026-12-08.

**Statut : en attente de l'approbation de Matt.** Aucun message n'a été envoyé au client, aucun achat n'a été fait, rien n'a changé sur le site en ligne.

Ce dépôt est public : le prix, le texte d'approche et la ligne MIMT réservée sont dans le dossier privé Drive « 2026-12-08 — OCARINA SPA — MIMT — Dossier d'approche PRÊT, NON LANCÉ » (dossier 00 — Opérations TAKATAK). Ce fichier ne garde que la partie technique.

## Ce qui est prêt dans le code

- `src/lib/public-phone.ts` : une seule source pour le numéro public. Toutes les pages, balises meta, FAQ, pré-diagnostic, avis TAKATAK et courriels de confirmation l'utilisent (12 endroits auparavant codés en dur).
- Par défaut : **819-913-7727**, le numéro actuel du client. La sortie du build par défaut est identique (vérifié : `/`, `/contact`, `/en`, `/services`, `/vente-spas`, `/piscine`).
- Bascule optionnelle au build : variable `VITE_PUBLIC_PHONE` (numéro nord-américain à 10 chiffres, formats courants acceptés). Valeur invalide → ignorée, le numéro actuel reste. Vérifié par un build de test avec un numéro fictif : toutes les occurrences changent, aucune ancienne ne reste dans le bundle.
- `tests/public-phone.test.ts` : défaut inchangé, formats acceptés, refus des valeurs invalides, et un garde-fou qui échoue si un numéro est de nouveau codé en dur dans `src/`.

## Bascule — à faire SEULEMENT après le oui de Matt ET le oui du client

1. La ligne MIMT répond (accueil bilingue configuré, appel de test réel).
2. Si le client garde son numéro (portage ou renvoi) : **aucune bascule sur le site**, rien à faire ici.
3. Sinon : Coolify → app `ocarinaspa` → variable `VITE_PUBLIC_PHONE` (disponible au build) → redéployer. Dans le même geste, mettre à jour les deux fichiers statiques qui ne passent pas par le code : `public/llms.txt` et `public/serveur-demenage.html`.
4. Vérifier en direct : en-tête, pied de page, `/contact`, `/services`, avis TAKATAK, un courriel de confirmation.
5. Retour arrière : retirer `VITE_PUBLIC_PHONE`, redéployer.

Hors code (au client) : fiche Google Business, Facebook, imprimés.
