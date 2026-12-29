# Arjun Kumar Chaudhary — Portfolio

Personal portfolio for **Arjun Kumar Chaudhary**, Senior Software Engineer (React.js / Next.js / Java), based in Kathmandu, Nepal.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

This writes a static site to `out/`. GitHub Pages has no Node server, so the app is exported as HTML, CSS, and JavaScript (`output: "export"`). `next start` is not used.

## GitHub Pages

Pushes to `master` deploy through [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

This repository publishes as a project site, so the live URL is [https://arz-zun.github.io/portfolio/](https://arz-zun.github.io/portfolio/). The workflow reads that subpath from GitHub and sets `NEXT_PUBLIC_BASE_PATH` for the build. A local `npm run dev` stays at the site root.

## Content

Profile, experience, projects, skills, and education live in `src/data/cv.ts`. The CV PDF is served from `public/Arjun_Chaudhary_CV.pdf`.
