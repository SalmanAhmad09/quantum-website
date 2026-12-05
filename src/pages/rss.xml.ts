/** RSS feed of guides, explainers and comparisons, newest first (by last update). */
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { KINDS, allEntries, urlOf } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const items = (await allEntries())
    .sort((a, b) => b.entry.data.updated.localeCompare(a.entry.data.updated))
    .map(({ kind, entry }) => ({
      title: entry.data.title,
      description: entry.data.description,
      link: urlOf(kind, entry.id),
      pubDate: new Date(`${entry.data.updated}T12:00:00Z`),
      categories: [KINDS[kind].singular],
    }));
  return rss({
    title: `${SITE.name}: iPhone privacy guides and explainers`,
    description: 'Step-by-step iPhone privacy guides, plain-English encryption explainers and fair photo vault comparisons, from the makers of Quantum.',
    site: context.site ?? 'https://quantumphotovault.com',
    items,
    customData: '<language>en-us</language>',
  });
};
