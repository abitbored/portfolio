# Abi’s illustrated field journal

Abimanyu Wahyu Palagan’s English-language engineering portfolio. React, strict TypeScript, React Router, Vite, and Tailwind CSS produce a static site with a pre-rendered homepage, five case studies, and an engineering note.

## Local development

Use Node 24 (the pinned version is in `.nvmrc`) and npm. Run `npm ci` followed by `npm run dev`. Build with `npm run build`, then serve the generated files with `npm run preview`. The production preview serves each route’s HTML and returns the generated 404 page for unknown page routes.

## Editing the portfolio

Edit profile links, expertise, and the career timeline in `src/profile.ts`. Home sections and education are in `src/Home.tsx`. Theme tokens and responsive rules are in `src/style.css`. The theme preference loads before rendering through `public/theme.js`.

Add case studies in `src/projects.ts`. Give each a unique URL slug, a category, a factual summary, technologies, diagram nodes, and relationships. Each node has an ID, label, kind, and explanation. Each relationship names two existing IDs and describes their connection. The same collection supplies cards, routes, pre-rendered pages, and sitemap entries. Selectable diagram nodes and their textual descriptions are rendered by `src/Diagram.tsx`.

Keep private source résumés outside the repository. Place only the approved public PDF at `public/resume/abimanyu-wahyu-palagan.pdf` and rebuild to enable its download.

## Verification

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e`. Browser tests use installed Chrome on Windows. On Linux install Chromium with `npx playwright install --with-deps chromium`. CI runs the same checks on pull requests and pushes to main. Configure required checks in branch protection once the repository is connected.

## Release

The gatehouse illustration was generated for this portfolio. Spectral and Source Sans 3 are self-hosted through Fontsource under the SIL Open Font License. The licenses are in public/licenses/.

### Measurements from the previous design

Lighthouse 13.6.0 measured the local production preview with its default simulated mobile settings (150 ms RTT, 1,638.4 Kbps throughput, 4× CPU slowdown). The median of three runs per route was:

| Route                | Performance | Accessibility | Best practices | SEO |
| -------------------- | ----------: | ------------: | -------------: | --: |
| Home                 |         100 |           100 |            100 |  63 |
| Online Store Backend |         100 |           100 |            100 |  63 |

Both SEO scores fell below the target of 95 because preview indexing is disabled. Repeat these checks on the approved, indexable release. The local production build contains approximately 90 kB of compressed application JavaScript. Field performance requires real visitor measurements.

### Hosting

Deploy the generated `dist/` directory after owner approval. Vercel is the preferred host. Serve generated directory indexes and the root `404.html` for unknown routes. Host header settings are in `vercel.json`. Confirm HTTPS, headers, direct case study URLs, refreshed pages, and 404 responses on the chosen host.

Preview builds discourage indexing. Set `VITE_SITE_URL` to the final approved HTTPS origin to generate the sitemap and canonical links. Set `VITE_PUBLIC_INDEXING=true` only for an approved production release. Review the public copy, professional disclosures, contact links, project source/demo links, and résumé before launch.
