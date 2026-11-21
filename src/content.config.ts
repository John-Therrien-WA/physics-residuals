import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { FAMILIES, KINDS, REGIONS, STANDINGS, TRENDS, RELATIONS, keys } from './lib/taxonomy';

const reference = z.object({
  label: z.string(),
  url: z.string().url().optional(),
  // true only when the claim it supports was checked against this source itself
  verified: z.boolean().default(false),
});

const entries = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/entries' }),
  schema: z.object({
    title: z.string(),
    short_title: z.string().optional(),
    family: z.enum(keys(FAMILIES)),
    kind: z.enum(keys(KINDS)),
    kind_alternatives: z.array(z.object({ kind: z.enum(keys(KINDS)), note: z.string() })).default([]),
    region: z.enum(keys(REGIONS)),
    standing: z.enum(keys(STANDINGS)),
    trend: z.enum(keys(TRENDS)).optional(),
    first_noted: z.number().int().optional(),
    last_reviewed: z.coerce.date(),
    summary: z.string().max(240),
    // The statements that cannot all hold. Every entry states them.
    propositions: z.array(z.string()).min(1),
    headline: z.object({ value: z.string(), basis: z.string(), verified: z.boolean().default(false) }).optional(),
    depends_on: z.array(z.string()).default([]),
    resolution: z.string().optional(),
    figure: z
      .discriminatedUnion('type', [
        z.object({ type: z.literal('whisker'), data: z.string(), caption: z.string(), alt: z.string() }),
        z.object({
          type: z.literal('polygon'),
          caption: z.string(),
          alt: z.string(),
          vertices: z.array(z.object({ label: z.string(), dropped_by: z.string() })).min(3).max(5),
        }),
      ])
      .optional(),
    relations: z
      .array(
        z.object({
          type: z.enum(keys(RELATIONS)),
          target: z.string(),
          note: z.string(),
          provenance: z.enum(['literature', 'editorial']),
          reference: z.string().optional(),
        }),
      )
      .default([]),
    references: z.array(reference).default([]),
  }),
});

const measurements = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './content/measurements' }),
  schema: z.object({
    quantity: z.string(),
    symbol: z.string().optional(),
    unit: z.string(),
    // 'year' draws a history; 'listed' keeps file order
    order: z.enum(['year', 'listed']).default('listed'),
    methods: z.record(z.string(), z.string()),
    reference_band: z.object({ label: z.string(), value: z.number(), err: z.number() }).optional(),
    points: z.array(
      z.object({
        label: z.string(),
        value: z.number(),
        err: z.number().optional(),
        err_plus: z.number().optional(),
        err_minus: z.number().optional(),
        method: z.string(),
        year: z.number().int().optional(),
        note: z.string().optional(),
        source: z.string(),
        url: z.string().url().optional(),
        verified: z.boolean().default(false),
      }),
    ),
  }),
});

export const collections = { entries, measurements };
