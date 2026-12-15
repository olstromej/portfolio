# Edward Olstrom | Portfolio

Personal portfolio for Edward Olstrom. Production is Netlify, served from the site root.

https://edwardolstrom-portfolio.netlify.app

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/).

## Build

```bash
npm run build
```

Netlify runs that command with Node 22 (`.node-version`) and publishes with the Next.js runtime. There is no `/portfolio` base path.

## GitHub Pages

`.github/workflows/pages.yml` can still publish a static export to GitHub Pages. That workflow sets `GITHUB_PAGES=true`, which is the only build that uses `basePath` `/portfolio`. Netlify does not set that variable.
