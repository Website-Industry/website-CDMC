# Ajout du nom de branding des 4 modules, en gardant le nom technique et tout le contenu existant

*Plan implémenté le 2026-08-27.*

## Contexte

Le repositionnement persona-first (`CLAUDE.md`, déjà en partie implémenté via `/pour-qui`) prévoit un nom de branding pour les 4 modules de théorie actifs (`contexte_projet/CDMC_Modules.md`) :

| Slug (inchangé) | Nom technique (nouveau, sans "Théorie") | Nom branding (nouveau) | Slogan |
|---|---|---|---|
| `theorie-debutant-1` | Débutant 1 | **Le Déclic** | Aucune notion, aucune pression, juste l'envie de comprendre. |
| `theorie-debutant-2` | Débutant 2 | **Les Repères** | Tu commences à sentir les choses, je te les rends claires. |
| `theorie-intermediaire-1` | Intermédiaire 1 | **La Structure** | Tu sais jouer, mais sais-tu vraiment pourquoi ça marche ? |
| `theorie-intermediaire-2` | Intermédiaire 2 | **L'Exploration** | Un sujet, creusé à fond, à ton rythme. |

Décision (correction par rapport à un premier jet de plan) : **on garde les deux noms**, on n'en supprime aucun. Le mot "Théorie" disparaît (tout est de la théorie maintenant, il n'apporte plus d'info), mais "Débutant 1/2", "Intermédiaire 1/2" reste affiché comme indicateur de niveau à côté du nom de branding. **Le contenu descriptif existant (`shortDescription`, `fullDescription`, `targetAudience`, `whatYouDo`, `highlights`) n'est pas touché** — on ajoute des champs, on ne réécrit rien de l'existant.

## Ce qui est fait

### 1. `src/data/modules.ts` — nouveaux champs, contenu existant intact

Ajouter à l'interface `Module` :
```ts
title: string;           // devient le nom de branding pour les 4 modules de théorie (ex: "Le Déclic") — inchangé pour MAO/Piano/Rythmique
technicalName?: string;  // nouveau — niveau sans "Théorie" (ex: "Débutant 1") — seulement sur les 4 modules de théorie
slogan?: string;         // nouveau — seulement sur les 4 modules de théorie
```

Pour les 4 modules actifs, **seul le champ `title` change de valeur**, et deux champs sont ajoutés :
- `theorie-debutant-1` : `title: 'Le Déclic'`, `technicalName: 'Débutant 1'`, `slogan: "Aucune notion, aucune pression, juste l'envie de comprendre."`
- `theorie-debutant-2` : `title: 'Les Repères'`, `technicalName: 'Débutant 2'`, `slogan: "Tu commences à sentir les choses, je te les rends claires."`
- `theorie-intermediaire-1` : `title: 'La Structure'`, `technicalName: 'Intermédiaire 1'`, `slogan: "Tu sais jouer, mais sais-tu vraiment pourquoi ça marche ?"`
- `theorie-intermediaire-2` : `title: 'L'Exploration'`, `technicalName: 'Intermédiaire 2'`, `slogan: "Un sujet, creusé à fond, à ton rythme."`

`shortDescription`, `fullDescription`, `targetAudience`, `whatYouDo`, `highlights`, `schedule`, `dates`, `niveau`, `capacity`, `comingSoon`, `almostFull` : **aucun changement**, copiés tels quels. (Vérifié : le highlight "Prépare en douceur au module Débutant 2" dans `theorie-debutant-1` correspond déjà exactement au nouveau `technicalName` de `theorie-debutant-2` — aucune correction nécessaire.)

Comme `title` est déjà utilisé dynamiquement partout (h1, `<title>` de page, texte des boutons CTA, en-tête des cards), tous ces endroits affichent automatiquement le nouveau nom de branding sans modification — seul le nom technique doit être ajouté explicitement là où on veut qu'il apparaisse.

### 2. Afficher les deux noms côte à côte

**`src/components/ModuleCard.astro`** : ajouter `module.technicalName` en petit badge à côté de `LevelTag` (si présent), et `module.slogan` en ligne italique entre le titre et `shortDescription` (ajout pur, `shortDescription` reste affiché tel quel juste en dessous).

**`src/pages/modules/[slug].astro`** hero : même ajout — badge `technicalName` à côté des badges existants (comingSoon/almostFull/LevelTag), `slogan` en tagline entre le `<h1>` et `fullDescription` (qui reste inchangé, juste repositionné en dessous).

**Balise `<title>`/meta** de la page : combiner les deux pour le SEO — `${module.title}${module.technicalName ? ` (${module.technicalName})` : ''} | CDMC`.

