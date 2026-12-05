/**
 * robots.txt. Search engines and AI answer engines are all welcome: being retrieved is what gets a page cited.
 * Note for the owner: Cloudflare can block AI crawlers at the edge regardless of this file. Keep
 * "Block AI bots" and "Managed robots.txt" off in the Cloudflare dashboard (docs/OWNER-TASKS.md).
 */
import type { APIRoute } from 'astro';
import { abs } from '../lib/schema';

const AI_AGENTS = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Applebot',
  'Bingbot', 'DuckAssistBot', 'MistralAI-User', 'meta-externalagent',
];

export const GET: APIRoute = () => {
  const lines = [
    '# Quantum: everyone may read this site, people and machines alike.',
    'User-agent: *',
    'Allow: /',
    '',
    '# Search and answer engines, named so a blanket rule elsewhere can never shut them out.',
    ...AI_AGENTS.flatMap((ua) => [`User-agent: ${ua}`]),
    'Allow: /',
    '',
    `Sitemap: ${abs('/sitemap.xml')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
