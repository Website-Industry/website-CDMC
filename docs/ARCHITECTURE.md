# Architecture technique — CDMC

Document de référence pour une présentation technique (Claude Design). Couvre les pages, les composants, les données et les flux principaux du site.

## Stack

| Élément | Choix |
|---|---|
| Framework | Astro 4 (`.astro`, pas de framework JS client — composants server-rendered + scripts `is:inline`) |
| Styling | Tailwind CSS, palette custom "warm/terracotta", dark mode via classe `.dark` |
| Rendu | `output: 'hybrid'` — pages statiques (SSG) + routes API server-rendered |
| Hébergement | Vercel, adapter `@astrojs/vercel/serverless` |
| Données de contact | Notion (via `@notionhq/client`), pas de base de données propre |
| Langue | Français, un seul auteur ("je", jamais "on"/"nous") |

Pas de framework composant (React/Vue) : toute l'interactivité (menu mobile, dark mode, soumission de formulaire) est du JS vanilla injecté en `<script is:inline>` dans les fichiers `.astro`.

## Arborescence des pages

```
/                       Landing page (une seule page, sections empilées)
/pour-qui               Liste des 4 personas
/pour-qui/[slug]        Page dédiée à un persona (4 pages générées)
/modules                Liste des modules + historique des cycles
/modules/[slug]         Page dédiée à un module (4 pages générées, 3 masqués)
/pedagogie              Page statique : philosophie pédagogique
/a-propos               Page statique : bio + positionnement
/contact                Formulaire de contact unique (avec présélection de module)
/api/contact            Route API (POST uniquement, non pré-rendue)
```

Toutes les pages passent par `BaseLayout.astro` (SEO/Open Graph, dark mode, Header/Footer, CTA mobile flottant).

## Composants (`src/components/`)

