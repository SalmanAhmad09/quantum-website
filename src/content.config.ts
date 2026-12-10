/**
 * Content collections: every guide, explainer and comparison is an MDX file whose front matter
 * is validated here. The build fails on a missing date, source or FAQ shape, so nothing half-done
 * (or hallucinated without sources) can ship — including from the daily engine.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// YAML turns bare 2026-12-05 into a Date; accept either form and keep a plain YYYY-MM-DD string.
const isoDate = z
  .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'), z.date()])
  .transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10)));

const article = z
  .object({
    /** On-page H1. Plain, specific, matches the search. */
    title: z.string().min(10).max(90),
    /** <title> without the " · Quantum" suffix; ≤ 60 characters including the suffix. */
    seoTitle: z.string().max(51).optional(),
    /** Meta description: the answer in one or two sentences. */
    description: z.string().min(70).max(160),
    /** The main query this page answers (one page per intent; see docs/CONTENT-STYLE.md). */
    query: z.string(),
    published: isoDate,
    updated: isoDate,
    /** iOS version the steps were checked on, e.g. "26.2". Required for guides. */
    checkedOn: z.string().optional(),
    /** Two-sentence answer shown at the top ("Short answer"). */
    answer: z.string().min(40).max(420),
    /** 3–5 bullets in the "Key takeaways" box. */
    takeaways: z.array(z.string()).min(2).max(6).optional(),
    /** Which in-article app card fits this reader (see src/components/content/CtaCard.astro). */
    cta: z.enum(['hide', 'calculator', 'decoy', 'breakins', 'documents', 'encryption', 'switch', 'none']).default('hide'),
    /** Custom product page key for this article's App Store links, once created. */
    cpp: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.url(), publisher: z.string().optional() })).min(1),
    /** Slugs of related articles in any collection, e.g. "guides/hide-apps-on-iphone". */
    related: z.array(z.string()).default([]),
    /** Dated notes of substantive changes (shown on the page). */
    changelog: z.array(z.object({ date: isoDate, note: z.string() })).default([]),
    /** Hero image (a capture name from src/assets/app/iphone) shown beside the title. */
    shot: z.string().optional(),
    shotAlt: z.string().optional(),
    /** Illustration for the page header, hub card and related links (a scene name from src/lib/art.ts).
        Left out, the page gets the scene that matches its `cta`. */
    art: z.string().optional(),
    draft: z.boolean().default(false),
    /** Drafted with AI assistance (shown in the page's "How this page was made" note). */
    assisted: z.boolean().default(true),
    /** The person who reviewed the page before publishing. Leave unset until a human has actually reviewed it. */
    reviewedBy: z.string().optional(),
  })
  .refine((d) => d.updated >= d.published, { message: 'updated must be on or after published', path: ['updated'] });

const guides = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/guides' }), schema: article });
const learn = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/learn' }), schema: article });
const compare = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/compare' }), schema: article });

export const collections = { guides, learn, compare };
