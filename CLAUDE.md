# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Site vitrine (français) pour CDMC, des cours de musique à Toulouse. Static/hybrid site built with Astro, deployed on Vercel. Content, commit messages, and UI copy are in French — keep new content in French unless told otherwise.

## Content strategy (in progress — not yet reflected in code)

The site is mid-repositioning from a level-first framing ("Théorie Débutant 1/2, Intermédiaire 1/2") to a persona-first one: visitors should recognize themselves in a profile before being told which module fits. This section is the source of truth for that direction until it's implemented — see `contexte_projet/CDMC_Personas.md` and `contexte_projet/CDMC_Modules.md` for the full detail behind each summary below.

**New module names** (map to existing slugs — do not rename slugs/routes without discussion, only the display name/copy):
| Current slug | Current display name | New display name | Slogan |
|---|---|---|---|
| `theorie-debutant-1` | Théorie Débutant 1 | Le Déclic | Aucune notion, aucune pression, juste l'envie de comprendre. |
| `theorie-debutant-2` | Théorie Débutant 2 | Les Repères | Tu commences à sentir les choses, on va les rendre claires. |
| `theorie-intermediaire-1` | Théorie Intermédiaire 1 | La Structure | Tu sais jouer, mais sais-tu vraiment pourquoi ça marche ? |
| `theorie-intermediaire-2` | Théorie Intermédiaire 2 | L'Exploration | Un sujet, creusé à fond, à ton rythme. |

Level is defined strictly by mastered notions (see the self-positioning quiz below), never by practice medium (ear vs. sheet music) or instrument. Don't let module copy imply that reading music is a prerequisite for the higher tiers — that's an explicit anti-pattern from earlier drafts.

**Four personas** drive the top-of-funnel copy (landing page, module intros): L'Intuitif·ve (plays/sings by feel, wants to understand to progress, not to formalize an already-strong ear), Le/La Diplômé·e Frustré·e (years of conservatoire/reading, can execute but can't explain), Le/La Curieux·se Débutant·e (no practice yet, held back by fear/old solfège trauma), Le/La Producteur·rice Autodidacte (years of MAO/production, no theory vocabulary, wants to unblock creative patterns). Each has its own trigger phrase and vocabulary — pull from `contexte_projet/CDMC_Personas.md` rather than inventing new phrasing when writing persona-facing copy.

