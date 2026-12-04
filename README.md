# Justin Cox — Portfolio

My personal portfolio, live at [jnx-portfolio2026.vercel.app](https://jnx-portfolio2026.vercel.app/). It's deliberately simple: a short intro, a filterable list of projects, and a details page for each project.

Built with [SolidStart](https://start.solidjs.com), SolidJS, TypeScript, and Tailwind CSS.

## Running locally

Requires Node 24+ and pnpm.

```bash
pnpm install
pnpm dev          # start the dev server
pnpm build        # production build
pnpm start        # run the production build
pnpm typecheck    # check types
```

## Project structure

```
src/
  data/Projects.json   All project content (cards and details pages)
  routes/              One file per page (file-based routing)
  components/          UI components
  lib/                 Helpers and site-wide constants
  types/               Shared TypeScript types
public/images/         Thumbnails and details-page screenshots
```

## Adding a project

Add an entry to `src/data/Projects.json`. Its shape is defined by `ProjectType` in `src/types/project.ts`:

- `slug` becomes the URL: `/projects/<slug>`
- `stack` entries double as the tags on the Projects page filter
- `pageContent` is a list of paragraph blocks, each with up to two images. The text supports inline markdown: `` `code` ``, `**bold**`, `*italic*`, and `[links](/url)`

Without `pageContent`, the project's card links straight to its live site instead of a details page.
