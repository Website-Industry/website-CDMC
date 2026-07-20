# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Site vitrine (français) pour CDMC, des cours de musique à Toulouse. Static/hybrid site built with Astro, deployed on Vercel. Content, commit messages, and UI copy are in French — keep new content in French unless told otherwise.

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

- `src/data/modules.ts` — single source of truth for all course modules. Only the 4 theory modules are active/visible (`theorie-debutant-1/2`, `theorie-intermediaire-1/2`, niveau 1–4, a progressive single-choice track — not cumulative). MAO, Piano, and Rythmique still exist in the array but carry `hidden: true`: their data is kept for a possible future reactivation, but `getStaticPaths` (in `[slug].astro`) and the listing pages filter them out (`modules.filter(m => !m.hidden)`), so their routes 404 and they never render. When re-enabling a hidden module, flip `hidden` to `false`/remove it — don't re-add it from scratch. Each module carries its schedule, 2026 session dates, capacity, niveau, and optional `comingSoon`/`almostFull` status flags that drive badge styling across pages. `src/pages/modules/[slug].astro` renders one page per visible module; `src/pages/modules/index.astro` lists them and auto-sorts active modules before paused (`comingSoon`) ones.
- `src/data/pricing.ts` — a single flat price (`price.cyclePrice`/`monthlyPrice`) plus payment installment options and shared practical info (cycle length, session duration, location). The 4 theory modules are mutually exclusive tiers of one progressive path, not combinable, so there is no per-module-count pricing table — update the price here rather than hardcoding it in pages.
- Past/future session dates are computed at render time by comparing against the current date (see the date-validation logic added for module session lists) — there's no stored "is past" flag in the data, so changing the reference date logic affects all module pages at once.
- **Forms → Notion pipeline**: `ContactForm.astro` posts to `src/pages/api/{contact,inscription}.ts`, which call `src/lib/notion.ts` (`createContactPage` / `createInscriptionPage`) to create rows in a Notion database. Property names in the Notion payload (`Nom`, `Email`, `Type`, `Message`, `Modules`, `Commentaire`, `Date`) must match the Notion database schema exactly (case-sensitive) — see `NOTION_SETUP.md`.
- API routes require server rendering (`export const prerender = false`), which is why `astro.config.mjs` uses `output: 'hybrid'` with the `@astrojs/vercel/serverless` adapter rather than pure `static`.
- Color palette (warm/terracotta) is defined in **two places that must stay in sync**: `tailwind.config.mjs` (Tailwind color scale) and the CSS custom properties in `src/layouts/BaseLayout.astro` (used for dark mode variants). Dark mode uses Tailwind's `class` strategy, toggled by `DarkModeToggle.astro` and persisted to `localStorage`.
- Module pre-selection: `/contact?module=<slug>` pre-checks the corresponding module checkbox in `ContactForm.astro`.

## Stale docs — don't trust without verifying against code

`DEPLOIEMENT.md`, `FORMULAIRE_ACTIVATION.md`, and `FORMULAIRE_REACTIVATION.md` describe the forms/Notion integration as disabled and the site as `output: 'static'`. This is no longer true: forms are live (`FORM_DISABLED = false` in `ContactForm.astro`), `src/lib/notion.ts` and `src/pages/api/*` exist and are wired up, and `astro.config.mjs` is already `output: 'hybrid'` with the Vercel serverless adapter. Treat those three files as historical/outdated rather than current instructions.
