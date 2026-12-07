import { defineCollection, defineConfig, s } from "velite";

const research = defineCollection({
  name: "Paper",
  // Files starting with "_" (like the template) are ignored.
  pattern: ["research/*.mdx", "!research/_*.mdx"],
  schema: s
    .object({
      title: s.string(),
      slug: s.slug("research"),
      category: s.enum(["Evaluación", "Eficiencia", "Modelos", "Por definir"]),
      date: s
        .string()
        .regex(/^(\d{4}-(0[1-9]|1[0-2]))?$/, 'Usa "AAAA-MM" (p. ej. "2026-12") o déjalo vacío')
        .optional()
        .transform((d) => d || undefined),
      status: s.enum(["publicado", "proximamente"]),
      summary: s.string(),
      authors: s.array(s.string()).default([]),
      pdf: s.string().url().optional(),
      draft: s.boolean().default(false),
      path: s.path(),
      toc: s.toc(),
      body: s.mdx(),
    })
    .refine((p) => p.status !== "publicado" || p.date, {
      message: 'Un paper "publicado" necesita date',
      path: ["date"],
    }),
});

const products = defineCollection({
  name: "Product",
  pattern: "products/*.mdx",
  schema: s.object({
    title: s.string(),
    summary: s.string(),
    status: s.enum(["publicado", "proximamente"]),
    cta: s.object({ label: s.string(), href: s.string() }).optional(),
    path: s.path(),
  }),
});

export default defineConfig({
  root: "content",
  collections: { research, products },
});
