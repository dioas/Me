# Dio Adhita Saputra — Portfolio

Personal portfolio of **Dio Adhita Saputra**, Senior Frontend Developer.
Built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**,
and shipped as a fully static site.

Dark by default with a light theme, Geist throughout, and a bento grid whose
tiles hold real artefacts — the site's own design tokens, the micro-frontend
shell diagram, the performance number — rather than decoration.

## Tech stack

- [Next.js 15](https://nextjs.org/) — App Router, static export (`output: 'export'`)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting started

> Requires **Node 18.18+** (Node 22 recommended — see `.nvmrc`).

```bash
nvm use            # picks up Node 22 from .nvmrc
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # generates a static site in ./out
```

## Deployment

The site is a static export, so it can be hosted anywhere for free.

### GitHub Pages

Pushing to `master` triggers `.github/workflows/static.yml`, which builds the
site and deploys `./out` to GitHub Pages.

- For a **project page** (`username.github.io/<repo>`) the workflow sets
  `PAGES_BASE_PATH` to the repo name so assets resolve correctly.
- For a **user page** or a **custom domain**, leave `PAGES_BASE_PATH` empty.

### Vercel

Import the repo on Vercel — no extra config needed (the Hobby plan is free for
personal projects).

## Project structure

```
app/            # App Router entry (layout, page, global styles, robots, sitemap)
components/     # Page sections & shared components
lib/data.ts     # All portfolio content (edit here to update the site)
CV/             # CV source (HTML) and the exported PDF
public/         # Static assets (published CV, portrait)
```

## Editing content

Everything on the page comes from `lib/data.ts`:

| Export         | What it drives                                              |
| -------------- | ----------------------------------------------------------- |
| `profile`      | Name, headline, contact links, CV path                       |
| `focus`        | The technology strip under the hero                          |
| `metrics`      | The four-number strip under the hero                         |
| `tokenRamp`    | The swatches in the design-system tile (each entry names a live CSS custom property) |
| `architecture` | The shell/domain diagram in the architecture tile             |
| `perfMethods`  | The chips in the performance tile                             |
| `caseStudies`  | The long-form work write-ups (problem, approach, outcome)     |
| `sideProjects` | Publicly linkable projects                                    |
| `roles`        | The compact employment history                                |
| `notes`        | Writing. The Notes section only renders when this is non-empty, and section numbers renumber themselves |
| `about`        | About copy                                                    |

## Design system

Semantic tokens (`--canvas`, `--surface`, `--line`, `--text`, `--muted`,
`--accent`, …) are declared twice in `app/globals.css`: once on `:root` for the
dark default and once on `.light`. Tailwind maps them through an
`@theme inline` block, so utilities such as `bg-canvas` and `text-muted`
re-resolve when the theme class flips. Adding a colour means adding it in three
places: `:root`, `.light`, and the `@theme inline` map.

Depth comes from a hairline border plus a top-edge sheen (the `panel` utility),
not drop shadows, which read cheap on near-black. Type is Geist for everything,
with Geist Mono carrying the technical voice through the `label` utility. Both
are loaded as variable fonts via `next/font`.

Every foreground/background pair clears WCAG AA in both themes; Lighthouse
accessibility is kept at 100.

### Theming

Dark is the default for every first-time visitor. `prefers-color-scheme` is
deliberately not consulted — light is opt-in through the toggle and remembered
in `localStorage` from then on.

`app/layout.tsx` inlines a small pre-paint script that reads that stored choice
and adds `.light` before first paint, so a returning light-theme visitor never
sees the dark default flash. `<html>` carries
`suppressHydrationWarning` because that script mutates a server-rendered
attribute. `ThemeToggle` swaps the icon in pure CSS off the `light:` variant
rather than component state, which keeps it correct before hydration.

### Motion

Section entrances use `Reveal`, an IntersectionObserver wrapper. The hidden
state is gated behind `@media (scripting: enabled)`, so content is never
invisible when JavaScript does not run, and `prefers-reduced-motion` collapses
all transitions.

## Updating the CV

The CV source of truth is `CV/dio-adhita-saputra-cv.html`. To re-export after
editing it:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=CV/dio-adhita-saputra-cv.pdf \
  "file://$(pwd)/CV/dio-adhita-saputra-cv.html"

cp CV/dio-adhita-saputra-cv.pdf public/Dio-Adhita-Saputra-CV.pdf
```

`public/Dio-Adhita-Saputra-CV.pdf` is the file the site links to, so the filename
must stay in sync with `profile.cvUrl`.
