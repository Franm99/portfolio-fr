import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Convención: cada entrada vive en <colección>/<idioma>/<slug>.md
// El id resultante es "es/mi-post" y de ahí sacamos idioma y slug.

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Mismo valor en la versión ES y EN de un post para enlazarlas entre sí.
    translationKey: z.string().optional(),
    // URL del post si también se publica en LinkedIn.
    linkedinUrl: z.url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['work', 'side', 'research']),
    period: z.string().optional(),
    stack: z.array(z.string()).default([]),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    translationKey: z.string().optional(),
    image: image().optional(),
    imageAlt: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), url: z.url() }))
      .default([]),
    related: z.array(reference('projects')).default([]),
  }),
});

export const collections = { blog, projects };
