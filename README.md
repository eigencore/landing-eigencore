# EigenCore — sitio web

Sitio de EigenCore, laboratorio de IA en México. Next.js (App Router) + TypeScript + Tailwind CSS v4. El contenido vive en archivos MDX dentro del repo y se valida con [Velite](https://velite.js.org).

## Correr en local

Requiere [Bun](https://bun.sh).

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # build de producción (también valida el contenido)
bun run lint
```

Velite compila `/content` automáticamente al correr `dev` o `build`. Si un archivo tiene un error en el frontmatter, el build falla y dice qué campo está mal.

## Agregar un paper

1. Copia la plantilla: `cp content/research/_plantilla.mdx content/research/05-mi-paper.mdx`. Los archivos que empiezan con `_` se ignoran.
2. Llena el frontmatter:
   - `title`, `summary` y `authors`.
   - `slug`: es la URL, `/investigacion/<slug>`, y tiene que ser única.
   - `category`: `Evaluación`, `Eficiencia` o `Por definir`.
   - `date`: `"AAAA-MM"`, o `""` si aún no tiene fecha. Un paper `publicado` necesita fecha.
   - `status`: `publicado` tiene página propia. `proximamente` solo aparece en las listas, sin link y con el badge.
   - `pdf` (opcional): URL del PDF; muestra el botón "Descargar PDF".
3. Escribe el cuerpo. Cada sección empieza con `##` y aparece sola en el índice lateral. Puedes usar tablas de Markdown, `<Note label="…">…</Note>` y `<Caption>…</Caption>` para el pie de una tabla.
4. Pon `draft: false` y corre `bun run dev` para revisarlo.

El orden es: primero los papers con fecha (el más nuevo primero), después los que no tienen fecha, por nombre de archivo. Por eso los archivos llevan prefijo numérico.

## Ocultar o quitar un paper

- **Ocultar:** pon `draft: true` en el frontmatter. Desaparece de todo el sitio, y si tenía página, esa URL da 404.
- **Quitar:** borra el archivo `.mdx`.

## Otros textos

- Productos: `content/products/*.mdx`.
- Hero, Nosotros, links y correo: `content/site.ts`.

Las páginas leen el contenido solo a través de `lib/content.ts`. Para cambiar a un CMS (p. ej. Sanity) se reemplaza ese archivo y `components/mdx/MdxContent.tsx`, sin tocar las páginas.

## Publicar

El sitio está listo para [Vercel](https://vercel.com) y no necesita variables de entorno:

1. Importa el repo en Vercel. Detecta Next.js y Bun solo.
2. Cada push a `main` publica a producción y cada pull request genera una vista previa.

El dominio canónico (`https://www.eigencore.ai`, al que `eigencore.ai` redirige) está en `content/site.ts` y se usa para el sitemap, el canonical y Open Graph.
