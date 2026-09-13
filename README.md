# Miguel Díaz — Portfolio

Portfolio personal construido con **Astro 7 + Tailwind CSS 4**, deploy en GitHub Pages (https://mike2530s.github.io).

## Stack

- Astro 7, TypeScript strict
- Tailwind CSS 4 (Vite plugin) + `@lucide/astro`
- Content Collections (`src/content/projects/*.md`)
- `@astrojs/sitemap` para SEO

## Scripts

| Comando                | Acción                              |
| :--------------------- | :---------------------------------- |
| `npm install`          | Instala dependencias (Node >=22.12) |
| `npm run dev`          | Dev server `localhost:4321`         |
| `npm run build`        | Build estático → `dist/`            |
| `npm run preview`      | Preview build local                 |
| `npm run check`        | `astro check` (tipos)               |
| `npm run format`       | Prettier write                      |
| `npm run format:check` | Prettier check                      |

## Estructura

```
public/
  favicon.svg, favicon.ico, robots.txt
src/
  components/  Hero, Navbar, ProjectCard, TechStack, Footer, IconGithub
  content/projects/  *.md (schema validado con zod)
  layouts/Layout.astro  SEO: canonical, OG, Twitter, JSON-LD, theme-color
  pages/index.astro, 404.astro
  styles/global.css
```

## SEO / A11y

- `site: https://mike2530s.github.io` + sitemap
- `robots.txt` + `sitemap-index.xml` auto-generado
- OG/Twitter `summary_large_image`, canonical, JSON-LD Person
- Theme toggle con `aria-expanded`, Escape + ArrowDown keyboard

## Agregar proyecto

Crear `src/content/projects/nuevo.md`:

```md
---
title: "Nombre"
tagline: "Descripción corta"
role: "Rol"
stack: ["Tech1", "Tech2"]
featured: false
order: 1
githubUrl: "https://github.com/..."
liveUrl: "https://..." # opcional
highlights: ["...", "..."]
---

Body markdown opcional
```

Orden se define por `order` (menor = primero).

## Deploy

GitHub Pages sirve `dist/`. Build genera sitemap automático. Verificar `astro.config.mjs` → `site`.

## Licencia

MIT