**Self-positioning quiz (planned, not yet built)**: 8 questions, 7 scored (0–2 pts each, max 14), 1 unscored (practice style, used only to flavor the result message). Score bands map to the 4 modules above. Full question text and scoring table in `contexte_projet/CDMC_Quiz_Positionnement.md`. Open implementation questions: native component vs. external form (native preferred, to stay in the site's tone and show an instant personalized result), and whether/how to persist results (score, recommended module, unscored answer, optional email, date) for lead tracking — no schema or storage decision made yet, don't assume a `quiz_results` table or similar exists.

**Site structure decision (not yet made)**: whether personas get their own dedicated pages (mirror structure, one per persona) or live as stacked sections on a single landing page. Don't restructure routing around personas until this is confirmed.

## Commit messages

Use Conventional Commits (`type(scope): description`, e.g. `feat(modules): ...`, `fix(contact-form): ...`). This matches the existing git history — keep following it for new commits.

## Commands

```bash
npm run dev       # dev server at http://localhost:4321
npm run build     # build to dist/
npm run preview   # preview the production build locally
```

There is no lint, typecheck, or test script configured in `package.json` — don't assume `npm test` or `npm run lint` exist.

### Local Notion setup

Forms POST to Notion via `src/lib/notion.ts`. To exercise them locally, create `.env` (see `.env.example`) with `NOTION_TOKEN` and `NOTION_DATABASE_ID` — see `NOTION_SETUP.md` for how to provision the integration and database schema. Without these vars, `getNotionClient()` throws.

## Architecture

- `src/data/modules.ts` — single source of truth for all course modules. Only the 4 theory modules are active/visible (`theorie-debutant-1/2`, `theorie-intermediaire-1/2`, niveau 1–4, a progressive single-choice track — not cumulative). MAO, Piano, and Rythmique still exist in the array but carry `hidden: true`: their data is kept for a possible future reactivation, but `getStaticPaths` (in `[slug].astro`) and the listing pages filter them out (`modules.filter(m => !m.hidden)`), so their routes 404 and they never render. When re-enabling a hidden module, flip `hidden` to `false`/remove it — don't re-add it from scratch. Each module carries its schedule, session dates (for the currently active cycle — see `cycles.ts` below), capacity, niveau, and optional `comingSoon`/`almostFull` status flags that drive badge styling across pages. `src/pages/modules/[slug].astro` renders one page per visible module; `src/pages/modules/index.astro` lists them and auto-sorts active modules before paused (`comingSoon`) ones.
- `src/data/cycles.ts` — registry of the school's successive enrollment cycles (`Automne-Hiver`/`Printemps-Été`, each tagged `past`/`active`/`upcoming`). `activeCycle` drives `pricing.ts` (duration, months, year) and is what `modules.ts`'s `dates` arrays should match. `upcomingCycle` is shown for visibility (FAQ, `/modules` history table) without needing per-module session dates yet. **To roll over to the next cycle**: flip statuses in this file (active→past, upcoming→active, append a new upcoming entry), then update `modules.ts`'s `dates` arrays to match the new active cycle — no page needs touching, since pages read `pricingInfo.cycleYear`/`cycleDuration`/`cycleMonths` rather than hardcoding a year or month range.
- `src/data/pricing.ts` — `price.cyclePrice` is *derived* (`monthlyPrice × pricingInfo.cycleDuration`, itself derived from `activeCycle`), not a hardcoded constant — never hand-edit `cyclePrice` directly, change the active cycle's month count instead. The 4 theory modules are mutually exclusive tiers of one progressive path, not combinable, so there is no per-module-count pricing table. `paymentOptions[].description` intentionally uses relative wording ("à l'inscription", "à mi-cycle") rather than calendar month names, so it never needs updating when the cycle changes.
- Past/future session dates are computed at render time by comparing against `pricingInfo.cycleYear` (see the `isDatePast` helper duplicated in `modules/index.astro` and `modules/[slug].astro`) — there's no stored "is past" flag in the data, so changing the reference year affects all module pages at once.
- **Forms → Notion pipeline**: `ContactForm.astro` posts to `src/pages/api/{contact,inscription}.ts`, which call `src/lib/notion.ts` (`createContactPage` / `createInscriptionPage`) to create rows in a Notion database. Property names in the Notion payload (`Nom`, `Email`, `Type`, `Message`, `Modules`, `Commentaire`, `Date`) must match the Notion database schema exactly (case-sensitive) — see `NOTION_SETUP.md`.
- API routes require server rendering (`export const prerender = false`), which is why `astro.config.mjs` uses `output: 'hybrid'` with the `@astrojs/vercel/serverless` adapter rather than pure `static`.
- Color palette (warm/terracotta) is defined in **two places that must stay in sync**: `tailwind.config.mjs` (Tailwind color scale) and the CSS custom properties in `src/layouts/BaseLayout.astro` (used for dark mode variants). Dark mode uses Tailwind's `class` strategy, toggled by `DarkModeToggle.astro` and persisted to `localStorage`.
- Module pre-selection: `/contact?module=<slug>` pre-checks the corresponding module checkbox in `ContactForm.astro`.

## Stale docs — don't trust without verifying against code

`DEPLOIEMENT.md`, `FORMULAIRE_ACTIVATION.md`, and `FORMULAIRE_REACTIVATION.md` describe the forms/Notion integration as disabled and the site as `output: 'static'`. This is no longer true: forms are live (`FORM_DISABLED = false` in `ContactForm.astro`), `src/lib/notion.ts` and `src/pages/api/*` exist and are wired up, and `astro.config.mjs` is already `output: 'hybrid'` with the Vercel serverless adapter. Treat those three files as historical/outdated rather than current instructions.