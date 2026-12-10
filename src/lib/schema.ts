/**
 * JSON-LD builders. One @graph per page, linked by @id so search engines and AI systems
 * read a single, consistent entity: the Quantum app, made by its developer, published here.
 */
import { APP, SITE } from '../config/site';

const site = (import.meta.env.SITE ?? 'https://quantumlock.app').replace(/\/$/, '');
export const abs = (path: string) => (path.startsWith('http') ? path : `${site}${path.startsWith('/') ? '' : '/'}${path}`);

/** HTML answer → plain text for JSON-LD. */
export const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const ids = {
  org: `${site}/#organization`,
  website: `${site}/#website`,
  app: `${site}/#app`,
  author: `${site}/about/#salman-ahmad`,
};

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ids.org,
    name: SITE.name,
    alternateName: SITE.fullName,
    url: `${site}/`,
    logo: { '@type': 'ImageObject', url: abs('/brand/quantum-icon-512.png'), width: 512, height: 512 },
    email: SITE.email,
    founder: { '@id': ids.author },
    sameAs: SITE.sameAs,
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${site}/`,
    name: SITE.name,
    alternateName: SITE.fullName,
    description: SITE.description,
    inLanguage: 'en',
    publisher: { '@id': ids.org },
  };
}

export function author() {
  return {
    '@type': 'Person',
    '@id': ids.author,
    name: SITE.developer.name,
    url: abs('/about/'),
    jobTitle: 'Independent iOS developer',
    sameAs: [SITE.developer.appStoreUrl],
  };
}

export function mobileApp() {
  const app: Record<string, unknown> = {
    '@type': 'MobileApplication',
    '@id': ids.app,
    name: APP.name,
    alternateName: APP.shortName,
    url: `${site}/`,
    downloadUrl: APP.storeUrl,
    installUrl: APP.storeUrl,
    applicationCategory: 'SecurityApplication',
    applicationSubCategory: 'Photo vault',
    operatingSystem: `iOS ${APP.minOS}.0 or later, iPadOS ${APP.minOS}.0 or later`,
    datePublished: APP.released,
    softwareVersion: APP.version,
    inLanguage: 'en',
    contentRating: APP.ageRating,
    image: abs('/brand/quantum-icon-512.png'),
    screenshot: [abs('/press/screenshots/01-photo-vault.jpg'), abs('/press/screenshots/02-calculator-disguise.jpg')],
    description: SITE.description,
    featureList: [
      'AES-256-GCM encryption with a separate key for every file',
      'Opens as a working calculator, notebook, weather or unit-converter app',
      'Decoy vault opened by a second passcode',
      'Break-in photos of anyone who keeps guessing the passcode',
      'Post-quantum (ML-KEM) sealing of break-in records',
      'Private camera and document scanner',
      'No account, no cloud, no ads, no tracking',
      'Export original files at any time',
    ],
    author: { '@id': ids.author },
    publisher: { '@id': ids.org },
    offers: [
      {
        '@type': 'Offer',
        name: `Quantum, free for the first ${APP.price.freeItems} items in a vault`,
        price: '0',
        priceCurrency: APP.price.currency,
        category: 'free',
        url: APP.storeUrl,
      },
      {
        '@type': 'Offer',
        name: 'Quantum Pro, monthly',
        price: APP.price.monthly.toFixed(2),
        priceCurrency: APP.price.currency,
        category: 'subscription',
        url: APP.storeUrl,
      },
      {
        '@type': 'Offer',
        name: 'Quantum Pro, yearly',
        price: APP.price.yearly.toFixed(2),
        priceCurrency: APP.price.currency,
        category: 'subscription',
        url: APP.storeUrl,
      },
      {
        '@type': 'Offer',
        name: 'Quantum Pro, lifetime',
        price: APP.price.lifetime.toFixed(2),
        priceCurrency: APP.price.currency,
        url: APP.storeUrl,
      },
    ],
  };
  // No aggregateRating: Google forbids marking up ratings collected on another site (the App Store).
  // App Store ratings may be shown as visible text once there are enough of them (SHOW_RATING_FROM).
  return app;
}

export function webPage(opts: { path: string; title: string; description: string; type?: string; image?: string; modified?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': ids.website },
    inLanguage: 'en',
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image) } } : {}),
    ...(opts.modified ? { dateModified: opts.modified } : {}),
  };
}

export function article(opts: {
  path: string;
  title: string;
  description: string;
  published: string;
  modified: string;
  image?: string;
  section?: string;
  type?: 'Article' | 'TechArticle' | 'BlogPosting';
  about?: string[];
}) {
  return {
    '@type': opts.type ?? 'TechArticle',
    '@id': `${abs(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: abs(opts.path),
    mainEntityOfPage: { '@id': `${abs(opts.path)}#webpage` },
    datePublished: opts.published,
    dateModified: opts.modified,
    inLanguage: 'en',
    author: { '@id': ids.author },
    publisher: { '@id': ids.org },
    ...(opts.image ? { image: [abs(opts.image)] } : {}),
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.about?.length ? { about: opts.about.map((name) => ({ '@type': 'Thing', name })) } : {}),
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: abs(item.path) })),
  };
}

export function faq(items: { q: string; a: string }[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: plain(item.a) } })),
  };
}

export function howTo(opts: { path: string; name: string; description?: string; steps: { name: string; text: string }[]; totalTime?: string }) {
  return {
    '@type': 'HowTo',
    '@id': `${abs(opts.path)}#howto`,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.totalTime ? { totalTime: opts.totalTime } : {}),
    step: opts.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
  };
}

export function softwareTool(opts: { path: string; name: string; description: string; requirements?: string }) {
  return {
    '@type': 'WebApplication',
    '@id': `${abs(opts.path)}#tool`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Any (runs in your browser)',
    browserRequirements: opts.requirements ?? 'Requires JavaScript and the Web Crypto API',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': ids.org },
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
