import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts show while developing locally and are hidden on the live site. */
const visible = <T extends { data: { draft?: boolean } }>(e: T) => import.meta.env.DEV || !e.data.draft;

export async function getEvents() {
  const all = (await getCollection('events')).filter(visible);
  // Built at deploy time: an event moves to "past" on the next rebuild after it ends.
  const now = new Date();
  const upcoming = all
    .filter((e) => e.data.end >= now)
    .sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
  const past = all
    .filter((e) => e.data.end < now)
    .sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
  return { all, upcoming, past };
}

export async function getInspirations() {
  return (await getCollection('inspirations'))
    .filter(visible)
    .sort((a, b) => b.data.added.valueOf() - a.data.added.valueOf());
}

export async function getTherapists() {
  return (await getCollection('therapists')).filter(visible).sort((a, b) => a.data.order - b.data.order);
}

export async function getSessions() {
  return (await getCollection('sessions')).sort((a, b) => a.data.order - b.data.order);
}

export async function getMoodboard() {
  return getCollection('moodboard');
}

export type EventEntry = CollectionEntry<'events'>;