| Composant | Rôle |
|---|---|
| `BaseLayout.astro` | Layout racine : `<head>` (meta, OG, fonts), dark mode (script inline + localStorage), Header/Footer, CTA sticky mobile |
| `Header.astro` | Nav desktop + menu mobile (panneau latéral). Génère ses items depuis `personas` et `modules` (pas de liste hardcodée) |
| `Footer.astro` | Mentions + lien contact |
| `Section.astro` | Wrapper de section générique (titre ancré `#id`, padding, background) — brique de base de toutes les pages |
| `SectionDivider.astro` | Séparateur visuel entre sections |
| `CTA.astro` | Bouton lien réutilisable (`primary`/`secondary`) |
| `ModuleCard.astro` | Carte module (grille sur `/`, `/modules`) |
| `PersonaCard.astro` | Carte persona (grille sur `/`, `/pour-qui`) |
| `LevelTag.astro` | Badge niveau (★☆☆☆ → ★★★★) |
| `DarkModeToggle.astro` | Toggle thème, dédupliqué (peut être instancié 2× sur la même page sans double-init JS) |
| `ContactForm.astro` | Formulaire de contact, soumission fetch → `/api/contact` |
| `SkipLink.astro` | Accessibilité (lien d'évitement clavier) |

## Données (`src/data/`) — source de vérité du contenu

```
modules.ts    Les 4 modules de théorie (actifs) + 3 modules "hidden" (MAO, Piano, Rythmique)
personas.ts   Les 4 profils cibles (copy marketing structurée)
cycles.ts     Registre des cycles d'inscription (past/active/upcoming)
pricing.ts    Tarifs — dérivés du cycle actif, jamais hardcodés
```

Aucune base de données pour le contenu : tout est en TypeScript statique, lu au build time par `getStaticPaths()`.

### Modèle `Module`

- `hidden: true` → route non générée, invisible partout (MAO, Piano, Rythmique conservés pour réactivation future)
- `comingSoon` / `almostFull` → badges d'état, CTA adapté ("pré-inscription" vs "inscription")
- `niveau: 1-4` → parcours progressif unique (pas de combinaison de modules)
- `sessionContent[]` → détail séance par séance (objectif, blocs "rappel" vs "nouveau")

### Modèle `Persona`

Chaque persona porte : `slogan` (accroche card), `facts`/`contradiction`/`struggles` (constat), `desire*` (aspiration), `trigger` (citation de bascule), `likelyModuleSlugs` (recommandation de module). Structure narrative fixe réutilisée sur `/pour-qui/[slug]`.

### Dérivation des prix

```
cycles.ts (activeCycle.months.length)
      ↓
pricing.ts (pricingInfo.cycleDuration)
      ↓
price.cyclePrice = monthlyPrice × cycleDuration   ← jamais éditée à la main
```

Changer de cycle = éditer uniquement `cycles.ts` (+ les `dates[]` dans `modules.ts`) ; aucune page à toucher.

## Flux principal : formulaire de contact → Notion

```
ContactForm.astro (client)
   │  fetch POST JSON { name, email, message, modules[] }
   ▼
/api/contact.ts (Astro API route, prerender=false, SSR sur Vercel)
   │  parse body (JSON ou form-data) + validation (champs requis, regex email)
   ▼
src/lib/notion.ts → createContactPage()
   │  Client Notion authentifié (NOTION_TOKEN)
   ▼
Notion database (NOTION_DATABASE_ID)
   propriétés : Nom, Email, Type="Contact", Modules (multi-select), Message, Date
```

- Le nom des propriétés Notion doit matcher exactement le schéma de la base (casse comprise).
- `preselectedModule` : `/contact?module=<slug>` pré-coche une checkbox module dans le formulaire (paramétrage lu côté page, pas côté composant).
- Un seul formulaire pour tout le site (contact + demande d'inscription ont été fusionnés) — remplace l'ancien système à deux formulaires.
- Sans `NOTION_TOKEN`/`NOTION_DATABASE_ID` en local, `getNotionClient()` lève une erreur explicite.

## Flux : génération des pages dynamiques

```
getStaticPaths() (build time)
   │
   ├── modules/[slug].astro  ← modules.filter(!hidden).map(slug)
   └── pour-qui/[slug].astro ← personas.map(slug)
```

Les deux pages lisent le slug depuis `Astro.params`, résolvent l'entrée via `getModuleBySlug`/`getPersonaBySlug`, et redirigent vers l'index si introuvable (garde-fou pour un slug invalide/masqué).

## Flux : dark mode

```
BaseLayout (script is:inline, exécuté avant paint)
   │  lit localStorage['cdmc-theme'] ou prefers-color-scheme
   ▼
classe .dark sur <html>
   │
DarkModeToggle.astro (bouton, potentiellement dupliqué desktop+mobile)
   │  window.toggleTheme() → toggle classe + écrit localStorage
   ▼
MutationObserver sur <html class> → sync aria-pressed sur tous les boutons
```

Un seul listener global (`window.__darkModeToggleInit` évite le double-binding si le composant est rendu 2 fois sur la page).

## Flux éditorial : navigation dérivée des données

Le menu (`Header.astro`) ne contient aucune liste de liens modules/personas en dur : il mappe `personas` et `modules.filter(!hidden)` à chaque render. Ajouter un persona ou un module (visible) dans `src/data/` le fait apparaître automatiquement dans la nav, sans toucher au composant.

## Points d'architecture notables pour la présentation

- **Aucun état serveur persistant** hors Notion : le site est presque entièrement statique, seule la route `/api/contact` nécessite du SSR (d'où `hybrid` + adapter Vercel).
- **Contenu = code** : modules, personas, cycles et tarifs sont des fichiers TypeScript versionnés dans Git, pas un CMS.
- **Synchronisation manuelle à surveiller** : la palette de couleurs existe à la fois dans `tailwind.config.mjs` et en CSS custom properties dans `BaseLayout.astro` (nécessaire pour le dark mode), donc deux endroits à maintenir en cas de changement de palette.
- **Feature flag simple** : `hidden` sur un module retire à la fois sa route (`getStaticPaths`) et son apparition dans les listings/nav, en un seul booléen.
- **Repositionnement en cours** (voir `CLAUDE.md`/`contexte_projet/`) : le site bascule d'une logique "niveau" vers une logique "persona" — `/pour-qui` et `personas.ts` sont la première brique de ce chantier ; un quiz d'auto-positionnement est prévu mais pas encore implémenté.
