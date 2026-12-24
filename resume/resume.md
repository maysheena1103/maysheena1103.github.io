# Hsiu Chen (Sheena) Chen

Front-End Engineer · Coquitlam, BC · maysheena1103@icloud.com · [linkedin.com/in/hsiu-chen-chen-5350031b8](https://www.linkedin.com/in/hsiu-chen-chen-5350031b8)

## Summary

Front-end engineer with 5+ years owning the UI architecture of an enterprise Angular platform that serves 10+ port clients across the Americas, Europe, Oceania, Asia, the Middle East and Africa. Drove the Angular 20 cutover of a 2,300-file production client and owned its UI and Kendo-theme migration across 40+ screens. Planned and finished a 12-phase styling modernization program, enforced by a CI ratchet that fails on any new style finding. Builds data-dense planning UIs and AI-assisted engineering tools that teammates use, with automated guardrails.

## Technical Skills

- **Frameworks & languages:** Angular 11–21 (signals, standalone components, new control flow), Angular Elements / web components, TypeScript, RxJS 7, JavaScript, HTML5
- **Styling & UI:** SCSS/Sass architecture (Sass modules, `@use` / `@forward`), CSS custom properties and palette tokens, runtime light/dark and multi-theme switching, SVG icon systems, responsive and mobile layouts, print styles, Kendo UI for Angular (themes, ThemeBuilder)
- **Data-dense UI:** Bryntum Scheduler, Leaflet / MapLibre maps, amCharts
- **Build & tooling:** Nx monorepos, esbuild, npm, GitHub Actions CI, Stylelint and a custom style checker, Node.js and Python tooling scripts, Git
- **AI-assisted development:** Claude Code (agents, skills, hooks), GitHub Copilot instructions
- **Other:** reading .NET backend code for cross-repo dependencies, read-only SQL, Jira, Confluence, Scrum

## Experience

### Front End Software Developer (Software Engineer 2) — Wärtsilä Voyage (formerly PortLink)

Vancouver, BC · Hybrid · Apr 2021 – Present

Enterprise port-management platform (planning, scheduling, mapping) serving 10+ port clients on several continents from one codebase: a legacy Angular product with 6,305 files under `src/`, and a new Nx / Angular 20 platform.

- **Drove the Angular 20 cutover of a 2,300-file production client.** With teammates running the Angular version steps, the cutover took the client from Angular 11, Kendo UI 5 and RxJS 6 to Angular 20, Kendo UI 21 and RxJS 7. Owned the UI and Kendo-theme migration (Kendo theme v12 variables, ThemeBuilder): 76 of about 117 migration-branch commits (as of Aug 2026) and 40+ screens, each its own ticket. Merged the 2,306-file cutover to `main` in Oct 2026, then shipped post-merge UI fixes for several clients.
- **Led the Angular 18 → 21 and Kendo UI 26.1 upgrade of a client-specific release line (Dec 2026).** Ran the ng update steps (Angular core and CLI, Material / CDK 18 → 20 → 21, TypeScript 5.9), moved Kendo to theme 14 while keeping the existing theme 10 look component by component (dialogs, tabs, grids, pagers, calendars, pickers), and removed unused stylesheets and dead code.
- **Owned and finished a 12-phase styling modernization program** (Oct–Dec 2026, about 40 PRs) **backed by 53 styling decision records**: a layered Sass-module architecture (150 files from `@import` to `@use`) whose CSS-free core cut 7.6 MB from the admin JS bundle and 5.6 MB from the portal's, runtime themes switched by one class on `<html>`, and an app-wide SVG icon registry (381 files) that replaced Font Awesome 4.7. Retired the legacy styles (375 files, about 148,000 lines removed) and locked in styling rules v1.0, with most rules at 0 findings across 308 SCSS and 896 HTML files.
- **Enforced UI standards through CI.** Authored and own the styling rules (22 SCSS, 17 HTML and 12 Kendo rules), with a teammate contributing template rules, and wrote a dependency-free style checker with a per-file ratchet; the GitHub Actions style guard has failed on any new style finding on `main` since Nov 2026. Code owner and sole reviewer of the styling rules and the style baseline.
- **Removed dead CSS with proof, not guesses.** Built a candidate report, removal proof and a SQL inventory, run on each port's database, of class names stored as data; removed 218 global and 35 component selectors, with compiled-CSS diffs to prove each refactor changed no output.
- **Built the new platform's styling foundation:** a 171-file SCSS restructure, runtime theme switching and the Kendo theme v12 upgrade; later made the style tools configurable, exported them to the new platform and wrote its plan to adopt rules v1.0.
- **Built data-dense planning UIs:** a Bryntum berth-planning scheduler in both products (drag-and-drop with safety distances, double banking, hard/soft limits, timeline zoom, outages, export of plans and layouts), map views with vessel popups and hover tooltips, marine pilot and tugboat dispatch boards, and an amCharts tidal chart. The new platform's berth-plan daily view also runs inside the legacy app as a web component.
- **Added AI-assisted development with guardrails:** a script that generates CLAUDE.md, Claude skills and Copilot instruction files from the styling docs; shared Claude Code agents (Angular migrator, code reviewer) and skills in the repository; and an edit hook that runs the style checker.
- **Built a team ready-check tool** (Claude Code skill, releases 0.1.0–0.3.5) that grades Jira tickets READY, NOT READY or WAITING ON INPUT with evidence before Backlog Refinement, across 6 ports; developers, the product owner and QA now use it. Set up the team's skill catalog.
- **Built a cross-repo dependency map** of the Angular client and .NET backend: 292 code-verified claims, 7/7 tickets in blind backtests. Reported 29 suspected defects to the team lead (8 since fixed) and presented it to the scrum master, tech lead and leadership.
- **Upgrades before the cutover:** restyled every Kendo component family for Angular 18 for one client (Oct–Dec 2025), adding a zoom-level mode and colours for the night, dusk and quiet-light themes; earlier, updated the Sass for Angular 12 and upgraded Kendo themes (2022, 2023).
- **UI systems on the legacy product:** a primary/secondary button system across the admin app, an error and mandatory-field style system for vessel visits and forms, and the Wärtsilä brand colours with a mobile-friendly menu (2024). Themes: night, grayscale, quiet-light and dusk, with automatic day/night switching by sunrise and sunset.
- **Client workflows and features:** suitability and pre-arrival request forms, a dynamic Form Builder, invoices and billing, print styles for port clearance and certificates, a notification centre, and an in-product chatbot UI with a draggable chat window (2026).
- **Mobile, localization and accessibility:** mobile views of the berth plan, public lineup and port community system (PCS) app; metric/imperial unit switching; French and Arabic locale formats; screen-resolution-aware font sizes; keyboard tab-order fixes and module accessibility settings.

### Freelance Web Designer — Self-employed

2014 – 2015

- Built responsive, mobile-friendly websites for small-business clients, including a company site, a restaurant, an e-commerce store and a kindergarten, using PHP and the Susy Sass grid system.

### English studies and other work

2016 – 2021

- Studied English full time in the LINC program (Language Instruction for Newcomers to Canada, 2016–2019), then worked at Wendy's (2019–2021).

### Web Design Assistant — Cheng Lan Creative Design Co., Ltd.

Kaohsiung, Taiwan · Oct 2013 – Jul 2014

- Built and maintained client websites, including shopping-cart and video features, and converted design-engine output into readable graphical formats.

## Education

Bachelor of Business Administration — Cheng Shiu University, Kaohsiung, Taiwan, 2014
