import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        target: z.enum(['manual', 'next']),
        apiVersion: z.string(),
        contentType: z.enum([
          'orientation',
          'concept',
          'guide',
          'reference',
          'migration',
          'development'
        ]),
        apiEntries: z.array(z.string()).default([]),
        sourceSections: z.array(z.string()).default([]),
        translationStatus: z.enum(['complete', 'fallback', 'partial'])
      })
    })
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() })
};
