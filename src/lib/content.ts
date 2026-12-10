/** Helpers shared by the article routes, hubs, sitemap, RSS and llms.txt. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { artFor } from './art';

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

/**
 * A short label for menus, footers and cards: the query the page answers, with brand capitals restored
 * ("how to hide photos on iphone" → "How to hide photos on iPhone").
 */
export function shortTitle(entry: AnyEntry): string {
  const fixes: [RegExp, string][] = [
    [/\biphone\b/gi, 'iPhone'], [/\bipad\b/gi, 'iPad'], [/\bicloud\b/gi, 'iCloud'], [/\bios\b/gi, 'iOS'],
    [/\baes[ -]?256\b/gi, 'AES-256'], [/\bface id\b/gi, 'Face ID'], [/\bid\b/gi, 'ID'], [/\bvs\b/gi, 'vs'],
  ];
  let t = entry.data.query.trim();
  for (const [re, to] of fixes) t = t.replace(re, to);
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** The most recently updated pages of one kind, for menus and footers. */
export async function latest(kind: Kind, n: number): Promise<{ href: string; label: string; art: string }[]> {
  return (await entries(kind)).slice(0, n).map((e) => ({ href: urlOf(kind, e.id), label: shortTitle(e), art: artFor(e.data.art, e.data.cta) }));
}
