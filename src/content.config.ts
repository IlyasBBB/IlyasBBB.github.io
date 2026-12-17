import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    lang: z.enum(['fr', 'en']),
    page: z.string(),
    title: z.string(),
    kind: z.enum(['case', 'page']),
    order: z.number().optional(),
    summary: z.array(z.string()).optional(),
    meta: z.string().optional(),
    code: z.string().url().optional(),
    lead: z.string().optional(),
  }),
});

export const collections = { pages };
