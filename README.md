# Kordus Website

Marketing landing page for [kordus.ai](https://kordus.ai), built on [Cruip Open](https://github.com/cruip/open-react-template) (Next.js + Tailwind CSS v4) and deployed as a static export to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deployment

Pushes to `main` automatically run `.github/workflows/deploy.yml`, export the static site to `out/`, and publish to GitHub Pages (`kordus.ai` via `public/CNAME`).
