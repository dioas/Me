# Dio Adhita Saputra — Portfolio

Personal portfolio of **Dio Adhita Saputra**, Senior Frontend Developer.
Built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**,
and shipped as a fully static site.

Light and colourful by default with a navy dark theme, Geist throughout, and interactive pieces that
demonstrate the work instead of decorating it: a platform you can ship squads
from, sliders wired to the site's own design tokens, and a before/after race for
the performance number. `/tmii/` hosts a walkable 3D map of Taman Mini Indonesia
Indah.

## Tech stack

- [Next.js 16](https://nextjs.org/) — App Router, static export (`output: 'export'`)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting started

> Requires **Node 20.9+** (Node 22 recommended — see `.nvmrc`).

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
public/tmii/    # Jelajah TMII 3D, a standalone page served at /tmii/
```

## Editing content

Everything on the page comes from `lib/data.ts`:

| Export         | What it drives                                              |
| -------------- | ----------------------------------------------------------- |
| `profile`      | Name, headline, contact links, CV path                       |
| `focus`        | The technology strip under the hero                          |
| `metrics`      | The four-number strip under the hero                         |
| `tokenRamp`    | The swatches in the design-system tile (each entry names a live CSS custom property) |
| `tokenDefaults` | Slider start values. Keep in sync with `--hue` and `--radius` in `app/globals.css` |
| `architecture` | The five squads on the hero platform                          |
| `tmii`         | The TMII 3D card and its navigation entry                     |
| `perfMethods`  | The chips in the performance tile                             |
| `caseStudies`  | The work write-ups: result, four steps, what it bought and cost. Each one's drawing is mapped by `index` in `components/Work.tsx` |
| `sideProjects` | Publicly linkable projects                                    |
| `roles`        | The employment history. `from`/`to` size the career bar       |
| `notes`        | Writing. The Notes section only renders when this is non-empty, and section numbers renumber themselves |
| `about`        | About copy                                                    |

## Jelajah TMII 3D

`public/tmii/` is a copy of the "Jelajah TMII 3D" Claude artifact: plain
JavaScript and a vendored three.js r160, outside the Next.js bundle. The `.js`
files and `font.css` are byte-identical to the artifact, so an update means
copying them over again. Only `index.html` differs: exit links back to the
portfolio, a favicon, share tags, and a Content-Security-Policy that blocks every
request to other sites, because the page can read the visitor's GPS position.

It is a full page rather than an iframe because its GPS mode only turns on over
HTTPS at the top level. Opening hours, prices and events live in `data.js` and
go stale, so check them now and then.

`preview/*.webp` are screenshots of the map at four times of day, used by the
card on the home page.

## Design system

Semantic tokens (`--canvas`, `--surface`, `--line`, `--text`, `--muted`,
`--accent`, …) are declared twice in `app/globals.css`: once on `:root` for dark
and once on `.light`, the default. Tailwind maps them through an
`@theme inline` block, so utilities such as `bg-canvas` and `text-muted`
re-resolve when the theme class flips. Adding a colour means adding it in three
places: `:root`, `.light`, and the `@theme inline` map.

Depth comes from a hairline border plus a top-edge sheen (the `panel` utility),
not drop shadows. Type is Geist for everything,
with Geist Mono carrying the technical voice through the `label` utility. Both
are loaded as variable fonts via `next/font`.

Every foreground/background pair clears WCAG AA in both themes; Lighthouse
accessibility is kept at 100.

### Theming

Light is the default for every first-time visitor, because most visitors read on
a normal screen in daylight and [NN/g advises against dark by
default](https://www.nngroup.com/articles/dark-mode/) for a general audience.
Dark is opt-in through the toggle and remembered in `localStorage`.

Every colour derives from `--hue` in OKLCH. Lightness is fixed per token, so text
contrast holds as the hue slider turns. The supporting colours are offsets from
the same hue (`hueShifts` in `lib/data.ts`, `--pop` in the CSS). `.field`
re-declares the tokens for a solid accent area such as Contact.

`<html>` is rendered with `.light`, and `app/layout.tsx` inlines a small pre-paint
script that removes it for visitors who chose dark, so they never see a flash.
`<html>` carries
`suppressHydrationWarning` because that script mutates a server-rendered
attribute. `ThemeToggle` swaps the icon in pure CSS off the `light:` variant
rather than component state, which keeps it correct before hydration.

### Motion

Section entrances and the progress line in the navigation are CSS scroll-driven
animations behind `@supports`, so browsers without them, and visitors without
JavaScript, simply see the content. The theme switch uses a view transition, and
case studies are native `<details>`. `prefers-reduced-motion` collapses all of it.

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
