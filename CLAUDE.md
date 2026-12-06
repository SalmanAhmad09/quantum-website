# Quantum website

The marketing, content and free-tools site for the iOS app **Secret Photo Vault: Quantum** (App Store id 6837414279). It has one goal: App Store installs from Google and AI-search traffic.

## Start here

- **New working session:** read `docs/PROGRESS.md` first: what's done and what's next. Then read the doc for your task:
  - `docs/BRIEF.md`: the mission, the product facts and the non-negotiables. §2 is the only source of claims about the app.
  - `docs/CONTENT-STYLE.md`: how every article is written: one intent per page, front matter, accuracy, the Never list.
  - `docs/STRATEGY.md`: the plan.
  - `docs/DECISIONS.md`: settled choices; don't re-argue them.
  - `docs/OWNER-TASKS.md`: what only the owner can do.
  - `docs/engine/README.md`: the daily content engine.
- **End of an interactive session:** update `docs/PROGRESS.md` ("Next up" and a dated log line), plus `docs/OWNER-TASKS.md` and `docs/DECISIONS.md` if anything changed.

## Hard rules

- **Names.** Visitors never see "QVault", the internal project name. The public names are **Quantum** and **Secret Photo Vault: Quantum**.
- **Claims about the app** come only from BRIEF §2 and `APP`/`FACTS` in `src/config/site.ts`. Never invent ratings, reviews, user counts or awards.
- **iCloud.** Say Quantum "never uploads" anything and that the vault "stays out of iCloud Photos". Never write "nothing goes to iCloud" or "never leaves your device": device backups include the encrypted vault (DECISIONS D6).
- **No third parties.** No third-party scripts, fonts, pixels or cookies. Pages under `/tools/*` keep a CSP that allows connections to this site only.
- **iOS steps** are verified against Apple's documentation for `IOS.current` and logged in `docs/VERIFIED-FACTS.md`.
- **Article MDX** may use only the components exported in `src/components/content/mdx.ts`, with literal props: no imports, exports or `{expressions}`. Write a literal brace as `\{`. `npm run check:content` enforces this.
- **Review.** Never set `reviewedBy` on a page you wrote. Only a person who checked the page adds it.
- **Always light.** The site has one light theme on every device (DECISIONS D21). Don't add `prefers-color-scheme: dark` rules or dark sections.

## Commands

- `npm run dev`: the site at http://localhost:4321
- `npm run check`: type check
- `npm run verify`: content guard, build and SEO lint. CI and Cloudflare run it, and it must pass before any commit.
- `npm run engine:discover`: writes a search-opportunities report to `.engine/`
- `/content-engine`: draft or refresh one page by hand, following the engine's skill

## Map

| Path | What's there |
|---|---|
| `src/config/site.ts` | Every brand, price, link, custom-product-page and iOS-version fact. Change facts here, never in a page. |
| `src/config/analytics.ts` | Analytics provider (off until the owner chooses one) |
| `src/content/{guides,learn,compare}/` | Articles (MDX); schema in `src/content.config.ts` |
| `src/pages/` | Routes. Free tools are in `src/pages/tools/`, with their logic in `src/lib/tools/` and their UI in `src/components/tools/` |
| `src/lib/appstore.ts` | App Store links, campaign tokens, custom product pages, Smart App Banner |
| `src/lib/schema.ts`, `src/components/seo/Seo.astro` | Structured data and head tags |
| `public/_headers` | Security headers and the tools' CSP |
| `worker/index.js` | The only server code: the first-party analytics proxy for `/a/*` (`npm run test:worker`) |
| `scripts/` | Content guard, SEO lint, engine scripts (`scripts/engine/`) |
| `.github/workflows/` | Check, Deploy (to Cloudflare on every push to `main`), content engine, IndexNow, Lighthouse (weekly scores) |

URLs always end in a slash (`/guides/hide-photos-on-iphone/`).
