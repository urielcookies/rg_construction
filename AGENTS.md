## Development

Start the dev server with:

```
npm run dev
```

The site runs at `localhost:4321`. Verify changes with `npm run check` and `npm run build` (no test suite).

## Project Layout

- Pages live in `src/pages/` (file-based routing)
- Static sections are `.astro` files in `src/components/sections/`; interactive parts are React + Mantine islands in `src/components/islands/`
- Business facts, services, photos and FAQ live in `src/content/`; unconfirmed facts are `null` and render as a visible placeholder
- Static text is bilingual via `<T en="…" es="…" />`; islands use `useT()` with `src/i18n/en.ts` / `es.ts`
- Static files (favicon) live in `public/`

## Commands

- `npm run dev` — start the local dev server
- `npm run build` — build the production site to `./dist/`
- `npm run preview` — preview the production build locally
- `npm run check` — type-check
