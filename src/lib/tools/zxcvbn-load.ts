/**
 * zxcvbn-ts with trimmed common and English dictionaries (src/lib/tools/zxcvbn-lists.json, made by
 * scripts/make-zxcvbn-lists.mjs). Imported dynamically by the password checker the first time someone uses it,
 * so the lists (about 310 KB compressed) never load for anyone else.
 */
import { ZxcvbnFactory } from '@zxcvbn-ts/core';
import lists from './zxcvbn-lists.json' with { type: 'json' };

type Options = ConstructorParameters<typeof ZxcvbnFactory>[0];
const options = { translations: lists.translations, graphs: lists.graphs, dictionary: lists.dictionary } as unknown as Options;

export const zxcvbn = new ZxcvbnFactory(options);

/** The same, matching near-miss spellings too ("troubador"). Built on first use; only for whole runs of letters. */
let fuzzyFactory: ZxcvbnFactory | null = null;
export const fuzzy = (s: string) => (fuzzyFactory ??= new ZxcvbnFactory({ ...options, useLevenshteinDistance: true, levenshteinThreshold: 2 } as Options)).check(s);
