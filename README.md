# Edward Olstrom | Portfolio

Personal portfolio for Edward Olstrom. The site is a Next.js static export.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000/portfolio/](http://localhost:3000/portfolio/).

## Build

```bash
npm run build
```

The static site is written to `out/` with `basePath` `/portfolio`, which is what GitHub Pages needs.

Netlify builds run on Node 22 (see `.node-version`) without that prefix, because those previews are served from the site root.

## Deploy

Pushes to `main` run `.github/workflows/pages.yml`, which publishes the export to GitHub Pages.

https://olstromej.github.io/portfolio/
