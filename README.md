# Developer Portfolio

[![Deploy](https://github.com/Teixeira1221/developer-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Teixeira1221/developer-portfolio/actions/workflows/deploy.yml)

My personal portfolio: projects, experience and the services I offer as a Python & web automation developer.

**▶ Live site:** https://teixeira1221.github.io/developer-portfolio/

![Portfolio preview](docs/preview.png)

## Tech

- **React 19** + **Vite**
- Plain CSS, with no UI framework, a responsive layout and a mobile menu
- Fade-in on scroll with `IntersectionObserver` that respects `prefers-reduced-motion`
- SEO and Open Graph meta tags for link previews
- **GitHub Actions** lints, builds and deploys to **GitHub Pages** on every push to `main`

## Structure

```
src/
├── data.js    # all content (projects, experience, skills); edit here
├── App.jsx    # layout and components
├── App.css    # styles
└── index.css  # design tokens and base styles
```

To add a project, add an entry to `projects` in `src/data.js`. The page updates by itself.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # production build in dist/
```

## Contact

Gabriel Duarte Teixeira · gabrielduteixeira062008@gmail.com · [GitHub](https://github.com/Teixeira1221)
