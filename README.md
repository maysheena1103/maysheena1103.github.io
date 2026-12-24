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
- `src/data/themes.ts`: theme names, hues and radii; their colours and fonts are in `_tokens.scss`
- `src/components/ThemeLab.astro`: the live theme panel
- `src/components/BerthPlanner.astro`: the berth planner demo. Its ships and rules are in `src/data/berth-plan.ts`, its styles in `src/styles/_planner.scss`
- `src/components/Dog.astro`: the dog drawing in About, with its styles in `src/styles/_dog.scss`
- `src/components/StyleChecker.astro`: the style checker demo. Its rules are in `src/data/style-rules.ts`, its styles in `src/styles/_checker.scss`
- `src/styles/_tokens.scss`: colours, spacing and fonts

## Publishing

Every push to `main` builds the site and puts it on https://maysheena1103.github.io/sheenaPortfolio/ (see `.github/workflows/deploy.yml`).
