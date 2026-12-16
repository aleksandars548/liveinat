import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pageSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  canonical: z.string(),
  robots: z.string().default('index,follow,max-image-preview:large'),
  ogType: z.string().default('website'),
  bodyClass: z.string().default(''),
  mainClass: z.string().default(''),
  articleSlug: z.string().default(''),
  includeUtilities: z.boolean().default(false),
  jsonLd: z.array(z.string()).default([]),
  inlineScripts: z.array(z.string()).default([]),
  rawMainHtml: z.string()
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/articles' }),
    schema: pageSchema
  }),
  cities: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/cities' }),
    schema: pageSchema
  }),
  comparisons: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/comparisons' }),
    schema: pageSchema
  }),
  pages: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/pages' }),
    schema: pageSchema
  })
};
