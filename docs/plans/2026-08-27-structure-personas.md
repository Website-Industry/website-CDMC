# Structure des personas : pages dédiées + hub nav

*Plan implémenté le 2026-08-27. Voir `CHANGELOG.md` [0.8.0] pour le résumé des changements livrés.*

## Contexte

Le site CDMC est en repositionnement "persona-first" (voir `CLAUDE.md` et `contexte_projet/CDMC_Personas.md`) : avant de présenter l'offre par niveau, on veut que le visiteur se reconnaisse dans un des 4 profils (L'Intuitif·ve, Le/La Diplômé·e Frustré·e, Le/La Curieux·se Débutant·e, Le/La Producteur·rice Autodidacte). Le `CLAUDE.md` listait explicitement comme non tranché : pages dédiées vs sections empilées sur la landing.

Décision prise en discussion : la landing (`src/pages/index.astro`, déjà 9 sections / ~497 lignes) est jugée trop chargée pour absorber 4 sections persona complètes. On part sur des **pages dédiées par persona**, avec une **nouvelle entrée de nav "Pour qui ?"**, sur le modèle exact du pattern déjà en place pour les modules (`/modules` index + `/modules/[slug]`). La landing garde un **teaser compact** (mini-cards, pas des sections longues) qui renvoie vers le hub, pour ne pas perdre toute visibilité en page d'accueil.

Le quiz d'auto-positionnement (`CDMC_Quiz_Positionnement.md`) n'est pas construit — hors scope ici. Les CTA des pages persona pointeront directement vers le(s) module(s) suggéré(s) et vers `/contact`, pas vers un quiz qui n'existe pas encore.

## Ce qui est construit

### 1. `src/data/personas.ts` (nouveau fichier, mirror léger de `modules.ts`)

```ts
export interface Persona {
  id: string;
  slug: string;
  name: string;              // "L'Intuitif·ve"
  slogan: string;            // accroche courte pour cards (dérivée du "Déclencheur type")
  portrait: string;
  painPoint: string;         // "Douleur profonde"
  desire: string;            // "Désir réel"
  blocker: string;           // "Frein principal"
  trigger: string;           // "Déclencheur type" (verbatim, citation)
  likelyModuleSlugs: string[]; // slugs vers modules.ts, pour les CTA
  likelyModuleNote: string;    // nuance texte libre (ex: producteur·rice, variable selon expérience)
}
```

4 entrées, contenu repris de `contexte_projet/CDMC_Personas.md` (condensé où nécessaire pour les cards, complet pour les pages détail) :
- `intuitif` → `likelyModuleSlugs: ['theorie-debutant-1', 'theorie-debutant-2']`
- `diplome-frustre` → `['theorie-intermediaire-1', 'theorie-intermediaire-2']`
- `curieux-debutant` → `['theorie-debutant-1']`
- `producteur-autodidacte` → `['theorie-debutant-1', 'theorie-intermediaire-1']` (bornes de la fourchette décrite)

Ne pas dupliquer le vocabulaire de com ("Vocabulaire à utiliser") comme champ affiché — c'est une consigne d'écriture, pas du contenu à render ; l'infuser directement dans `portrait`/`desire` au moment de la rédaction.

Ajouter un helper `getPersonaBySlug(slug)` comme `getModuleBySlug`.

Important : ne pas hardcoder les futurs noms de modules ("Le Déclic" etc., pas encore en prod dans `modules.ts`) — récupérer le titre via `getModuleBySlug(slug).title` pour que le rename futur des modules se propage automatiquement.

### 2. `src/components/PersonaCard.astro` (nouveau, mirror de `ModuleCard.astro`)

Même structure visuelle (article, rounded-lg, shadow, dark: variants) : `name`, `slogan`/accroche courte, lien "En savoir plus" vers `/pour-qui/${slug}`. Utilisé à la fois sur le hub `/pour-qui` (format normal) et en teaser landing (probablement une variante plus compacte, ou le même composant dans une grille plus dense — à juger au moment du build selon rendu réel).

### 3. `src/pages/pour-qui/index.astro` (nouveau, hub)

Sur le modèle de `src/pages/modules/index.astro` : `BaseLayout`, une intro courte expliquant la démarche (se reconnaître avant de choisir), grille `grid-cols-1 md:grid-cols-2` de 4 `PersonaCard`, CTA de sortie vers `/modules` ou `/contact` pour qui ne se reconnaît dans aucun profil.

### 4. `src/pages/pour-qui/[slug].astro` (nouveau, détail)

Sur le modèle de `src/pages/modules/[slug].astro` (mais bien plus léger — pas de dates/capacité/planning) :
- `getStaticPaths()` → un path par persona (`personas.map(p => ({ params: { slug: p.slug } }))`)
- Redirect vers `/pour-qui` si slug inconnu (même pattern que modules)
- Sections (via `Section.astro`) : Hero (nom + slogan), Portrait, Douleur/Désir, Déclencheur (citation stylisée), Module(s) suggéré(s) (cards ou liens vers `/modules/<slug>`, titre récupéré dynamiquement), CTA final vers `/contact?module=<slug>` (réutilise le pattern de pré-sélection déjà documenté dans `CLAUDE.md`)

### 5. `src/components/Header.astro` — nouvelle entrée nav

Ajouter `{ href: '/pour-qui', label: 'Pour qui ?' }` dans `navItems`, positionnée entre "Accueil" et "Modules" (la logique de reconnaissance doit précéder la présentation de l'offre). La logique `isActive` existante (`startsWith`) fonctionne déjà pour surligner "Pour qui ?" sur les pages détail sans modification.

### 6. `src/pages/index.astro` — teaser compact

Nouvelle `<Section>` courte, positionnée après "Concept CDMC" et avant "Modules" (se reconnaître avant de voir l'offre). 4 mini-cards (icône/emoji + accroche courte, pas le contenu complet) linkant vers `/pour-qui` (hub) ou directement `/pour-qui/<slug>` pour chaque persona — à trancher visuellement pendant le build selon ce qui rend le mieux, mais rester volontairement court (pas de portrait/douleur/désir complets ici, ça vit sur les pages dédiées).

### 7. `docs/plans/2026-08-27-structure-personas.md` (nouveau, historique)

Copier ce plan (une fois finalisé) dans un nouveau dossier `docs/plans/` à la racine du repo, pour garder une trace des décisions de structure au fil du temps (distinct de `contexte_projet/`, qui contient les specs de contenu — personas/modules/quiz — pas les décisions techniques/implémentation).

### 8. `CHANGELOG.md` — nouvelle entrée

Ajouter une entrée `## [0.8.0] - 2026-08-27` (suit `0.7.0`, format Keep a Changelog déjà en place) résumant en bref :

```
### Added
- Pages dédiées "Pour qui ?" (`/pour-qui` + `/pour-qui/<slug>`) pour les 4 personas du repositionnement persona-first
- Nouvelle entrée de nav "Pour qui ?"
- Teaser personas sur la page d'accueil, renvoyant vers le hub `/pour-qui`
```

## Vérification

- `npm run dev`, visiter `/pour-qui` et les 4 `/pour-qui/<slug>`, vérifier rendu clair/sombre (dark mode) sur les nouveaux composants
- Vérifier que "Pour qui ?" se surligne correctement dans le nav sur les pages détail
- Vérifier le teaser sur `/` : liens fonctionnels, pas de régression visuelle sur les sections existantes, page pas alourdie
- Vérifier que les CTA `/contact?module=<slug>` pré-cochent bien le bon module dans `ContactForm.astro`
- `npm run build` pour confirmer que `getStaticPaths` génère bien les 4 pages persona sans erreur
