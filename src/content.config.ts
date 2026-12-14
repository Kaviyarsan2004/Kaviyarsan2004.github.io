import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const caseStudySchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(['Research & energy', 'Software & data', 'Hardware']),
  year: z.string(),
  order: z.number(),
  tags: z.array(z.string()),
  visual: z.string(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  featured: z.boolean().default(false),
  note: z.string().optional(),
  links: z
    .array(
      z.object({
        label: z.string(),
        url: z.union([z.url(), z.string().regex(/^\/presentations\/[a-z0-9-]+\.(pdf|pptx)$/)]),
      }),
    )
    .default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: caseStudySchema,
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: caseStudySchema,
});

export const collections = { projects, research };
