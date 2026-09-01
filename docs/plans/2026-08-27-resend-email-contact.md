# Remplacer Notion par Resend pour le formulaire de contact

## Contexte

Le formulaire de contact (`/contact`) crée actuellement une entrée dans une base Notion via `src/lib/notion.ts` (voir `NOTION_SETUP.md`). L'objectif est un fonctionnement plus direct : recevoir un **email** à chaque soumission plutôt qu'une entrée à consulter dans Notion.

Un serveur serverless (Vercel) ne peut pas envoyer d'email en SMTP brut de façon fiable — il faut passer par une API d'envoi transactionnel. Service retenu : **Resend** (simple à intégrer, gratuit jusqu'à 3000 emails/mois, fait exactement pour ce cas d'usage).

## Prérequis côté utilisateur (avant ou pendant l'implémentation)

1. Créer un compte sur [resend.com](https://resend.com)
2. Vérifier le domaine `cdmc-toulouse.fr` (ajouter les enregistrements DNS SPF/DKIM fournis par Resend) — nécessaire pour ne pas finir en spam et pour pouvoir envoyer depuis une adresse `@cdmc-toulouse.fr`
3. Générer une clé API dans le dashboard Resend
4. Décider l'adresse email de destination (celle qui recevra les messages du formulaire)
5. Ajouter la clé API dans `.env` (local) et dans les variables d'environnement du projet Vercel

## Ce qui est fait (implémentation)

### 1. Dépendances
- `npm install resend`
- `npm uninstall @notionhq/client`

### 2. Nouveau `src/lib/email.ts` (remplace `src/lib/notion.ts`)
- `getResendClient()` : lit `RESEND_API_KEY` depuis les variables d'environnement, lève une erreur si absente (même pattern que `getNotionClient()`)
- `sendContactEmail(data)` avec `data: { name, email, message, modules?: string[] }` :
  - `from`: une adresse sur le domaine vérifié (ex. `CDMC <contact@cdmc-toulouse.fr>`)
  - `to`: l'adresse de destination (via une variable d'environnement `CONTACT_EMAIL_TO`, pas en dur dans le code, pour rester modifiable sans redéploiement de code)
  - `reply_to`: l'email de la personne qui a rempli le formulaire — pour pouvoir répondre directement depuis la boîte mail sans recopier l'adresse
  - `subject`: ex. `Nouveau message de {name} — CDMC`
  - corps (texte simple ou HTML basique) listant nom, email, modules sélectionnés (si présents), message

### 3. `src/pages/api/contact.ts`
- Remplacer l'import/appel à `createContactPage` par `sendContactEmail`
- Validation inchangée (nom, email, message requis ; modules optionnels)

### 4. Nettoyage
- Supprimer `src/lib/notion.ts`
- Retirer `NOTION_TOKEN` / `NOTION_DATABASE_ID` de `.env.example`, ajouter `RESEND_API_KEY` et `CONTACT_EMAIL_TO`
- Supprimer `NOTION_SETUP.md` (décrit une intégration qui n'existe plus, contrairement aux autres docs "stale" listées dans `CLAUDE.md` qui restent des snapshots pertinents)
- Mettre à jour la section "Forms → Notion pipeline" de `CLAUDE.md` pour décrire le nouveau pipeline email (nom de fichier, variables d'env, comportement)

## Vérification

- `npm run build` passe sans erreur
- Test en local (`npm run dev`) avec `RESEND_API_KEY` renseignée : soumettre le formulaire, confirmer la réception de l'email à l'adresse `CONTACT_EMAIL_TO`, vérifier que "Répondre" pré-remplit bien l'email de la personne qui a écrit
- Vérifier que les modules cochés apparaissent bien dans le corps de l'email
- `grep -rn "notion\|Notion" src/` ne doit plus rien retourner
