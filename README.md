# Developer Portfolio — AI & QA Automation Engineer

A modern warm-neutral bento-grid developer portfolio built with **React**, **Vite**, and **Tailwind CSS v4**, featuring light/dark theme toggle, interactive test-suite simulation, filterable case studies, engineering notes, and a validated contact form.

## Features

- **Warm neutral bento aesthetic** with soft borders, subtle dot-grid backdrops, terracotta & sage accents, and `Instrument Serif` + `Inter` + `JetBrains Mono` typography
- **Light / Dark theme toggle** persisted in `localStorage` and respecting `prefers-color-scheme`
- **Single-file content config** in [`src/data/portfolio.js`](./src/data/portfolio.js) — update your name, bio, links, projects, experience, and articles in one place
- **Interactive Demo Test Suite** inspired by the workspace's `ai-testing-framework` (Playwright, Appium, flaky retry detection, and AI failure analysis)
- **Filterable Projects & Case Study Modal** with architecture pipeline strip, metrics, and copyable code snippets
- **Engineering Notes Reader** modal and **validated Contact Form** with one-click copy email

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Customization

Edit `src/data/portfolio.js` to replace the placeholder identity (`Aarav Rao`, `hello@aaravrao.dev`, social URLs, and secondary showcase projects) with your own details.
