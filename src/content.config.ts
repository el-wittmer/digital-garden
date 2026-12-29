import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const poetry = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/poetry' }),
  schema: z.object({
    title: z.string(),
    date: z.string().transform((str) => new Date(str)),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { poetry };

