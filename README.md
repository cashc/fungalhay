# fungalhay

Personal site for fungalhay.com, built with Vite, React, TypeScript, and Bootstrap.

## Develop

    npm install
    npm run dev

## Edit content

Change text and links in `src/content/site.ts`.

## Deploy

Pushes to `main` build and deploy to GitHub Pages via `.github/workflows/deploy.yml`.
In the repo settings, set Pages → Build and deployment → Source to "GitHub Actions".
The custom domain is set by `public/CNAME`.
