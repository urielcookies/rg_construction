# RG Construction

Marketing site for RG Construction (Rosario Garcia), Rio Rancho / Albuquerque, NM. English by default, with a Spanish toggle in the navbar.

## Project Structure

```text
/
├── public/                  # favicon (served as-is)
├── src
│   ├── assets/              # images processed at build time (placeholders now, real photos later)
│   ├── components/
│   │   ├── islands/         # React + Mantine: QuoteForm, ProjectGallery, Faq
│   │   └── sections/        # static Astro sections (Hero, Services, Process, ...)
│   ├── content/             # business facts, services, projects, photos, FAQ, reviews
│   ├── i18n/                # English/Spanish text for the islands
│   ├── layouts/Layout.astro # <head>, SEO, header/footer
│   ├── lib/                 # quote form logic, gallery images, helpers
│   ├── pages/               # Home, Services, Projects, About, Contact
│   └── styles/              # tokens, brand switch, Mantine theme, motion
└── .github/workflows/       # GitHub Pages deploy
```

## Commands

All commands are run from the root of the project:

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:4321`  |
| `npm run build`   | Builds the production site to `./dist/`      |
| `npm run preview` | Previews the build locally before deploying  |
| `npm run check`   | Type-checks the project                      |

## Setup

- Copy `.env.example` to `.env` and set `PUBLIC_QUOTE_API_URL` (EversCodeAPI) so the quote form can send.
- Business facts live in `src/content/business.ts`; `null` values show a yellow placeholder until filled in.
- Photos: put files in `src/assets/` and set them in `src/content/photos.ts` (page photos) or `src/content/projects.ts` (gallery).
- Colors: `src/styles/brand.ts` switches between `navy-gold` and `terracotta`.

## Deploy

Pushing to `main` deploys to GitHub Pages. Repo variables (Settings → Secrets and variables → Actions → Variables):

- `SITE_URL`: the site's address, e.g. `https://rgconstruction.everscode.com`
- `PUBLIC_QUOTE_API_URL`: `https://api.everscode.com`