**Blocs prérequis** (niveau 2/3/4 dans `modules/[slug].astro`) : actuellement du texte + lien codés en dur (ex. `<a href="/modules/theorie-debutant-1">Théorie Débutant 1</a>`). Remplacer par un appel dynamique `getModuleBySlug('theorie-debutant-1')` et afficher `${target.title} (${target.technicalName})` dans le lien — ça corrige le codage en dur ET affiche les deux noms automatiquement, sans plus jamais se désynchroniser.

### 3. Simplifier `src/pages/modules/index.astro` (supprime le bug de logique au passage)

L'objet local `niveauLabels` (`'Débutant 1'`, `'Débutant 2'`...) et la vérification `module.title.includes('Théorie')` deviennent redondants et fragiles maintenant que `technicalName` existe nativement sur la donnée. Les supprimer et remplacer la construction de `courseLabel` par :
```ts
const courseLabel = module.technicalName ? `${module.title} (${module.technicalName})` : module.title;
```
Ça élimine complètement le risque de bug (plus de dépendance à un `.includes('Théorie')` sur le titre).

### 4. Mettre à jour les mentions codées en dur (pattern : nom de branding + nom technique entre parenthèses)

**`src/pages/index.astro`**
- Meta description : "en 4 paliers progressifs (Débutant 1 et 2, Intermédiaire 1 et 2)" → "en 4 paliers progressifs — Le Déclic, Les Repères, La Structure, L'Exploration"
- Tableau "Organisation mensuelle" (4 lignes) : "Lundi : Le Déclic (Débutant 1)", "Mardi : Les Repères (Débutant 2)", "Mercredi : La Structure (Intermédiaire 1)", "Jeudi : L'Exploration (Intermédiaire 2)"
- 3 badges témoignages "Théorie Débutant 2" → "Les Repères" (confirmé précédemment)
- FAQ "Prérequis" : "Non ! Le Déclic (Débutant 1) est accessible à 100 % sans aucun prérequis. Les Repères (Débutant 2), La Structure (Intermédiaire 1) et L'Exploration (Intermédiaire 2) demandent d'avoir suivi..."
- FAQ "Combien de personnes" : "4 à 6 pour La Structure et L'Exploration, 4 à 9 pour Le Déclic et Les Repères."
- FAQ "plusieurs modules" : "(Le Déclic → Les Repères → La Structure → L'Exploration)"

**`src/pages/modules/index.astro`**
- Meta description : même correction
- Tableau "Organisation mensuelle" (dupliqué) : même correction que ci-dessus

**`src/components/ContactForm.astro`**
- 4 labels de checkbox (les `value` slugs ne changent pas) : "Le Déclic (Débutant 1)", "Les Repères (Débutant 2)", "La Structure (Intermédiaire 1)", "L'Exploration (Intermédiaire 2)"

### Confirmé sans action nécessaire
- `src/data/personas.ts` : `likelyModuleNote` utilise déjà les nouveaux noms de branding par anticipation.
- `src/data/pricing.ts`, `src/data/cycles.ts`, `src/lib/notion.ts`, `src/pages/api/*.ts` : aucune référence de nom, tout passe par les slugs.
- `pour-qui/*.astro` : lit `module.title` dynamiquement, se met à jour automatiquement (nom de branding).
- CTA button text (`Demander des informations sur ${module.title}`) : déjà dynamique, affichera automatiquement le nom de branding — pas besoin d'y ajouter le nom technique.

## Vérification

- `npm run build` : confirmer que les 4 pages `/modules/<slug>` se génèrent sans erreur
- `npm run dev`, vérifier visuellement : `/modules` (grille + tableau dates + organisation mensuelle), `/modules/theorie-debutant-1` (et les 3 autres — hero avec les deux noms + slogan, contenu existant intact en dessous, blocs prérequis avec liens dynamiques), page d'accueil (Modules, Organisation mensuelle, témoignages, FAQ), `/contact` (checkboxes)
- Grep de contrôle : `grep -rn "Théorie Débutant\|Théorie Intermédiaire" src/` doit ne plus rien retourner
- Confirmer qu'aucun champ `shortDescription`/`fullDescription`/`targetAudience`/`whatYouDo`/`highlights` n'a été modifié (diff `src/data/modules.ts` doit ne montrer que des changements sur `title` + ajouts `technicalName`/`slogan`)

## Notes post-implémentation

Plusieurs itérations ont suivi ce plan initial et ont fait évoluer le résultat au-delà de sa portée d'origine :
- La section "Organisation mensuelle" et le tableau "Vue d'ensemble des dates" ont finalement été retirés (planning organique plutôt que jours fixes par module).
- Le contenu détaillé des séances a été déplacé de la page vers `modules.ts` (nouveaux types `SessionBlock`/`ModuleSession`) et étendu aux 4 modules, avec un rendu générique dans `[slug].astro`.
- Un emoji par module (`emoji?: string`) a été ajouté, affiché en badge sur les cards, le hero et le menu déroulant de la nav.
