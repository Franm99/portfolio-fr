# Portfolio · Francisco Moreno

Astro + TypeScript + Tailwind v4, desplegado en GitHub Pages con GitHub Actions. Dos idiomas (ES/EN) y blog en Markdown.

## Comandos

| Comando           | Qué hace                                         |
| ----------------- | ------------------------------------------------ |
| `npm install`     | Instala dependencias (Node 22+)                  |
| `npm run dev`     | Servidor local en `localhost:4321/portfolio-fr/` |
| `npm run build`   | `astro check` + build estático en `dist/`        |
| `npm run preview` | Sirve `dist/` en local                           |

En `npm run dev` se ven también los borradores (`draft: true`); en el build no se publican.

## Estructura

```
src/
├── content.config.ts        # Esquemas de las colecciones (blog, projects)
├── content/
│   ├── blog/{es,en}/*.md     # Posts. Mismo translationKey = traducciones enlazadas
│   └── projects/{es,en}/*.md # Casos de estudio y proyectos (category: work | side | research)
├── i18n/
│   ├── ui.ts                 # Textos de la interfaz en ES y EN
│   └── utils.ts              # useTranslations, localePath, cambio de idioma
├── layouts/BaseLayout.astro  # <head>, SEO, hreflang, header y footer
├── components/               # Header, Footer, ProjectCard, PostList
├── pages/
│   ├── index.astro           # Redirige a /es/ o /en/ según el navegador
│   ├── 404.astro
│   └── [lang]/
│       ├── index.astro       # Inicio
│       ├── projects/         # Listado + detalle de cada proyecto
│       ├── blog/             # Listado + detalle de cada post
│       ├── about.astro       # Sobre mí / CV
│       └── rss.xml.ts        # RSS por idioma
├── data/cv.ts                # Contenido de "Sobre mí" (sale del CV)
├── site.ts                   # Enlaces sociales
└── styles/global.css         # Tailwind + tema
```

## Escribir un post

1. Crea `src/content/blog/es/<slug>.md` (y opcionalmente `en/<slug>.md`).
2. Frontmatter: `title`, `description`, `pubDate`, `tags`, `translationKey` (igual en ES y EN), `linkedinUrl` (opcional).
3. Usa `draft: true` mientras lo escribes.

## Despliegue

`.github/workflows/deploy.yml` construye y publica en cada push a `main`. Requiere activar en el repo *Settings → Pages → Source: GitHub Actions*.

`site` y `base` salen de las variables `SITE_URL` y `BASE_PATH` (por defecto `https://franm99.github.io` y `/portfolio-fr`), así que cambiar de repo o a dominio propio no exige tocar código.
