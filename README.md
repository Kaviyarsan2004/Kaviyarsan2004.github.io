# Kaviyarasan Ganesamoorthy — portfolio

A custom, static Astro portfolio focused on energy systems research, optimization, scientific software, and engineering. Published at **https://kaviyarsan2004.github.io**.

## Run locally

Requires **Node.js 24 LTS** (minimum 22.23.4).

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. To check the production output:

```sh
npm run check
npm run build
npm run verify
npm test
npm run preview
```

The build produces `dist/`. No server, database, or external API is needed to browse the portfolio. All project content and filtering work without a GitHub API connection. The full project collection remains visible with JavaScript disabled.

`npm test` checks the compiled search, filters, empty-state recovery, shared URLs, and mobile navigation controls in a DOM. It does not replace visual testing at different viewport sizes. `npm run format` formats the source files.

## Updating content

- **Bio, education, contact links, skills, and certifications:** `src/data/profile.ts`.
- **Project case studies:** Markdown files in `src/content/projects/`. The schema in `src/content.config.ts` validates each entry. Set `featured: true` for homepage projects and use `order` to control their order.
- **Research and presentation records:** `src/pages/research.astro`; the thesis overview is in `src/content/research/`.
- **Page structure and design:** `src/pages/`, `src/components/`, `src/layouts/`, and `src/styles/`.
- **Legacy URLs:** `src/data/legacy.ts` preserves the original five Jekyll project URLs and the old `.html` page URLs. `/mywork` and `/mywriting` also redirect.

Images from the original site stay in `assets/images/`. `scripts/prepare-assets.mjs` copies supported image and PDF files into the generated, ignored `public/assets/images/` directory. Original video archives stay in the repository but are not published; project demonstrations link to the existing YouTube videos.

The five owner-supplied decks stay unchanged in `presention/`. The asset preparation step copies them to `public/presentations/` with stable, readable download URLs. Commit the source folder with the site; the generated copies are ignored. Slide figures are extracted into optimized WebP assets in `assets/images/` and captioned in the case studies.

The flywheel's supplied `presention/wiring_diagram-v1.png` is copied unchanged to the published `/assets/images/flywheel-wiring-diagram.png` on each build, so replacing that source diagram updates the site. It is shown with the mechanical views and an explanation of the starter circuit and DAQ channels. The schematic's printed labels are project documentation, not independently validated component ratings.

All case-study figures open at full resolution, including without JavaScript. Wrap new figure images in an anchor to the same image URL with an accessible label, following the existing case studies. The build verification checks these links. Explanatory SVG diagrams for Air Mouse and the calculator are labeled separately from experimental plots. No coast-down, latency, or FPGA timing measurements have been invented.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` checks and builds pull requests. Pushes to `main` also deploy `dist/` to GitHub Pages.

For the first deployment after migrating from Jekyll, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Then push the reviewed changes to `main` or run the workflow manually. The repository is the account’s root Pages site, so no base path is needed.

## Content sources

The project gallery contains seven projects: the metal detector, theremin circuit, Air Mouse, FPGA calculator, AFM scratch-depth prediction, computational design of energy materials, and flywheel kinetic energy storage. The CRM project was removed at the owner's request; both its modern and original URLs lead to the work collection. The metal detector and theremin still lead the gallery. Air Mouse uses actual hand-tracking screenshots.

Additional projects inferred from GitHub repositories remain removed. New case studies should be added only from details the owner provides. The materials capstone now appears because its preliminary design presentation was explicitly supplied; it is not a restored GitHub-generated entry.

The AFM case distinguishes pooled R² from within-cut performance and identifies its exploratory validation limits. The materials case is labeled preliminary design. The flywheel case documents CAD and prototype assembly without claiming measured efficiency. The energy-siting overview distinguishes the May thesis framework from the November INFORMS results; their different scenario sets are not combined.

Expanded figures include AFM inputs, history windows, validation folds, held-out prediction curves, and RMSE comparisons; materials subsystem diagrams; flywheel CAD views, printed gear, and wiring; and regional farmland-cost plots. The original circuit schematics and oscilloscope captures are retained with explanations of how to read them. The narrative uses the owner's project records and supplied slides, without adding unsupported personal anecdotes or performance claims.

The owner-supplied résumé is the source for completed degrees, technical skills, and professional experience. The current doctoral role and thesis context were previously confirmed through the owner's [LinkedIn profile](https://www.linkedin.com/in/kaviyarasan-ganesamoorthy). The résumé's older “seeking a PhD” summary is not used as the current role. The source résumé remains outside the published website.

The thesis is kept separately on the Research page and links to its [ProQuest record](https://www.proquest.com/openview/a69d2ed7df60715fe2eeee10d6ef3818/1?pq-origsite=gscholar&cbl=18750&diss=y). Conference contributions link to the [SIAM OP26 abstracts](https://www.siam.org/media/r0be0xtr/op26_abstracts_v3.pdf) and [NERCCS 2025 program](https://nerccs2025.github.io/NERCCS2025-program-book.pdf).

The current portrait is the owner-supplied presentation photo in `assets/images/kaviyarasan-presenting.jpeg`. Astro generates optimized WebP versions for the homepage avatar and About page. Cropping is handled in CSS; the supplied image itself is unchanged. Other illustrations are editable SVG/CSS artwork and are conceptual, not research data visualizations.

The old Jekyll templates and duplicate Markdown pages have been retired. Their original versions remain in Git history.
