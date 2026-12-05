/** Helpers shared by the article routes, hubs, sitemap, RSS and llms.txt. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Kind = 'guides' | 'learn' | 'compare';
export type AnyEntry = CollectionEntry<'guides'> | CollectionEntry<'learn'> | CollectionEntry<'compare'>;

export const KINDS: Record<Kind, { name: string; singular: string; pageType: string; blurb: string }> = {
  guides: { name: 'Guides', singular: 'Guide', pageType: 'guide', blurb: 'Step-by-step help for hiding, locking and protecting what’s on your iPhone.' },
  learn: { name: 'Learn', singular: 'Explainer', pageType: 'learn', blurb: 'Plain-English explainers on encryption, privacy and how your iPhone keeps things safe.' },
  compare: { name: 'Compare', singular: 'Comparison', pageType: 'compare', blurb: 'Fair, sourced comparisons of photo vault apps and built-in iPhone options.' },
};

const live = <T extends AnyEntry>(e: T) => import.meta.env.DEV || !e.data.draft;

export async function entries(kind: Kind): Promise<AnyEntry[]> {
  const list = (await getCollection(kind)) as AnyEntry[];
  return list.filter(live).sort((a, b) => b.data.updated.localeCompare(a.data.updated));
}

export async function allEntries(): Promise<{ kind: Kind; entry: AnyEntry }[]> {
  const out: { kind: Kind; entry: AnyEntry }[] = [];
  for (const kind of Object.keys(KINDS) as Kind[]) for (const entry of await entries(kind)) out.push({ kind, entry });
  return out;
}

export const urlOf = (kind: Kind, id: string) => `/${kind}/${id}/`;

export function readingMinutes(body = ''): number {
  const words = body.replace(/<[^>]+>|\{[^}]*\}|[#>*_`|-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 230));
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
