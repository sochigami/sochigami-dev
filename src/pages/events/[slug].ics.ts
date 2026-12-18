import type { APIRoute, GetStaticPaths } from 'astro';
import { getEvents, type EventEntry } from '../../lib/content';
import { buildIcs } from '../../lib/ics';
import { href } from '../../lib/paths';

export const getStaticPaths = (async () => {
  const { all } = await getEvents();
  return all.map((event) => ({ params: { slug: event.id }, props: { event } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ event: EventEntry }> = ({ props, site }) => {
  const { event } = props;
  const d = event.data;
  const page = new URL(href(`events/${event.id}/`), site).toString();
  const ics = buildIcs({
    uid: `${event.id}@sochigami`,
    title: d.title,
    description: `${d.summary}\n\n${page}`,
    location: d.mode === 'online' ? 'Online' : d.venue,
    url: page,
    start: d.start,
    end: d.end,
  });
  return new Response(ics, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
