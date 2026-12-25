# Sheena's portfolio

Astro and SCSS. Needs the Node version in `.nvmrc` (`nvm use`).

- `npm run dev`: local site at http://localhost:4321
- `npm run build`: type check, then build to `dist/`
- `npm run resume`: rebuild `public/resume.pdf` from `resume/resume.md` (uses Google Chrome)
- `npm run todo`: list the text placeholders still to fill in

## Where things are

- `src/data/site.ts`: name, links, email and résumé
- `src/pages/index.astro`: home page
- `src/content/stories/*.md`: one file per story. `order` sets its place, `categories` its filters
- `src/data/client-sites.ts`: the client sites, by group (screenshots in `src/assets/clients/`)
- `src/data/categories.ts`: categories (also listed in the filter rule in `global.scss`)
- `src/data/themes.ts`: theme names, hues and radii. The first one is the default; their colours and fonts are in `_tokens.scss`
- `src/components/ThemeLab.astro`: the live theme panel. Its Sun setting uses `src/data/sun.ts`, the sunrise and sunset times in Vancouver
- `src/pages/demos.astro`: the page with all the demos. `index.astro` shows two of them
- `src/data/demos.ts`: the title and intro of each demo. Each one also has a component, a file of rules in `src/data/` and a stylesheet:
  - tide: `TideWindow.astro`, `tide.ts`, `_tide.scss`
  - dock: `BerthPlanner.astro`, `berth-plan.ts`, `_planner.scss`
  - mooring (canvas): `MooringPlan.astro`, `mooring.ts`, `_mooring.scss`
  - rewriter: `CodeRewriter.astro`, `rewrite.ts`, `_rewriter.scss`
  - style checker: `StyleChecker.astro`, `style-rules.ts`, `_checker.scss`
- `src/components/Dog.astro`: the dog drawing in About, with its styles in `src/styles/_dog.scss`
- `src/styles/_tokens.scss`: colours, spacing, fonts and each theme's background pattern (drawings in `src/assets/patterns/`), and the Chinese name on its seal
- `src/components/Seal.astro`: the small red seal beside each heading

## Publishing

Every push to `main` builds the site and puts it on https://maysheena1103.github.io (see `.github/workflows/deploy.yml`).
