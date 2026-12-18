import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * All site content lives in src/content/. Editing a file and pushing to
 * GitHub republishes the site. The schemas below stop a build if a file
 * is missing something the pages need, so mistakes never go live.
 */

const inr = z.number().int().nonnegative(); // whole rupees; 0 means free

// ── Therapy ──────────────────────────────────────────────────────────

/** Session types offered. Each links to one Zoho Bookings service. */
const sessions = defineCollection({
  loader: file('src/content/sessions.json'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    minutes: z.number().int().positive(),
    feeINR: inr,
    feeNote: z.string().optional(), // e.g. sliding scale, concessions
    mode: z.enum(['online', 'in-person', 'online-or-in-person']),
    /** Booking page URL for this service, copied from Zoho Bookings. Empty = not bookable yet. */
    zohoUrl: z.string().default(''),
    order: z.number().int().default(0),
  }),
});

/** People clients may meet. Body text of each file is the short bio. */
const therapists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/therapists' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      pronouns: z.string().optional(),
      role: z.string(),
      approaches: z.array(z.string()).default([]),
      languages: z.array(z.string()).min(1),
      modes: z.array(z.enum(['online', 'in-person'])).min(1),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      /** Head colour used on their card when there is no photo. */
      head: z.enum(['sky', 'sand', 'sun', 'moss']).default('sand'),
      order: z.number().int().default(0),
      draft: z.boolean().default(false),
    }),
});

// ── Events ───────────────────────────────────────────────────────────

/** One Markdown file per event. Body text is the full description. */
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/events' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        summary: z.string().max(200),
        kind: z.enum(['workshop', 'circle', 'talk', 'other']),
        /** ISO date-time with offset, e.g. 2027-01-24T10:30:00+05:30 */
        start: z.coerce.date(),
        end: z.coerce.date(),
        mode: z.enum(['online', 'in-person', 'hybrid']),
        venue: z.string().optional(), // required for in-person/hybrid (checked below)
        priceINR: inr.default(0),
        forWhom: z.string(),
        accessibility: z.string().optional(),
        /** Zoho Bookings group-booking URL. Empty = no registration needed or not open yet. */
        zohoUrl: z.string().default(''),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().default(false),
      })
      .refine((e) => e.end > e.start, { message: 'end must be after start', path: ['end'] })
      .refine((e) => e.mode === 'online' || !!e.venue, {
        message: 'venue is required for in-person and hybrid events',
        path: ['venue'],
      })
      .refine((e) => !e.cover || !!e.coverAlt, { message: 'coverAlt is required with cover', path: ['coverAlt'] }),
});

// ── Inspirations ─────────────────────────────────────────────────────

/** Things we find useful, each with an honest note on what it rests on. */
const inspirations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/inspirations' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['read', 'watch', 'listen', 'try']),
    topics: z.array(z.string()).min(1),
    /** How well the evidence holds up. */
    evidence: z.enum(['well-researched', 'promising', 'personal-view', 'unsure']),
    source: z.object({
      name: z.string(),
      url: z.url().optional(),
      year: z.number().int().optional(),
    }),
    whatItIs: z.string(),
    restsOn: z.string(),
    wedAsk: z.string(),
    added: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

// ── Moodboard ────────────────────────────────────────────────────────

/** Pieces on the moodboard: images, quotes or colour swatches. */
const moodboard = defineCollection({
  loader: file('src/content/moodboard.json'),
  schema: ({ image }) =>
    z
      .object({
        kind: z.enum(['image', 'quote', 'swatch']),
        image: image().optional(),
        alt: z.string().optional(),
        text: z.string().optional(), // quote text, or swatch label
        colour: z.enum(['sky', 'sand', 'sun', 'moss', 'kraft', 'cocoa']).optional(),
        caption: z.string().optional(),
        credit: z.string().optional(),
        link: z.url().optional(),
      })
      .refine((p) => p.kind !== 'image' || (!!p.image && !!p.alt), {
        message: 'image pieces need both image and alt',
      })
      .refine((p) => p.kind !== 'quote' || !!p.text, { message: 'quote pieces need text' })
      .refine((p) => p.kind !== 'swatch' || !!p.colour, { message: 'swatch pieces need colour' }),
});

export const collections = { sessions, therapists, events, inspirations, moodboard };
