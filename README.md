# HUJARMI LAB

**Technology & Innovation** — *Explore. Experiment. Engineer.*

HUJARMI LAB is an independent personal technology platform exploring software engineering, artificial intelligence, cloud infrastructure, and digital innovation.

## Live website

Once GitHub Pages is enabled and the deployment workflow succeeds:

**https://hujarmigambar1-cyber.github.io/HujarmiLab/**

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The GitHub Pages base path is applied to production builds.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Brand and product documentation

- [Brand guidelines](docs/brand-guidelines.md)
- [Homepage design](docs/homepage-design.md)
- [Technical specification](docs/technical-specification.md)

## Main disciplines

1. Software Engineering
2. Artificial Intelligence & Automation
3. Cloud Infrastructure
4. Innovation Lab

## Featured work

The homepage presents Kontrakanku, RookArena, KaggleOS, and RR-CloudLab as in-development or experimental work. Project details and statuses should be updated as implementation changes.

## Technology

- Next.js static export
- React and TypeScript
- Responsive CSS design system
- GitHub Actions and GitHub Pages

## Deployment

The `.github/workflows/ci.yml` workflow validates the project, exports the static site, and deploys it to GitHub Pages on pushes to `main`.

In repository settings, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if Pages has not been configured before.

## Current status

The initial frontend and SVG brand assets are committed. GitHub Pages deployment is automated, but the public site is not considered live until the first deployment completes successfully.
