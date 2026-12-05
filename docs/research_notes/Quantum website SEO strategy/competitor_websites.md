# Competitor web presence: photo-vault and privacy apps, and how a new site can be clearly better (as of 2026-12-05)

## 1. Which photo-vault apps run websites with content, and what does each site do?

### Takeaway
All 16 named apps and adjacent brands were checked: 13 vault apps plus Ente, Proton and Cryptee. Privault has no website and Proton could not be reached. Fourteen more vault-vendor sites found in the search results were also crawled. None of the big legacy vault apps runs a real content program. Keepsafe's blog has had no new post since February 2019. Private Photo Vault (PPV) has 41 English pages, 6 of them guides. Calculator#'s developer blogs mostly about its desktop software. SPV, Privault, PV, BP Mobile, Hide It Pro, KYMS, Zipo and Best Secret Folder have almost nothing.

The content is coming instead from a 2026 wave of small indie vault apps: Vaultaire, Stash, App-Vault, Obscura, Inner Gallery, VaultCube, ArkWarden, Safety Photo+Video and others. They have hundreds to thousands of sitemap URLs, `llms.txt` files and AI-crawler allow-lists, yet only 0 to 80 App Store ratings each. Ente is the only big content player, and it targets cloud photo storage, not vaults.

### Cited Findings

#### Method and labels
- **Crawl (fetched 2026-12-05):**
  - Fetched each domain's `robots.txt`, the sitemaps it declares (following sitemap indexes), `/llms.txt` and the homepage HTML, using a normal browser user agent.
  - **"EN content pages"** are sitemap URLs with no language prefix. Archive pages (tags, authors, categories) are excluded where noted.
  - **JSON-LD** types are the `@type` values found in the homepage HTML.
  - **"Smart App Banner"** means the page has a `<meta name="apple-itunes-app">` tag.
- **App Store ratings:** US rating counts come from Apple's iTunes Lookup API, read 2026-12-05 — [Lookup (legacy apps)](https://itunes.apple.com/lookup?id=417571834,1165276801,510873505,1449239240,1186436980,867586326,1174964304,488030828,523488488,471303390,6446200267&country=us); [Lookup (new-wave and adjacent apps)](https://itunes.apple.com/lookup?id=6758529311,6759755376,6759598232,6825402449,6777033926,464247997,1536734125,1491039513,1542026904,6759871587,6769763852,1639202616,6759732112&country=us)
- **Traffic:** figures are **Similarweb public-page ESTIMATES for October 2026**. They are not measured data.
  - Semrush's public overview page for getkeepsafe.com returned 404 — [Semrush](https://www.semrush.com/website/getkeepsafe.com/overview/)
  - Ahrefs was not checked (see Gaps).

#### Matrix A: the apps named in the brief (all fetched 2026-12-05)

