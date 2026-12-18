# dhanzs.dev

Personal open-source developer portfolio & sponsor hub for **Hánzs Dániel** (`danielhanzs`), featuring a dedicated internal project showcase for **Ctrl Space** (`cosmic-ext-applet-ctrl-space`) at `/ctrl-space` (and `/hu/ctrl-space`) alongside links to its official standalone site [ctrlspace.dhanzs.dev](https://ctrlspace.dhanzs.dev/).

## Stack

- **Astro 5** (static HTML output, i18n routing for `en` and `hu`, Astro `<Image>` optimization)
- **Tailwind CSS v4** (purple-forward dark & light themes with WCAG 2.1 AA contrast)
- **TypeScript** (interactive orbital canvas, spotlight border/surface glow, 3D tilt cards, magnetic CTAs, accessible gallery lightbox)
- **SEO & Deploy**: `@astrojs/sitemap`, `hreflang` alternates, Open Graph / Twitter metadata, JSON-LD (`Person`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`), `public/CNAME`, `public/robots.txt`, `.github/workflows/deploy.yml`.

## Local Development

```sh
npm install
npm run dev
```

Build and preview production output:

```sh
npm run build
npm run preview
```

## Adding Projects

1. Add an entry to `PROJECTS` in `src/data/projects.ts`.
2. To add a dedicated internal subpage for a new project, create `src/pages/<slug>.astro` and `src/pages/hu/<slug>.astro`, and set `internalPath: '/<slug>'` on the project item.

## Deploying to GitHub Pages (`dhanzs.dev`)

1. Push this repository to GitHub (default branch `main`).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Configure DNS for `dhanzs.dev` (Apex `A` records pointing to GitHub Pages IPs `185.199.108.153` – `185.199.111.153`, or `ALIAS`/`ANAME`, and enable **Enforce HTTPS** in GitHub Pages settings).