| App (US ratings) | Website | Sitemap / content | robots.txt rules for AI crawlers | llms.txt | JSON-LD on home | Conversion design (home) | Similarweb Oct 2026 (estimate) |
|---|---|---|---|---|---|---|---|
| Keepsafe (387,397) | [getkeepsafe.com](https://www.getkeepsafe.com/) | 264 URLs ([sitemap](https://www.getkeepsafe.com/sitemap.xml)). The blog has 196 URLs: 90 real English posts plus about 106 tag, author and category archives. 14 locales with 4 pages each. Newest post on the [blog index](https://www.getkeepsafe.com/blog/) is 2019-02-25. | No AI-specific rules; `*` blocks only `/app/*` and the policy pages, so AI crawlers are allowed ([robots](https://www.getkeepsafe.com/robots.txt)) | 404 | WebSite, Organization | One-line photo-privacy headline. Claims "75M people trust Keepsafe" and "military-grade encryption", and quotes one App Store review. Buttons for iPhone, Android and "get it on your phone", which opens a QR-code modal. No Smart App Banner. Links run through AppsFlyer OneLink. No prices. ([home](https://www.getkeepsafe.com/)) | 63.1K visits; organic search 46.44%; US 40.18%; 91 keywords, led by "keepsafe" and "keepsafe neues handy" ([Similarweb](https://www.similarweb.com/website/getkeepsafe.com/)) |
| Private Photo Vault – Pic Safe (1,021,132), plus SV PRO (26,393) | [privatephotovault.com](https://privatephotovault.com/) | 820 URLs = 41 English pages × 20 languages ([sitemap](https://privatephotovault.com/sitemap.xml), last modified up to 2026-10-01). English: 19 feature pages, 6 guides, plus compare, photo-vault-vs-hidden-folder, how-to-choose-a-photo-vault-app, photo-vault-online, a Cloud Vault page, security, tutorials and news. | Allows all ([robots](https://privatephotovault.com/robots.txt)) | Yes, 12.2 KB ([llms](https://privatephotovault.com/llms.txt)) | Organization, WebSite, MobileApplication, WebPage | "Lock your photos & videos" headline. Claims "Trusted by millions", over 1,000,000 five-star reviews, no account needed, offline by default, AES encryption, and "since 2011". The "Get the app ↓" button scrolls to a download section. No Smart App Banner, QR code or prices. ([home](https://privatephotovault.com/)) | 14.8K; direct 40.13%; US 54%; 52 keywords, including "photo vault app forgot password" ([Similarweb](https://www.similarweb.com/website/privatephotovault.com/)) |
| Calculator# Hide Photos Videos (28,993), from NewSoftwares.net | [newsoftwares.net/ns-vault/](https://www.newsoftwares.net/ns-vault/), plus a [blog](https://www.newsoftwares.net/blog/) | Main sitemap: 1,081 URLs, mostly the desktop Folder Lock product, with 2 `ns-vault` URLs ([index](https://www.newsoftwares.net/sitemap_index.xml)). The separate WordPress blog has about 2,792 posts in 6 post sitemaps; 1,901 were last modified in 2026-09 and 254 in 2026-11 ([blog index](https://www.newsoftwares.net/blog/sitemap_index.xml)). In a 1,294-slug sample, 53 mention vault, photo, hide, Keepsafe or calculator. | Allows all except `/cms/` ([robots](https://www.newsoftwares.net/robots.txt)) | 404 | Organization, WebSite, SearchAction, Place | Corporate security-software home page with a newsletter email form. No Smart App Banner. | 56.6K; organic 49.56%; US 22.58%; 630 keywords, mostly desktop and USB topics ([Similarweb](https://www.similarweb.com/website/newsoftwares.net/)) |
| SPV – Secret Photo Vault (70,268), from Maple Labs | [maplelabs.co](https://maplelabs.co/) | No sitemap (404). The home page is a 3.5 KB JavaScript shell with no title or meta description. | The file is only Cloudflare's "content signals" comment block, with no rules ([robots](https://maplelabs.co/robots.txt)) | 404 | none | No crawlable content | not checked |
| Privault (76,560), from Binspir | None. The App Store listing has no seller URL ([lookup](https://itunes.apple.com/lookup?id=1186436980&country=us)). [privault.app](https://privault.app/) is a parked domain page. | none | Parked page blocks all crawlers | — | — | — | — |
| PV – Secret Photo Album (30,338) | [photovault.cn](https://photovault.cn/) | One-page site: no robots.txt, no sitemap, no meta description | none (404) | 404 | none | 5 App Store links | not checked |
| Secret Photo Album – SA (38,921), from BP Mobile | [bpmobile.com/apps/secretalbum](https://bpmobile.com/apps/secretalbum) | Company site with 12 URLs; last modified 2019-05-28 ([sitemap](https://bpmobile.com/sitemap.xml)) | Allowed | 404 | WebPage, BreadcrumbList, WebSite | Product page only | not checked |
| Vaultaire (80; released 2026-03-13), from Wraxle LLC | [vaultaire.app](https://vaultaire.app/) | 7,692 URLs = 280 English + 7,412 across 31 locales ([sitemap](https://vaultaire.app/sitemap.xml), last modified up to 2026-12-04). English: 151 guides, 43 scenarios, 32 compare pages, 12 free tools plus 18 tool articles, 12 feature pages. | Explicit `Allow: /` for 14 named bots plus `*`, including GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, CCBot and Bytespider; disallows `/go/`. Every group sets `Content-Signal: search=yes, ai-input=yes, ai-train=yes` ([robots](https://vaultaire.app/robots.txt)) | Yes, 1.26 MB ([llms](https://vaultaire.app/llms.txt)) | SoftwareApplication, 7 Offers, AggregateRating, FAQPage (11 questions), HowTo, Organization, Person, BreadcrumbList | Two different headlines were served on two fetches the same day. Buttons "Get App", "Download on the App Store" and "Download Vaultaire" all go through `/go/app-store?ct=<placement>`, which 302-redirects to the App Store with campaign tokens (`pt=128498067&ct=web_header_nav`). No Smart App Banner. ([home](https://vaultaire.app/)) | 54.5K (+119% month on month); organic 36.39%; US 21.55%; 634 keywords ([Similarweb](https://www.similarweb.com/website/vaultaire.app/)) |
| LockMyPix (2,576) | [lockmypix.com](https://lockmypix.com/) | WordPress, 38 URLs: 5 blog posts (latest modified 2024-11-17) and 14 docs pages ([sitemap](https://lockmypix.com/sitemap.xml)) | Allows all | `/llms.txt` returns an HTML page with status 200 (a soft 404), not a real file | none | Keyword-stuffed title; Google Play links only on the home page | 3.5K; Germany 51.17%, US 10.08% ([Similarweb](https://www.similarweb.com/website/lockmypix.com/)) |
| Best Secret Folder (12,923), from RV AppStudios | [rvappstudios.com/best-secret-folder.html](https://www.rvappstudios.com/best-secret-folder.html) | One product page inside a 132-URL kids-apps brand site ([sitemap](https://www.rvappstudios.com/sitemap.xml)) | Allowed | 404 | none | — | not checked |
| Hide It Pro (24,854) | [hideitpro.com](https://hideitpro.com/) | Single landing page; no sitemap | Cloudflare content-signals comment block only, no rules ([robots](https://hideitpro.com/robots.txt)) | 404 | none | Headline about hiding photos, videos and apps. Claims "Completely FREE" and "20 million users". | 5.7K; US 82.82% ([Similarweb](https://www.similarweb.com/website/hideitpro.com/)) |
| KYMS (17,321) | [kyms-app.com](https://www.kyms-app.com/) | 2-URL sitemap last modified 2011-10-10 ([sitemap](https://www.kyms-app.com/sitemap.xml)); runs on IIS 8.5 | No robots.txt (404) | 404 | none | Keyword-stuffed title | not checked |
| Calculator Lock (6,725), from Zipo | [zipoapps.com/iosprivacy](https://zipoapps.com/iosprivacy) | Company site (an app-acquisition firm) with 4 URLs | Explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot and Google-Extended ([robots](https://zipoapps.com/robots.txt)) | Yes, 1 KB, about the company ([llms](https://zipoapps.com/llms.txt)) | Organization, Service, FAQPage | Pitches buying apps, not the vault | not checked |
| Converter: Hidden Photo Vault (3,655), sold as SafeSpace | [safespace.is](https://safespace.is/) | 14 URLs, 11 of them blog posts (e.g., spotting fake calculator apps, finding hidden photos) ([sitemap](https://safespace.is/sitemap-index.xml)) | Allows all | 404 | MobileApplication, Offer, AggregateRating (4.9, 2,900 reviews) | Hero leads with the disguise: a working currency converter that hides a vault. Shows 4.9 stars from 2.84K ratings. **Has a Smart App Banner** (`app-id=1536734125`). | not checked |

#### Matrix B: adjacent encrypted-photo players
- **Ente** (Ente Photos, 300 US ratings):
  - **Domain:** ente.io now redirects to [ente.com](https://ente.com/). Ente announced the move on 2026-03-25 — [Ente blog](https://ente.com/blog/ente-dot-com/)
  - **Sitemap:** 462 URLs: 188 help, 167 blog, 25 articles, 18 compare, plus landing pages for google-photos-alternative, apple-photos-alternative, samsung-gallery-backup and photo-backup-for-families — [sitemap index](https://ente.com/sitemap/sitemap-index.xml)
  - **Crawlers:** robots.txt allows all except `/admin/` and `/api/`. `llms.txt` is 1.9 KB — [robots](https://ente.com/robots.txt), [llms](https://ente.com/llms.txt)
  - **Home page:** JSON-LD includes MobileApplication, AggregateRating, AggregateOffer, 4 Offers and FAQPage. Built with Astro and uses PostHog. No Smart App Banner.
  - **Hero:** sells end-to-end encrypted, cross-platform, open-source storage. The nav shows a 30k GitHub-star count — [home](https://ente.com/)
  - **Traffic (estimate):** ente.com 467K visits; direct 67.38%; US 38.94%; 300 keywords, mostly brand terms; 4.92 pages per visit — [Similarweb](https://www.similarweb.com/website/ente.com/). ente.io, now only a redirect, shows 6.5K — [Similarweb](https://www.similarweb.com/website/ente.io/)
- **Proton** (proton.me): could not be fetched. Both direct HTTP and the fetch tool got a connection reset on 2026-12-05, and the archive.org route was unavailable. No robots, llms or sitemap data.
- **Cryptee** ([crypt.ee](https://crypt.ee/)):
  - **Sitemap:** 112 URLs: 73 help articles, 8 use-case pages (abuse survivors, journalists, lawyers, photographers and others), a threat-model page and a transparency page. No robots.txt (404) and no `llms.txt` — [sitemap](https://crypt.ee/sitemap.xml)
  - **Home page:** JSON-LD includes WebApplication, AggregateRating and AggregateOffer.
  - **Not in the app stores:** one help article explains why Cryptee is not in the iOS App Store or the Android Play Store.
  - **Possible wind-down:** a `/farewell` page exists, but it contains only a poem, with no dates or details — [farewell](https://crypt.ee/farewell)

#### Matrix C: the 2026 vendor wave that actually ranks for vault queries (fetched 2026-12-05)

| App (US ratings; released) | Site | Content footprint | AI and LLM signals | Conversion design |
|---|---|---|---|---|
| Stash: Calculator Photo Vault (9; 2026-03-27) | [stashphotovault.com](https://stashphotovault.com/) | 3,178 URLs (298 English): 264 blog posts, 18 alternatives pages, 7 tools | Explicit allow for AI bots; no `llms.txt` | Interactive "Try the calculator" button. App Store links carry per-placement campaign tokens (`pt=128394119&ct=spv-nav`, etc.). Its "best photo vault apps" list (4,186 words, updated 2026-12-03) has 25 App Store links ([page](https://stashphotovault.com/blog/best-photo-vault-apps-iphone)) |
| App-Vault (0; 2026-05-25) | [appvau.lt](https://appvau.lt/) | 381 URLs: 33 guides, 11 tools, 5 "best" pages, 4 compare, 5 audience pages ("for" journalists, lawyers, etc.), 4 alternatives | `Content-Signal` set to yes for search, AI input and AI training; `llms.txt` 25 KB | Prices on the home page: Free (3 files), Yearly $49.99, Lifetime $29.99, Monthly $19.99, Weekly $9.99. App Store link has campaign tokens. |
| Obscura (33; 2026-03-08) | [obscura-vault.com](https://obscura-vault.com/) | 396 URLs, 15 locales: 25 guides, 5 tools | `llms.txt` 23 KB | **Smart App Banner** with `app-argument` and `affiliate-data pt=128559794&ct=smartbanner`. Pro sold for "$39.99 USD once". A checklist calls out vague "military-grade" claims. Open source (SoftwareSourceCode JSON-LD). |
| Inner Gallery (8; 2026-02-25) | [innergallery.app](https://innergallery.app/) | 62 URLs (29 blog) | `llms.txt` 9 KB | **Smart App Banner**. "4.8 on the App Store" stars in the hero. Pricing table: Free $0, Pro, Lifetime $99.99, framed as a subscription costing $360 over 3 years. Newsletter signup. |
| VaultCube (0; 2026-11-03), from Luminativ | [vaultcube.app](https://vaultcube.app/) | 34 URLs: 12 guides, 11 features, 4 compare | `llms.txt` 9.8 KB | **Smart App Banner**. Headline contrasts hiding a photo with protecting it. QR codes in the hero ("Scan with your iPhone camera"). |
| ArkWarden (6; 2026-06-18) | [arkwarden.app](https://arkwarden.app/) | 99 URLs: 8 guides, 7 compare | `llms.txt` 11.6 KB | **Smart App Banner** with `ct=web-home`. Top banner says it is listed in Yubico's "Works with YubiKey" catalog. QR with "Point your camera at the code" plus "Copy link". "View the code on GitHub" button. |
| Safety Photo+Video (897; 2011) | [safetyphoto.app](https://safetyphoto.app/) | 1,803 URLs; 114 English `/learn/` articles; 17 languages | `llms.txt` 3.8 KB | **Smart App Banner** with `app-argument` |
| Encamera (152) | [encamera.app](https://encamera.app/) | 27 URLs (12 blog), including a Keepsafe teardown | `llms.txt` 1.2 KB | Built on Framer; loads GA and the Meta pixel |
| Others ranking in vault SERPs | [absentkey.com](https://absentkey.com/en/) (0 ratings), [calculatorhideapp.com](https://calculatorhideapp.com/), [dblabsapps.com](https://dblabsapps.com/), [altersend.com/vault](https://altersend.com/vault/guides/best-photo-vault-app-iphone), [luminativ.com](https://luminativ.com/) | DB Labs makes a photo-cleaner app, yet its site has 598 URLs, `llms.txt` 123 KB and a vault listicle. AlterSend, a file-transfer app, has 48 `/vault/` pages. | Most allow AI bots and have `llms.txt` | Calculator Hide App is an Android app; **its homepage "App Store" button links to Keepsafe's listing** (`id510873505`) ([home](https://calculatorhideapp.com/)) |

#### Patterns across all crawled sites (facts, 2026-12-05)
- **No vault competitor blocks AI crawlers.**
  - **Explicit allow-lists:** Vaultaire, App-Vault, Zipo, Stash, DB Labs, Luminativ, VaultCube and AbsentKey.
  - **Allowed by default:** Keepsafe, PPV, NewSoftwares, BP Mobile, RV AppStudios, Ente, LockMyPix, SafeSpace, Obscura, Inner Gallery, Safety Photo, ArkWarden, Encamera, Calculator Hide App and AlterSend.
  - **Comment-only robots.txt:** Hide It Pro and Maple Labs.
  - **No robots.txt:** photovault.cn, KYMS and Cryptee.
  - **Blocks everything:** only the parked privault.app.
  - Sources: each site's `/robots.txt`, e.g. [Vaultaire](https://vaultaire.app/robots.txt), [Zipo](https://zipoapps.com/robots.txt).
  - Bitwarden, an adjacent brand, names GPTBot, OAI-SearchBot, ClaudeBot and PerplexityBot with partial disallows — [Bitwarden robots](https://bitwarden.com/robots.txt)
- **`llms.txt` is common among the new wave and rare among legacy apps.**
  - **Present:** PPV, Vaultaire, Ente, Zipo, App-Vault, Obscura, Inner Gallery, VaultCube, Luminativ, ArkWarden, AbsentKey, Safety Photo, Encamera, Calculator Hide App and DB Labs.
  - **Absent:** Keepsafe, NewSoftwares, Maple Labs, PV, BP Mobile, LockMyPix (soft 404), RV AppStudios, Hide It Pro, KYMS, Cryptee, SafeSpace, Stash and AlterSend.
  - Sources: each site's `/llms.txt`, e.g. [PPV](https://privatephotovault.com/llms.txt), [Keepsafe 404](https://www.getkeepsafe.com/llms.txt).
- **Smart App Banner (`apple-itunes-app`) users:** SafeSpace, Obscura, Inner Gallery, Safety Photo, VaultCube, ArkWarden and DB Labs. Among adjacent brands, 1Password (`app-id=1511601750`) and Signal (`app-id=874139669`).
  - **Not used** by Keepsafe, PPV, Vaultaire, Ente, Stash, App-Vault, NewSoftwares, LockMyPix, Hide It Pro or KYMS — homepages as linked above; [Signal](https://signal.org/), [1Password](https://1password.com/)
- **App Store campaign tokens** (`pt`/`ct`, which attribute installs per placement in App Store Connect) are used by Vaultaire (via its `/go/` redirect), Stash, App-Vault, Obscura and ArkWarden. Keepsafe sends links through AppsFlyer OneLink instead — [Vaultaire home](https://vaultaire.app/), [Stash list](https://stashphotovault.com/blog/best-photo-vault-apps-iphone), [Keepsafe blog post](https://www.getkeepsafe.com/blog/protect-nude-photos-on-your-phone/)
- **QR or "send to phone" for desktop visitors (confirmed by on-page text):** Keepsafe's modal, VaultCube, ArkWarden and AbsentKey. Vaultaire and Safety Photo each have QR image elements that were not checked in context — [Keepsafe](https://www.getkeepsafe.com/), [VaultCube](https://vaultcube.app/), [ArkWarden](https://arkwarden.app/), [AbsentKey](https://absentkey.com/en/)
- **Email capture is almost absent.** Only NewSoftwares (newsletter), Inner Gallery (newsletter), BP Mobile and Zipo have an email field — homepages as linked.
- **Prices on the site:**
  - **Shown:** App-Vault, Inner Gallery and Obscura in visible copy; Vaultaire as 7 Offers in JSON-LD.
  - **Not shown:** Keepsafe, PPV and Hide It Pro — homepages as linked.

### Inferences
- **Heavy content does not yet mean installs.** The sites with the most content (Vaultaire 7,692 URLs, Stash 3,178, Safety Photo 1,803) belong to apps with 9 to 897 ratings. The apps with 25K to 1M ratings have almost no content. In this category, App Store search and brand age drive installs, not web content. That leaves room for a site that converts better, not just one that publishes more.
- **The Similarweb estimates are small for everyone except Ente:** Keepsafe 63K, Vaultaire 55K, PPV 15K. Ente's traffic is mostly direct and brand-driven. Non-brand "photo vault" web demand is still split among many small sites, so no incumbent owns it.
- **Smart App Banner plus per-placement campaign tokens plus a desktop QR code** is cheap and not universal. Not one of the four largest content players (Keepsafe, PPV, Vaultaire, Ente) uses a Smart App Banner.

### Gaps
- Proton's site could not be reached from this environment (connection reset), so its robots, `llms.txt`, sitemap and conversion design are unverified.
- Ahrefs and Semrush public pages were not available: Semrush returned 404, and Ahrefs pages could not be found because the shared web-search budget ran out. So there are no backlink or keyword-difficulty numbers.
- Similarweb had no data for stashphotovault.com. Smaller sites were not checked.
- Some Similarweb change figures are shown without a sign. Direction was taken from the page text.
- Homepage HTML was read as served. Sites that render content in JavaScript (e.g., maplelabs.co) may show more in a real browser.
- Fetches with a non-browser user agent may differ.

## 2. Content-led competitors in depth: Vaultaire's guides, Ente's blog and comparison pages, and PPV's rebuild

### Takeaway
Vaultaire runs the most aggressive content program in the category. It has about 150 English guides, with sitemap dates running from March to December 2026 (roughly 19 a month on average), and refreshes them constantly. It also has 16 "vs" pages with 16 matching "review" pages, 43 scenario pages, 12 free image tools, and machine-scale translation into 31 locales. All of it carries Article, FAQ and HowTo schema and named authorship.

Its weaknesses:
- Template artifacts show on live pages.
- A claimed "encryption test" publishes no results.
- Many tools have nothing to do with vaults and pull mostly non-US traffic.
- The vendor's stake is disclosed weakly.

Ente's content is excellent for trust: audits, open metrics and post-quantum notes. But its comparison pages target cloud-storage switchers (Google Photos, iCloud), not vault-app shoppers.

Several 2026 vendors have cloned Vaultaire's tool and competitor lists almost one for one, which shows the template is already commoditized.

### Cited Findings

#### Vaultaire (vaultaire.app; Wraxle LLC; app has 80 ratings)
- **Inventory**, all URLs fetched 2026-12-05 from the [sitemap](https://vaultaire.app/sitemap.xml):
  - 151 guides plus an index, last modified 2026-03-27 to 2026-12-04.
  - 16 "vaultaire-vs-X" pages, each with a "/review/" companion page. The 16 rivals are Apple's Hidden album, Calculator#, Encamera, HiddenVault, Hide it Pro, Inner Gallery, Keepsafe, Obscura, PPV, Privault, PV, Safe Lock, Secret Photo Album, Secret Photo Vault, SPV and Vaulty.
  - 43 "scenarios", **all last modified the same day, 2026-04-29.** Topics include abortion records, sextortion evidence, custody screenshots, immigration documents, "partner knows my passcode" and "kid found private photos".
  - 12 free tools: face blur, HDR converter, image brightener, compressor, crop, resizer, passport photo, photo metadata, PNG→WebP, QR code generator, WebP→JPG and WebP→PNG. There are 18 supporting tool articles.
  - 12 feature pages and a manifesto.
  - The same set is repeated across 31 locales (about 232 to 277 URLs each), 7,412 localized URLs in total.
- **Guide topics are iPhone-specific long-tail questions.** Examples:
  - Whether hidden photos transfer to a new iPhone, are saved to iCloud, or can be seen by Apple.
  - Hidden album Face ID bypass, "did someone open my hidden album", and changing the hidden album password.
  - Forgotten photo vault passwords, transferring a vault to a new iPhone, and exporting photos from a vault app.
  - Spotting a fake calculator app, calculator vault apps in general, and switching from Keepsafe.
  - Samsung Secure Folder vs iPhone, Signal disappearing messages, and stolen-device protection.
  - Off-topic tool tie-ins such as "free business card QR code" and "HDR to SDR".
  - Source: [sitemap](https://vaultaire.app/sitemap.xml)
- **Cadence:** guide last-modified dates cluster heavily in 2026-11 (dozens of dates from 11-02 to 11-30) and continue to 2026-12-04, so pages are refreshed continually — [sitemap](https://vaultaire.app/sitemap.xml)
- **Page anatomy** (parsed 2026-12-05):
  - **"7 Best Photo Vault Apps for iPhone in 2026":** 4,537 words, 16 H2 sections, 3 tables. Schema: Article, ItemList, FAQPage (9 questions), BreadcrumbList. Author "Rasty Turek". Published 2026-04-02, modified 2026-12-01. Includes a section on "the encryption test" — [page](https://vaultaire.app/guides/best-photo-vault-apps-iphone/)
    - A separate check found that it describes a container inspection on iOS 17 but publishes no results, and calls it "not an audit" (subagent SERP review, fetched 2026-12-05) — [page](https://vaultaire.app/guides/best-photo-vault-apps-iphone/)
  - **"Are Photo Vault Apps Safe?":** 1,058 words; Sources section; HowTo plus FAQ schema — [page](https://vaultaire.app/guides/are-photo-vault-apps-safe/)
  - **"Reset a Forgotten Photo Vault Password: App by App":** 2,127 words; Speakable, HowTo and FAQ schema; modified 2026-09-07 — [page](https://vaultaire.app/guides/forgot-photo-vault-password/)
  - **"Switch From Keepsafe":** 1,337 words; published 2026-10-04 — [page](https://vaultaire.app/guides/switch-from-keepsafe-photo-vault/)
  - **"Vaultaire vs Keepsafe":** 1,594 words, with a References section and SoftwareApplication schema for both apps (AggregateRating, 7 Offers) — [page](https://vaultaire.app/compare/vaultaire-vs-keepsafe/)
  - **Keepsafe review page:** 1,289 words; no FAQ — [page](https://vaultaire.app/compare/vaultaire-vs-keepsafe/review/)
  - **Photo-metadata tool:** 1,568 words; WebApplication plus FAQ (13 questions) — [page](https://vaultaire.app/tools/photo-metadata/)
  - **All guide, compare, tool and scenario pages checked:** 70 to 86 internal links each but only 2 to 6 external links. App Store links go only through `/go/`, which is disallowed in robots.txt. The parser found no visible "updated" date; dates appear only in JSON-LD.
- **A template artifact is live:** the scenario page "If your partner knows your iPhone passcode" (941 words) shows an H2 titled "UGC video hook", alongside "Practical answer", "How Vaultaire helps" and "Try Vaultaire" — [page](https://vaultaire.app/scenarios/partner-knows-iphone-passcode/)
- **Disclosure:** a separate review found Vaultaire's "best" list discloses vendor ownership only in metadata, not in the text — subagent SERP review, [page](https://vaultaire.app/guides/best-photo-vault-apps-iphone/)
- **Where it ranks:** Vaultaire pages showed up for 3 of 9 core queries ("best photo vault app iphone" #5, "best secret photo app" #5, "most secure photo vault app" #8) in the search tool's US index on 2026-12-05. That index is a proxy, not Google — [best list](https://vaultaire.app/guides/best-photo-vault-apps-iphone/), [secret photo app guide](https://vaultaire.app/guides/secret-photo-app-iphone/)
- **Traffic (estimate, Oct 2026):** 54.5K visits, +119% month on month; 21.55% from the US; 634 keywords. The listed top keywords are brand terms plus a Japanese query about shared-album viewing passwords — [Similarweb](https://www.similarweb.com/website/vaultaire.app/)

#### Ente (ente.com)
- **Compare section:** 17 pages plus an index.
  - Seven "best X alternatives in 2026" pages: Amazon Photos, Apple Photos, Dropbox, Google Photos, Immich, OneDrive, Proton Drive.
  - Ten "ente vs X" pages: Amazon Photos, Apple Photos, Dropbox, Google Photos, Immich, OneDrive, pCloud, PhotoPrism, Proton Drive Photos, plus Ente Auth vs others.
  - **None compares vault apps** (Keepsafe, PPV, etc.) — [sitemap index](https://ente.com/sitemap/sitemap-index.xml)
- **Compare page anatomy:**
  - "Ente Photos vs Google Photos": 2,824 words, 1 table, 17 external links; Article schema with author "ente"; modified 2026-10-07; no FAQ schema — [page](https://ente.com/compare/ente-vs-google-photos/)
  - "Best Google Photos Alternatives in 2026(Compared)": 1,436 words, 30 external links, visible date 2026-09-29. The title is missing a space before "(Compared)" and the meta description runs 219 characters — [page](https://ente.com/compare/best-google-photos-alternatives-in-2026/)
- **"Articles" section:** 24 short explainers (e.g., "Can Google or Apple see your photos?", 724 words, 2026-11-05, 16 external links). Others cover iOS 27 shared albums, public iCloud links and AI photo editing, plus Google Photos AI training and the cheapest photo backup — [article](https://ente.com/articles/cloud-photo-encryption/), [sitemap](https://ente.com/sitemap/sitemap-index.xml)
- **Blog cadence:** about 3 to 5 posts a month in 2026. The index shows posts dated 2026-11-30, 11-21, 10-28 (×2), 10-13, 10-08, 10-07, 09-16, 09-10, 09-09 (×3), 09-08 (×2), 08-24, 08-19 and 08-18, among others — [blog](https://ente.com/blog/)
- **Blog topics** are product launches, culture and trust. Trust posts include:
  - "Trail of Bits reviews Ente's security" (2026-11-30)
  - a review of its Rust crypto layer (2026-04-03)
  - "Ente's business metrics are open now" (2026-07-01)
  - "First steps to post-quantum" (2026-08-18), saying Ente's cast flow now uses a hybrid X25519 + ML-KEM key exchange
  - Locker, its documents app, adding a paper-document scanner (2026-09-16)
  - Source: [blog index](https://ente.com/blog/)
- **Help center:** 188 pages — [sitemap index](https://ente.com/sitemap/sitemap-index.xml)

#### PPV's rebuilt site (privatephotovault.com)
- **Six guides:** backing up private photos, hiding photos on iPhone, moving private photos to a new phone, an offline photo vault, using a separate vault passcode, and zero-knowledge backup. There are also 19 feature pages (decoy password, break-in report, private camera, Wi-Fi transfer and others) — [sitemap](https://privatephotovault.com/sitemap.xml)
- **Guide anatomy:** the new-phone guide is short at 676 words. It shows a visible "updated September 22, 2026" date, a table of contents and a "Sources & further reading" section. Its only CTA is "Get the app ↓", and it has no FAQ schema — [page](https://privatephotovault.com/guides/move-private-photos-to-new-phone/)
- **Compare page:** 1,520 words with one table covering Keepsafe, Calculator# and Apple — [page](https://privatephotovault.com/compare/)
- **"Photo Vault vs Hidden Folder":** 598 words — [page](https://privatephotovault.com/photo-vault-vs-hidden-folder/)

#### Keepsafe and NewSoftwares
- **Keepsafe:**
  - The blog has 90 English posts. The newest is dated 2019-02-25 — [blog index](https://www.getkeepsafe.com/blog/)
  - Topics are 2017–2019 privacy tips, VPN and burner-number posts, and press releases.
  - A typical post, "Protect Nude Photos On Your Phone", runs 733 words; it was published 2017-08-30 and modified 2018-11-19 — [post](https://www.getkeepsafe.com/blog/protect-nude-photos-on-your-phone/)
- **NewSoftwares:**
  - The blog has about 2,792 posts, mass-refreshed in September 2026 — [blog sitemap](https://www.newsoftwares.net/blog/sitemap_index.xml)
  - It includes vault-intent posts such as "calculator vault apps risks alternatives", "recover photos from hidden calculator vault apps" and "how to get into photo vault on iPhone" — [blog sitemap](https://www.newsoftwares.net/blog/sitemap_index.xml)
  - Its "Keepsafe Alternatives" post (updated 2026-09-25) was #1 for "keepsafe alternative" in the SERP check — [post](https://www.newsoftwares.net/blog/keepsafe-alternatives-what-to-pick-if-youre-switching/)

#### Template replication
- **Stash** has an alternatives page for the same rivals Vaultaire's "vs" pages cover (apple-hidden-album, calculator-hide-photos, encamera, hiddenvault, hide-it-pro, inner-gallery, keepsafe, obscura, private-photo-vault, privault, pv-secret-photo-album, safe-lock, secret-photo-album, secret-photo-vault, spv, vaulty), with Vaultaire swapped in as a rival. Its tools are face blur, HEIC→JPG, brightener, compressor, resizer, photo metadata and QR generator — [Stash sitemap](https://stashphotovault.com/robots.txt) (sitemap declared in robots)
- **App-Vault's tools** are face-blur, hdr-image-converter, image-brightener, image-compressor, image-resizer, photo-metadata, png-to-webp, qr-code-generator, webp-to-jpg, webp-to-png and an "iphone-photo-privacy-check" — [App-Vault sitemap](https://appvau.lt/robots.txt)
- **Obscura's tools** are add-watermark, blur-faces, jpg-to-pdf, photo-collage and remove-photo-metadata — [Obscura](https://obscura-vault.com/)

### Inferences
- **What is weak about Vaultaire:**
  1. **It cannot be checked.** There is an "encryption test" section with no published results, and it has few external links (2–6).
  2. **It reads as templated.** A "UGC video hook" heading is live, and 43 scenarios were published on one day.
  3. **Its traffic is off-intent.** Generic image tools (QR, WebP, passport photo) attract users who are not looking for a vault. Only about 22% of its traffic is from the US (estimate).
  4. **It is mostly machine-scale translation.** 7,412 of its 7,692 URLs are localized copies.
  5. **Its vendor stake is not disclosed in the text.** On YMYL-adjacent topics such as abuse evidence and immigration documents, this is a trust and quality-rater risk.
  6. **Its own app barely registers.** 80 ratings eight months after launch suggests the content converts poorly to installs, though attribution is unknown.
- **What is weak about Ente for vault queries:** its comparison set covers cloud backup, not "hide photos" or vault apps, and its pages lack FAQ schema. Ente already uses ML-KEM, so "post-quantum" alone will not set Quantum apart against privacy-savvy readers. It must be stated precisely.
- **PPV and Keepsafe own big brands but thin content.** PPV's guides are short and have no FAQ schema. Keepsafe's blog has been stale for nearly 7 years, leaving most non-brand questions about these two apps open to third parties.
- **Free-tool duplication is a crowded tactic.** At least four vendors ship the same image-tool set, so a new tool needs a vault-specific angle, such as checking whether a photo really left the camera roll or testing what a vault app stores. A generic converter would not stand out.

### Gaps
- No rank-tracking data shows which Vaultaire or Ente pages get Google clicks. Search Console data is private, and Ahrefs and Semrush could not be reached.
- Word counts are approximate, taken from the parsed `<article>`/`<main>` text.
- Guide-level traffic is unknown.

## 3. Third-party listicles, review sites and AI-assistant citations (outreach targets)

### Takeaway
On 2026-12-05 the head query "best photo vault app iphone" was almost entirely vendor territory: 9 of the top 10 results were vault-vendor listicles, in the search tool's US index, which stands in for Google. Independent pages that rank are thin or stale: Apple Gazette and FontsArena (December 2024), TechPP (December 2023), Moonlock (November 2026, no testing). Major outlets such as Tom's Guide, CNET, PCMag and TechRadar did not appear. AlternativeTo is the most widespread third-party domain.

Published AI-citation studies show:
- ChatGPT relies heavily on fresh "best X" lists, including self-promotional ones.
- Google AI Overviews cite YouTube more than any other domain.
- Perplexity leans on Reddit.

### Cited Findings
Delegated SERP check, run 2026-12-05. "Rank" is the search tool's US index, a proxy for Google, not Google itself. Reddit, CNET, Lifewire, PCMag and ZDNet were blocked by the tool. Dates marked * were confirmed by fetching the page.

- **"best photo vault app iphone"** (all vendor pages except #10):
  1. Stash list, updated 2026-12-03* — [Stash](https://stashphotovault.com/blog/best-photo-vault-apps-iphone)
  2. AlterVault — [AlterVault](https://altersend.com/vault/guides/best-photo-vault-app-iphone)
  3. App-Vault — [App-Vault](https://appvau.lt/best/secure-photo-app-iphone/)
  4. App-Vault — [App-Vault](https://appvau.lt/guides/best-photo-vault-iphone-2026/)
  5. Vaultaire, modified 2026-12-01* — [Vaultaire](https://vaultaire.app/guides/best-photo-vault-apps-iphone/)
  6. App-Vault (not opened)
  7. DB Labs — [DB Labs](https://dblabsapps.com/blog/secure-photo-vault-apps-iphone/)
  8. Obscura — [Obscura](https://obscura-vault.com/guides/best-photo-vault-apps-iphone)
  9. Inner Gallery — [Inner Gallery](https://innergallery.app/blog/best-photo-vault-apps-iphone/)
  10. Digital Edge, the only independent page, 2026-11-18*; picks PPV, Vaultaire, Encamera, Safety Photo+Video and Inner Gallery — [Digital Edge](https://digitaledge.org/5-best-private-photo-vault-apps-for-iphone-in-2026/)
- **"best secret photo app":**
  - #1 Shotkit (title says 2025; page returned 403) — [Shotkit](https://shotkit.com/apps-to-hide-photos/)
  - #2 PPV's App Store page — [App Store](https://apps.apple.com/us/app/private-photo-vault-pic-safe/id417571834)
  - #3 TechPP, 2023-12-13 — [TechPP](https://techpp.com/2023/12/13/apps-to-hide-photos-and-videos-on-iphone-android/)
  - #4 Apple Gazette, 2024-12-16*, never updated. Picks PPV, Locker, Keepsafe, SPV and Gallery Lock. No testing. Its top-pick link carries an undisclosed tracking parameter — [Apple Gazette](https://www.applegazette.com/resources/7-best-photo-vault-apps-to-secure-your-private-photos-and-videos/)
  - #5 Vaultaire — [Vaultaire](https://vaultaire.app/guides/secret-photo-app-iphone/)
  - Also: Safety Photo — [learn page](https://safetyphoto.app/learn/best-secret-photo-vault-apps); AlternativeTo — [AlternativeTo](https://alternativeto.net/software/secret-photo-album/)
- **"keepsafe alternative":**
  - #1 NewSoftwares, updated 2026-09-25* — [NewSoftwares](https://www.newsoftwares.net/blog/keepsafe-alternatives-what-to-pick-if-youre-switching/)
  - Then AlternativeTo — [AlternativeTo](https://alternativeto.net/software/keepsafe/)
  - Then CB Insights and SaaSHub — [SaaSHub](https://www.saashub.com/keepsafe-alternatives)
  - Then TechViral (Android)
  - #6 Inner Gallery, updated 2026-11-28* — [Inner Gallery](https://innergallery.app/blog/keepsafe-alternatives/)
- **"private photo vault alternative":**
  - #1 WidsMob review
  - #2 Luminativ (the VaultCube vendor), updated 2026-12-01* — [Luminativ](https://luminativ.com/blog/private-photo-vault-alternatives)
  - #3 Apple Gazette
  - #4 FontsArena, 2024-12-16*. Same publisher, author and date as Apple Gazette, with a tracking link to PPV — [FontsArena](https://fontsarena.com/blog/best-photo-vault-apps/)
  - Also: The Geek Insights, 2026-11-21* — [The Geek Insights](https://thegeekinsights.com/best-photo-privacy-storage-apps/); Digital Edge; AlternativeTo — [AlternativeTo](https://alternativeto.net/software/private-photo-vault/)
- **"most secure photo vault app":**
  - #1 Moonlock by MacPaw, 2026-11-18*. Covers 12 apps without testing them, and tells readers "military-grade" is a marketing term — [Moonlock](https://moonlock.com/photo-hider-apps)
  - Then Apple Gazette, DB Labs, FontsArena, AlterVault and AbsentKey. AbsentKey's title already says "2027" — [AbsentKey](https://absentkey.com/en/blog/photo-vault-apps/)
- **"best calculator vault app iphone":** no independent US editorial page in the top 9. Results were App Store listings, NewSoftwares' product page, and calculatorhideapp.com's self-ranking lists — [NewSoftwares](https://www.newsoftwares.net/ns-vault/), [Calculator Hide App](https://calculatorhideapp.com/blog/best-calculator-vault-apps-2026/)
- **"is keepsafe safe":**
  - The only hands-on analysis is a vendor teardown by Encamera. Its byline is dated 2025-10-07 but its metadata says 2026-11-30, and the research itself is from May 2023.
  - It reports that Keepsafe requires a name and email, ships the Amplitude analytics SDK, and includes an NSFW machine-learning model — [Encamera](https://encamera.app/blog/is-keepsafe-safe-a-security-analysis)
  - DeleteMe's page (updated 2026-09-14) reaches no firm verdict — [DeleteMe](https://joindeleteme.com/is-site-safe/is-keepsafe-safe/)
- **App Store listings ranked in web results for 4 of 9 queries** (the secret, hidden, calculator and "reddit" variants) — same delegated SERP check.
- **YouTube results** include "The 5 Best Apps to Hide Your Private Photos (2025)" and "Private Photo Vault - Pic Safe Review (2025)" — [video 1](https://www.youtube.com/watch?v=YwPa47CpaEs), [video 2](https://www.youtube.com/watch?v=O3o-cHdvr6Y)

**Outreach targets** (independent or user-generated sites only; contact details are as shown on each page and were not all verified)

| Target | Publisher / date | Why | Angle |
|---|---|---|---|
| [AlternativeTo: Keepsafe](https://alternativeto.net/software/keepsafe/), [PPV](https://alternativeto.net/software/private-photo-vault/), [Secret Photo Album](https://alternativeto.net/software/secret-photo-album/) and others | User-generated, live | Appears for 6 of 9 core queries, more than any other domain; holds 5 of 10 slots for the "reddit" query | Self-serve listing as an alternative to each app; ranking is vote-driven |
| [Apple Gazette](https://www.applegazette.com/resources/7-best-photo-vault-apps-to-secure-your-private-photos-and-videos/), [FontsArena](https://fontsarena.com/blog/best-photo-vault-apps/) | Adzo Media, 2024-12-16 | 5 query appearances; stale; legacy apps only | Pitch a 2026–27 refresh; likely paid placement (inference from the tracking links) |
| [Moonlock](https://moonlock.com/photo-hider-apps) | MacPaw, 2026-11-18 | #1 for "most secure photo vault app" | A security brand that warns about vague claims: pitch a verifiable crypto spec plus a review build |
| [Digital Edge](https://digitaledge.org/5-best-private-photo-vault-apps-for-iphone-in-2026/) | 2026-11-18 | 2 core queries; already lists small 2026 vaults | Ask for inclusion |
| [The Geek Insights](https://thegeekinsights.com/best-photo-privacy-storage-apps/) | 2026-11-21 | 2 core queries | Pitch as the on-device, no-account vault |
| [TechPP](https://techpp.com/2023/12/13/apps-to-hide-photos-and-videos-on-iphone-android/), [Shotkit](https://shotkit.com/apps-to-hide-photos/), [TechDator](https://techdator.com/best-apps-to-hide-photos-on-iphone/) | 2023 / 2025 / 2026-04-15 | Stale lists that still rank | Pitch a refresh |
| [DeleteMe "Is Keepsafe Safe?"](https://joindeleteme.com/is-site-safe/is-keepsafe-safe/) | 2026-09-14 | #2 for "is keepsafe safe" | Expert quote, or an alternatives addition (low odds) |
| YouTube creators | 2022–2025 videos | YouTube is the most-cited domain in AI Overviews (below) | Review builds |
| Tom's Guide, PCMag, CNET, TechRadar, MakeUseOf, iGeeksBlog, Setapp, Cybernews | — | Absent from every query checked | A data story on which vaults actually encrypt |

**AI-citation evidence** (verified by the delegated agent; no photo-vault-specific AI answers were found in public)

- **Profound** (2025-06-05, updated 2025-08; 680M citations, Aug 2024–Jun 2025):
  - **Share of all citations:**
    - ChatGPT: Wikipedia 7.8%, Reddit 1.8%
    - AI Overviews: Reddit 2.2%, YouTube 1.9%, Quora 1.5%
    - Perplexity: Reddit 6.6%, YouTube 2.0%
  - **Share within each platform's top-10 domains:** ChatGPT Wikipedia 47.9%; AI Overviews Reddit 21.0%; Perplexity Reddit 46.7%
  - Source: [Profound](https://www.tryprofound.com/blog/ai-platform-citation-patterns)
- **Semrush** (2025-11-10; 230K+ prompts, Jul–Oct 2025): Reddit's share of ChatGPT responses fell from about 60% to about 10% by mid-September 2025. Perplexity's top domain is Reddit — [Semrush](https://www.semrush.com/blog/most-cited-domains-ai/)
- **Ahrefs, "best" lists study** (2025-12-04; 750 ChatGPT prompts):
  - "Best X" blog lists were 43.8% of cited page types.
  - 79.1% of the dated lists were last updated in 2025.
  - Self-promotional lists showed no apparent citation penalty.
  - Brands placed higher on a list were more likely to be recommended.
  - 35% of cited lists were on low-authority domains.
  - Source: [Ahrefs](https://ahrefs.com/blog/best-lists-research/)
- **Ahrefs, AI Overviews study** (2026-03-02; 863K results pages):
  - 37.9% of cited URLs rank in the top 10, down from about 76% in July 2025; 31.0% rank beyond the top 100.
  - YouTube is the most-cited domain, at 5.6% of cited URLs.
  - Source: [Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10/)

### Inferences
- The head term is winnable for a vendor page, since vendors already hold 9 of 10 slots, but it is crowded with near-identical lists. Being placed on fresh independent lists, and appearing on YouTube and Reddit, likely matters more for AI answers than one more vendor list.
- "Is Keepsafe safe?", "best calculator vault app iphone" and "keepsafe alternative" have no strong independent answer. A sourced, dated, hands-on page could win both search and AI citations.
- Because App Store pages rank on the web, the App Store listing copy also works as web SEO.

### Gaps
- Actual Google positions and AI Overview panels were not observed. The search tool is a proxy.
- Reddit, CNET, PCMag, Lifewire and ZDNet were unsearchable. Shotkit and TechPP returned 403.
- Perplexity, ChatGPT and Copilot could not be run directly. There are no verified Copilot figures.
- The shared web-search budget ran out before more query variants ("keepsafe review", "photo locker app") could be run.

## 4. Security research showing many vault apps hide rather than encrypt

### Takeaway
The strongest citable sources:
- **"Casing the Vault" (ACM WPES 2022):** tested 20 popular Android vault apps. Files were pulled from 15 of them without rooting the phone, and only 5 attempted any encryption.
- **"Breaking into the vault" (Computers & Security 2017):** 18 Android apps.
- **An iOS forensic study (JDFSL 2022):** all 5 popular iOS vaults leaked evidence, and PPV's PIN was recovered in plain text.
- **DoD DC3 advisory (2021).**

Most "easy recovery" results are Android-based and tied to old app versions. Content should present them as category evidence, not as current flaws in named apps.

### Cited Findings
Delegated research. VERIFIED = the full text or abstract was read; UNVERIFIED = snippet or secondary source only.

- **The "20 vault apps" study (VERIFIED):** Ruffin, Lopez-Toledo, Levchenko and Wang (University of Illinois), "Casing the Vault: Security Analysis of Vault Applications", ACM WPES '22 workshop, 2022-11-07, DOI 10.1145/3559613.3563204.
  - **Scope:** 20 Android apps from Google Play, including Keepsafe, NQ Vault, Hide it Pro and Calculator Vault Hider. Ten were the most-downloaded vault apps, each with 10M+ installs.
  - **Retrieving files:** files were retrieved from **15 of 20 without rooting**. **Only 5 of 20 attempted any encryption.** 10 of 20 allowed full backup over a USB debugging connection (`allowBackup`).
  - **Credentials:** 7 exposed the PIN and recovery email in plain text.
  - **How files were "hidden":** 9 of 20 used hidden folders; others changed file extensions or edited file headers.
  - **Disguises:** 10 of 20 offered a decoy disguise such as a calculator. Only 7 of those worked, only 5 turned it on automatically, and in 17 of 20 the disguise did not carry through to the system app list.
  - **Caveat:** the paper's introduction and results sections disagree about recovery after rooting. Cite "15 of 20 without root" as the safe number.
  - Sources: [PDF](https://gangw.web.illinois.edu/vault.pdf), [DOI](https://doi.org/10.1145/3559613.3563204)
- **Zhang, Baggili and Breitinger, "Breaking into the vault"** (Computers & Security, vol. 70, Sept 2017, DOI 10.1016/j.cose.2017.07.011) (VERIFIED abstract):
  - 18 Android vault apps with about 220M combined downloads.
  - Hidden data was found without rooting in 10 of 18.
  - 6 of 18 did not encrypt photos and 8 of 18 did not encrypt videos.
  - 7 of 18 stored the password in cleartext.
  - A password-file "swap attack" worked on 5 of 18.
  - The work helped Connecticut police reconstruct 66 images and 18 videos in one case.
  - Sources: [repository](https://digitalcommons.newhaven.edu/electricalcomputerengineering-facpubs/73), [DOI](https://doi.org/10.1016/j.cose.2017.07.011)
  - A "16 of 18" figure seen in a search snippet is UNVERIFIED.
- **iOS-specific: Gilbert and Seigfried-Spellar (Purdue), "Forensic Discoverability of iOS Vault Applications"** (JDFSL vol. 17, Jan 2022, DOI 10.15394/jdfsl.2022.1773) (VERIFIED):
  - Tested 5 top App Store vaults from fall 2019 (KeepSafe, Photo Vault (EnchantedCloud, also known as Private Photo Vault), Calculator+, Secret Safe and Purple Photo Vault) on an iPhone SE running iOS 11.3 with Cellebrite, Magnet AXIOM and Mobilyze.
  - Every vault left evidence. Cellebrite found all 20 test photos.
  - **Private Photo Vault's PIN was recovered in plain text.**
  - Caveat: this needed a forensic extraction of an iOS version from 2018.
  - Source: [JDFSL](https://commons.erau.edu/jdfsl/vol17/iss1/1)
- **Dorai, Aggarwal, Patel and Powell (Florida State University), "VIDE"** (FSI: Digital Investigation vol. 33, July 2020, DOI 10.1016/j.fsidi.2020.301007) (abstract VERIFIED):
  - An automated tool that identifies iOS vault and decoy apps and extracts their hidden data.
  - **Numbers VERIFIED only through the related patent** (Elsevier blocked the paper):
    - 2,364 likely vault apps among 477,002 US App Store apps.
    - 178 (7.5%) were removed from the store within 3 months.
    - The tool pulled every image from an album whether or not the album had a passcode.
  - Sources: [DOI](https://doi.org/10.1016/j.fsidi.2020.301007), [patent US12141098](https://patents.google.com/patent/US12141098)
- **Paul and Irvine (Strathclyde), 2016** (VERIFIED): 9 Android "encrypting" hide or locker apps with up to 117M users.
  - Most only scrambled files or stripped their headers. Apps that did encrypt used the same hardcoded key in every installation.
  - "Vlocker" advertised 128-bit AES but simply inverted each byte.
  - Source: [Strathprints](https://strathprints.strath.ac.uk/58817/)
- **US DoD Cyber Crime Center (DC3), Technical Advisory 2020-001, "File Concealment Smartphone Apps"** (distributed 2021-05-26) (VERIFIED):
  - Older photo-vault apps stored passwords in plain text and content unencrypted.
  - NQ Vault (iOS) encrypted only the first 128 bytes of each file.
  - Private Photo Vault's (iOS) key was recoverable from the iOS keychain.
  - Calculator Vault Hider stored the PIN as an MD5 hash.
  - Source: [DC3 bulletin](https://content.govdelivery.com/accounts/USDODDC3/bulletins/2e03b69)
- **Jonathan Zdziarski, 2014-09-29** (VERIFIED): Private Photo Vault (then 3M+ users) had no encryption beyond normal iOS protection. Photos were recoverable from backups and paired computers — [blog](https://www.zdziarski.com/blog/?p=3951)
- **NQ Vault, 2015:** a researcher found it XOR-scrambled only the first 128 bytes of each file (snippet; corroborated by DC3) — [The Register](https://www.theregister.co.uk/2015/04/07/uberpopular_crypto_app_uses_xor_and_nothing_else_hacker_says/)
- **e2e-assure, about 2017** (VERIFIED): 7 of the top 12 Google Play "photo vault" apps left images unencrypted or merely renamed — [e2e-assure](https://e2e-assure.com/threat-intelligence/android-photo-vault-app-analysis-part-1)
- **Cybernews, about April 2025** (secondary sources only): the iOS app "Photo Vault" by Brain Craft (about 72K downloads) left a Firebase database without a password.
  - It exposed metadata for 17,000 albums, 56 plaintext password entries and 81 notes.
  - No source reports that the photos themselves leaked.
  - Sources: [IT Nerd, 2025-04-09](https://itnerd.blog/2025/04/09/ios-photo-vault-app-leaked-user-data-in-real-time/); [Dead Pixels Society, 2025-07-23](https://thedeadpixelssociety.com/cybernews-reports-photo-vault-app-leaked-user-data/). The original article returned 403 — [Cybernews](https://cybernews.com/security/ios-photo-vault-app-exposes-private-user-data/)
- **CyberNews 2020, 30 Android privacy-vault apps** (secondary source only): 18 of 30 came from developers in China or Hong Kong. "Vault – Hide Pics & Videos" was flagged as spyware and kept being re-uploaded under changed names — [Born's Tech, 2020-05-05](https://borncity.com/win/2020/05/05/android-privacy-vault-apps-steals-data-and-photos/)
- **User research:** Geeng et al., "User Threat Models for Using Vault Applications" (USENIX SOUPS 2024; 18 US interviews, including iOS Hidden album users) (VERIFIED). Users mainly wanted protection from shoulder-surfing and phone sharing, not from technical attackers — [USENIX](https://www.usenix.org/conference/soups2024/presentation/geeng)
- **Context, not vault apps:**
  - In a 2025 Cybernews study, 71% of 156,000 iOS apps leaked at least one hardcoded secret — [Malwarebytes, 2025-03-14](https://www.malwarebytes.com/blog/news/2025/03/research-on-ios-apps-shows-widespread-exposure-of-secrets)
  - Kaspersky found the "SparkKitty" Trojan in App Store and Google Play apps uploading users' photo galleries — [Kaspersky, 2025-06-23](https://www.kaspersky.com/blog/ios-android-stealer-sparkkitty/53675/)

### Inferences
- A "hidden is not encrypted" pillar page can cite real peer-reviewed numbers (15 of 20, 5 of 20, 10 of 18, 6 of 18) plus iOS-specific evidence (JDFSL 2022, DC3 2021, VIDE 2020). No competitor page combines these with exact figures and links.
- The user-threat-model study suggests most buyers fear nosy people more than forensic labs. Conversion copy should lead with the disguise, decoy and break-in photo features. Encryption evidence should serve as the trust layer, not the headline.

### Gaps
- No peer-reviewed audit of iOS photo-vault apps from 2023–2026 was found; the search budget ran out mid-check.
- The VIDE paper's own numbers were not read; patent figures were used instead.
- The original Cybernews articles were blocked.
- Findings apply to the app versions tested. PPV, for example, moved from plaintext storage (2014) to keychain-based keys (2021).

## 5. Public complaints about leading vault apps, and the query phrasings content can answer

### Takeaway
The recurring, searchable complaint clusters are:
1. Photos missing after a reinstall or new phone. For Keepsafe this is driven by a 200-item free backup cap and its Space Saver feature.
2. A forgotten PIN or password. Recovery works only if a recovery email was set up beforehand.
3. A vault app that disappeared from the App Store or will not open after an iOS update.
4. Paywalls on recovery or Trash, plus billing disputes.

Today these queries are answered by the apps' own help centers and by data-recovery-tool vendors (Stellar, iMobie, EaseUS, Apeaksoft). Reddit evidence could not be collected, and no in-scope app has a Trustpilot page.

### Cited Findings
Delegated research, pages seen 2026-12-05. [snippet] = from search text only.

- **Keepsafe (4.7 stars from 387K US ratings):**
  - **Pricing:** Monthly Premium $9.99, Yearly $23.99, "Cloud Hider" $35.99. The free Basic tier shows ads — [App Store](https://apps.apple.com/us/app/id510873505)
  - **Reviews shown on the store page:** failed backup and sync, and crashes during video playback (2020-07-08); multi-hour or failed video imports (2018-01-18); crashes on bulk export — [App Store](https://apps.apple.com/us/app/id510873505)
  - **JustUseApp review themes** (scored 66.7% negative by automated analysis): photos gone after reinstall; files that won't move between phones or to an iPad; PIN-reset email never arriving (2022-08-23); a claimed $149 lifetime charge; monthly billed as yearly; problems after iOS updates — [JustUseApp](https://justuseapp.com/en/app/510873505/secret-photo-vault-keepsafe/reviews)
  - **Help Center** [snippet; the site returned 403]:
    - A forgotten PIN is reset by an emailed code.
    - Restoring from Trash requires Premium.
    - The free Basic tier backs up only 200 items.
    - Only synced items come across to a new phone.
    - Sources: [lost PIN](https://support.getkeepsafe.com/hc/en-us/articles/210730623-I-lost-my-PIN-code-how-can-I-get-into-Keepsafe), [new phone](https://support.getkeepsafe.com/hc/en-us/articles/209134126-How-do-I-transfer-photos-to-a-new-phone), [Trash](https://support.getkeepsafe.com/hc/en-us/articles/360035445111-Recovering-items-from-Trash), [storage](https://support.getkeepsafe.com/hc/en-us/articles/360035030792-What-happens-when-I-run-out-of-storage)
  - **Trustpilot:** no page found (`/review/getkeepsafe.com` returned 404) — [Trustpilot](https://www.trustpilot.com/review/getkeepsafe.com)
- **Private Photo Vault (4.8 stars from 1M ratings):**
  - **Reviews shown on the store page:** the app would not open after an update and media could not be retrieved (2024-05-22; the developer replied "contact support"); the first cloud sync erased about half the library (2021-11-02) — [App Store](https://apps.apple.com/us/app/id417571834)
  - **Vendor FAQ:** the company cannot recover a Cloud Vault password — [FAQ](https://privatephotovault.com/?p=356)
  - **Vendor guides** [snippet]: the app passcode can be recovered only if a recovery email was set up first. Uninstalling or resetting the phone deletes files stored only on the device — [new-phone guide](https://privatephotovault.com/guides/move-private-photos-to-new-phone/)
  - Similarweb lists "photo vault app forgot password" among PPV's site keywords (estimate) — [Similarweb](https://www.similarweb.com/website/privatephotovault.com/)
- **SPV, Calculator#, Privault, Best Secret Folder** [snippets]: files are stored only on the device, so deleting the app erases them, and photos were lost after moving to a new phone.
  - Calculator# says recovery after deletion is possible only through linked Dropbox storage.
  - A Privault redesign made photos appear lost until users logged in several times.
  - Sources: [SPV App Store](https://apps.apple.com/us/app/-/id1449239240), [SPV JustUseApp](https://justuseapp.com/en/app/1449239240/secret-photo-vault-spv/reviews), [Calculator# App Store](https://apps.apple.com/us/app/-/id1165276801), [Privault JustUseApp](https://justuseapp.com/en/app/1186436980/privault-private-photo-vault/reviews), [Best Secret Folder JustUseApp](https://justuseapp.com/en/app/488030828/best-secret-folder/reviews)
- **Vault apps that disappeared:**
  - Calculator+, a calculator-disguised vault, was pulled from the App Store. After iOS 14.5/14.6 its vault would not open, and users found that offloading and reinstalling the app worked — [PiunikaWeb, 2021-08-09](https://piunikaweb.com/2021/08/09/iphone-users-unable-to-retrieve-photos-from-calculator-vault/)
  - Apple Community threads include "Photo Vault App Removed. How to get my photos?" and "Photo vault app is not working" (titles only; dates unverified) — [thread](https://discussions.apple.com/thread/8491850?page=1), [thread](https://discussions.apple.com/thread/255099499?page=1)
- **Query phrasings with evidence of demand** (demand ratings are the agent's inference):
  - **Recovery, strong:** "recover deleted photos from keepsafe" — data-recovery vendors have pages built for it: [Stellar](https://stellarinfo.com/blog/recover-deleted-photos-from-keepsafe/amp), [iMobie](https://imobie.com/support/how-to-recover-deleted-photos-from-keepsafe-app.htm), [EaseUS](https://easeus.com/android-data-recovery/recover-deleted-keepsafe-photos.html), [Apeaksoft](https://www.apeaksoft.com/recover-data/keepsafe-recovery). Also "keepsafe lost photos".
  - **Recovery, moderate:** "recover pictures from photo vault app"; "photo vault app is not working".
  - **New phone:** "how do I transfer photos to a new phone" (Keepsafe has a support article); "keepsafe new phone photos missing"; "transfer private photo vault to new phone" (the vendor owns it); "keepsafe neues handy" is one of Keepsafe's own site keywords — [Similarweb](https://www.similarweb.com/website/getkeepsafe.com/)
  - **Locked out:**
    - "I lost my PIN code, how can I get into Keepsafe?" (the exact title of a support article)
    - "private photo vault forgot password"
    - "photo vault forgotten password" — has a dedicated [EaseUS page](https://toolbox.easeus.com/file-lock-tips/photo-vault-forgotten-password.html)
    - "calculator vault forgot password" — results are noisy, mostly password-manager pages
  - **App gone:** "photo vault app disappeared from app store" (strong); "iphone users unable to retrieve photos from calculator vault".
  - **Weak or untested:** "photo vault app full screen ads"; "private photo vault lifetime purchase"; "photo vault app data breach". "keepsafe deleted my photos" and "private photo vault not working" were not tested.

### Inferences
- **An app-by-app "get your photos out" series** fits Quantum's "export originals anytime, no cloud lock-in" message. It would cover export, new-phone moves, forgotten PINs, disappeared apps and post-iOS-update breakage. Today these pages belong to recovery-software vendors with a sales motive, and to the apps' own help centers.
- **Ad complaints** show up mostly inside reviews, not as searches. "No ads, no tracking" is therefore a conversion message on landing and compare pages, not a search topic.
- **"Neues handy"** (German for "new phone") in Keepsafe's keywords hints that the new-phone problem exists in every market. The US-first equivalent is "keepsafe new phone".

### Gaps
- No Reddit or Google "People also ask" data: the search tool blocks reddit.com and does not show PAA boxes. A manual check of r/keepsafe, r/privacy and r/iphone is needed.
- No Trustpilot pages exist, so there are no scores.
- The Keepsafe Help Center (403) was read only through snippets.
- KYMS, Zipo, BP Mobile and Hide It Pro on iOS had no complaint evidence collected.
- No in-scope cloud breach was found, other than NQ Vault's 2015 encryption weakness.

## 6. Design inspiration: premium privacy/security brand websites and the patterns behind them

### Takeaway
The best privacy brands combine four things:
1. **One promise and one CTA above the fold.** Signal is the extreme example.
2. **Proof you can verify, not adjectives.** Ente shows open-source code, GitHub stars, named third-party audits and even open business metrics. ArkWarden shows a Yubico catalog listing and its GitHub code.
3. **A light, tracker-free page.** Signal and Mullvad show no third-party analytics.
4. **Native app handoff.** 1Password and Signal use Smart App Banners. Keepsafe, ArkWarden and VaultCube use QR codes for desktop visitors.

None of these brands publishes conversion rates, so "high-converting" can be judged only by design patterns, not by data. Arc is no longer usable as an example: arc.net now shows a farewell page.

### Cited Findings
Homepages fetched 2026-12-05 unless noted.

- **Signal:**
  - A two-word headline and one primary "Get Signal" button, with a separate donate button.
  - 68 language versions (hreflang).
  - Smart App Banner (`app-id=874139669`).
  - No third-party trackers detected by a pattern scan, no JSON-LD, and no robots.txt (404).
  - About 465 words of text.
  - Source: [Signal](https://signal.org/)
- **1Password:**
  - Headline now positions "secure access" for people and AI agents.
  - CTAs "Get started free", "Talk to sales" and "View plans".
  - Smart App Banner (`app-id=1511601750`); Next.js; no JSON-LD.
  - Source: [1Password](https://1password.com/)
- **Bitwarden:**
  - Headline claims "most trusted password manager"; "Get Started Free" and "Talk to Sales" buttons; open-source messaging.
  - 14,033 sitemap URLs (blog 429, help 367, resources 328).
  - Explicit AI-crawler groups in robots.txt; `llms.txt` present.
  - Sources: [Bitwarden](https://bitwarden.com/), [robots](https://bitwarden.com/robots.txt)
- **Mullvad:**
  - Headline is a privacy-for-everyone slogan.
  - No third-party trackers detected.
  - 505 blog posts and 115 help pages, plus a "why privacy matters" section.
  - Source: [Mullvad](https://mullvad.net/en)
- **Linear:**
  - Single-system headline; 257 changelog pages (shipping cadence as proof); `llms.txt` 18 KB; no JSON-LD.
  - Source: [Linear](https://linear.app/)
- **Arc:** arc.net's title and headline are now "A farewell to Arc" — [Arc](https://arc.net/)
- **Ente:**
  - Hero with a tagline of end-to-end encrypted, cross-platform, open source; GitHub star count in the nav.
  - JSON-LD with AggregateRating, Offers and FAQ.
  - Blog posts on a Trail of Bits review (2026-11-30), open metrics (2026-07-01) and post-quantum work (2026-08-18).
  - Sources: [Ente](https://ente.com/), [blog](https://ente.com/blog/)
- **Proton:** not reachable from this environment (connection reset) — see Gaps.
- **Patterns among indie vault sites:**
  - **Stash:** an interactive calculator demo ("Try the calculator") — [Stash](https://stashphotovault.com/)
  - **SafeSpace:** the hero leads with the disguise plus the rating count — [SafeSpace](https://safespace.is/)
  - **Inner Gallery:** pricing transparency with a 3-year subscription-cost comparison — [Inner Gallery](https://innergallery.app/)
  - **Obscura:** a checklist calling out vague "military-grade" claims and naming its own cipher; a one-time price — [Obscura](https://obscura-vault.com/)
  - **VaultCube:** a headline that contrasts hiding with protecting — [VaultCube](https://vaultcube.app/)
  - **ArkWarden:** a third-party catalog badge plus a QR code with "copy link" — [ArkWarden](https://arkwarden.app/)
- **Legacy claims:**
  - Keepsafe's home still uses "military-grade encryption" alongside "75M people trust Keepsafe" — [Keepsafe](https://www.getkeepsafe.com/)
  - PPV leads with "Trusted by millions", over 1M five-star reviews and "since 2011" — [PPV](https://privatephotovault.com/)
- **Google's guidance:** avoid intrusive interstitials. For app installs, use browser-supported banners such as Safari Smart App Banners, or a simple HTML banner — [Google Search Central](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)

### Inferences
- **Quantum launches at v1.0 with no ratings**, so it cannot use PPV- or Keepsafe-style social proof. The Ente and ArkWarden pattern of verifiable proof fits better: a published crypto spec, a threat model, test methodology and, later, an independent review.
- **A tracker-free site would match the app's "no tracking" promise.** Encamera loads the Meta pixel and Keepsafe runs AppsFlyer, which sits awkwardly with a privacy pitch.
- **A working calculator demo in the browser** is the most "product-led" hero available to a disguised vault, and no legacy competitor has one.

### Gaps
- No public conversion-rate data exists for Signal, 1Password, Ente, Proton or the vault sites. Smart App Banner lift studies could not be searched after the shared web-search budget ran out.
- Proton's site was unreachable.
- Motion and layout details need a visual review in a real browser; this crawl read HTML only.

## 7. Synthesis: what the new site needs in order to be clearly better than every competitor

### Takeaway
The legacy leaders have brand and ratings but thin or stale websites. The 2026 indie wave has volume (templated guides, cloned free tools, machine-translated locales, `llms.txt`) but little proof and almost no installs.

A new site can be clearly better by:
1. **Being the only one that publishes verifiable evidence:** dated, reproducible "does it really encrypt?" tests, with the academic record cited correctly.
2. **Owning the "get my photos back / out / onto my new phone" problem cluster** with neutral, app-by-app help.
3. **Leading with the calculator disguise** through a live web demo.
4. **Being precise about the post-quantum claim**, which Ente now matches for some flows.
5. **Converting with the full native toolkit**, which no large competitor uses: a Smart App Banner, per-placement campaign tokens, a desktop QR code, visible pricing and trial terms, and no trackers.

### Cited Findings
These are the key facts behind the recommendations; full sourcing is in sections 1–6.
- **Vendors dominate, and do not test.** Vendors hold 9 of the top 10 results for "best photo vault app iphone", and no independent page tests encryption (section 3). Vaultaire's "encryption test" publishes no results — [Vaultaire](https://vaultaire.app/guides/best-photo-vault-apps-iphone/)
- **Content volume has not produced installs.** The content-heaviest new sites belong to apps with 0 to 80 US ratings: Vaultaire 80, Obscura 33, Stash 9, Inner Gallery 8, ArkWarden 6, App-Vault 0, VaultCube 0 — [Lookup](https://itunes.apple.com/lookup?id=6758529311,6759755376,6759598232,6825402449,6777033926,6759871587,6769763852&country=us)
- **Copies of a copy.** Free-tool and competitor sets are near-identical across Vaultaire, Stash and App-Vault (section 2).
- **Stale or absent incumbents.** Keepsafe's blog stopped in 2019, PPV has 6 short guides, and SPV, Privault and PV have no content sites (section 1).
- **Strong research to cite.** Peer-reviewed evidence: 15 of 20 Android vault apps' files retrievable without root, only 5 of 20 encrypting, and PPV's PIN recovered in plain text on iOS — [Casing the Vault](https://gangw.web.illinois.edu/vault.pdf), [JDFSL 2022](https://commons.erau.edu/jdfsl/vol17/iss1/1)
- **Owned by help centers and recovery vendors.** Complaint queries about recovery, new phones, PINs and disappeared apps (section 5).
- **Ente already ships post-quantum.** It uses hybrid X25519 + ML-KEM in one flow (2026-08-18) — [Ente blog](https://ente.com/blog/)
- **What AI answers draw on.** ChatGPT leans on fresh "best X" lists (43.8% of cited page types; self-promotion not penalized); AI Overviews' top domain is YouTube; Perplexity's is Reddit — [Ahrefs](https://ahrefs.com/blog/best-lists-research/), [Ahrefs AIO](https://ahrefs.com/blog/ai-overview-citations-top-10/), [Profound](https://www.tryprofound.com/blog/ai-platform-citation-patterns)
- **Pricing context.**
  - Quantum: $4.99/month with a 7-day trial, or $19.99 lifetime (client brief).
  - Lifetime prices elsewhere: Vaultaire $39.99, PV $41.99, Privault $45.99, Obscura $39.99 once, Inner Gallery $99.99.
  - Keepsafe charges $9.99/month.
  - Sources: [competitor pricing notes](file:///Users/salmanahmad/Desktop/iOS%20Projects/QVault/research_notes/QVault%20pricing%20strategy/competitor_pricing.md), [Obscura](https://obscura-vault.com/), [Inner Gallery](https://innergallery.app/), [Keepsafe App Store](https://apps.apple.com/us/app/id510873505)
- **Smart App Banners are missing from the big content sites.** Keepsafe, PPV, Vaultaire and Ente don't use one (section 1). Google recommends Smart App Banners over interstitials — [Google](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)

### Inferences: the "how to be clearly better" list

**Ranking (Google, Bing, AI assistants)**
1. **Evidence over volume.** Publish a "Vault App Encryption Lab": one dated page per major app (Keepsafe, PPV, Calculator#, SPV, Privault, PV, Secret Photo Album, Hide It Pro, KYMS, LockMyPix, Best Secret Folder, Calculator Lock and others). Each page records:
   - the iOS 26.x version, app version and test date
   - the method used, such as a backup or container inspection
   - what was found on disk, with screenshots or file listings
   - a right-of-reply line

   Neither competitors nor independent media publish this. Phrase findings factually and carefully: this is legal and reputational territory.
2. **Cite the academic record correctly.** A pillar page on hiding versus encrypting should quote the exact numbers, with links and caveats: Casing the Vault 2022, Breaking into the vault 2017, JDFSL 2022 (iOS), DC3 2021 and VIDE 2020. No competitor has this as a clean, linkable resource, and it is the type of page AI answers like to cite.
3. **Own the problem cluster neutrally.** Build app-by-app pages: "How to export everything from Keepsafe", "Keepsafe new phone photos missing", "Private Photo Vault forgot passcode", "Photo vault app disappeared from App Store: what to do", "Vault app won't open after iOS update". Each ends with "Quantum lets you export originals anytime".

   Recovery-software vendors and the apps' own help centers hold these today. Vaultaire covers a few in its generic style.
4. **Win the calculator-disguise niche**, where there is no independent editorial page. Add:
   - a working in-browser calculator demo
   - "best calculator vault app for iPhone (tested)"
   - "how to spot a fake calculator vault app"
   - "do decoy and disguise modes actually work?" (Casing the Vault found only 7 of 10 decoys worked)
5. **Be precise about cryptography.** A public spec page should say exactly what is protected and how:
   - AES-256-GCM with a key per file
   - ML-KEM sealing for break-in records only
   - no account and no cloud

   Avoid "military-grade" and blanket "quantum-proof" wording. Ente already ships hybrid ML-KEM, and reviewers such as Moonlock and Obscura are already calling out vague claims.
6. **Stay US-first and iPhone-specific.** Topics: iOS 26 Hidden album and Face ID behavior, iCloud and Advanced Data Protection interactions, Stolen Device Protection, and selling or repairing an iPhone. Choose English quality and freshness, with a visible "tested on iOS 26.x" stamp, over 31 machine-translated locales. Vaultaire gets only about 22% of its traffic from the US (estimate).
7. **Make the site easy for AI to cite.**
   - Allow OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, Googlebot and Bingbot.
   - Ship an `llms.txt` (cheap; most new-wave rivals have one), but don't count on it, since its effect is unproven (see Gaps).
   - Use complete JSON-LD: SoftwareApplication with Offer and price, Article with a real author and `dateModified`, plus FAQPage and HowTo where honest.
   - Get listed on fresh independent lists, AlternativeTo and YouTube reviews, because that is where AI answers draw from (section 3).
8. **Keep listicles honest.** If the site publishes its own "best photo vault apps" list, disclose ownership in the text, show test evidence for every entry, and date it visibly. That would make it the only credible vendor list in a field of nine near-identical ones.

**Conversion (installs from the web)**
1. Add a Smart App Banner with `app-argument` and campaign tokens. Tag every App Store link with per-placement `ct` values (hero, compare table, guide footer, tool result), using the pattern Vaultaire, Stash, Obscura and ArkWarden already follow, so App Store Connect shows which pages drive installs.
2. For desktop visitors (most research happens on desktop), offer a QR code plus "copy link" (Keepsafe, VaultCube and ArkWarden do this).
3. Make the hero a product demo: a live calculator that "unlocks" into a vault preview. Lead with what buyers fear (people, not labs, per SOUPS 2024): the disguise, decoy vault, break-in photos, and no account, cloud, ads or tracking. Then encryption proof.
4. Explain the hard paywall up front: $4.99/month after a 7-day trial, or $19.99 once. Compare it honestly with Keepsafe's $9.99/month and with the $39.99–$99.99 lifetime prices elsewhere (inference: a lower lifetime price is a clear wedge). Hiding the paywall would generate the subscription-trap complaints seen in section 5.
5. Substitute verifiable proof for ratings at launch: a crypto spec, threat model, test methodology, changelog cadence (Linear pattern) and, later, an independent review (Ente's Trail of Bits pattern).
6. Run no third-party trackers. Use privacy-respecting analytics or App Store campaign data only, so the site practices what the app promises (Signal and Mullvad pattern).

### Gaps
- Install conversion rates for competitors' websites are unknowable from public data. The claim that "content does not convert" rests on correlation (big sites, few ratings), not on attribution.
- The effect of `llms.txt` on AI citations is unverified: no study could be searched after the budget ran out.
- Smart App Banner lift data was not found.
- Google SERP positions were proxied, not observed.
- Legal review is advisable before publishing named-app test results or quoting competitor flaws drawn from older research.
