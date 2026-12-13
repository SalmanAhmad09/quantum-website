# Progress

The living checklist and log. **New session? Read this file first**, then `CLAUDE.md`. Keep "Next up" current, tick items as they land, and add a dated line to the log at the end of every working session.

## Where things stand (2026-12-06)

- **Built and passing:**
  - 32 pages: 31 routes plus the 404.
  - 11 articles.
  - 4 free tools.
  - The daily engine.
  - `npm run check` and `npm run verify` are clean: 0 type errors, 0 SEO-lint errors or warnings.
  - Lighthouse (mobile, in CI): 100 for performance, accessibility, best practices and SEO on the home, feature, guide, tool and pricing pages.
- **Live since 2026-12-06** at https://quantumlock.app/. GitHub Actions deploys every push to `main`, and `www` redirects to the root.
- **The light "Daylight" design is live** (2026-12-06, [DECISIONS D21](DECISIONS.md)), with a second polish pass the same day (see the log).
- **The engine is on:** twice a day, publishing without review, at most 7 new pages a week ([DECISIONS D19](DECISIONS.md)). The 11 launch articles count toward that cap, so until about 2026-12-12 it only refreshes pages.

## Checklist (BRIEF §7 order)

### 1. Foundation
- [x] Research: competitors, keywords, SEO/GEO, tools, stack, conversion. See [reports/](reports/) and [STRATEGY.md](STRATEGY.md).
- [x] Domain: quantumlock.app, bought by the owner on 2026-12-06 ([DECISIONS D1](DECISIONS.md)).
- [x] Astro 7 + MDX static site with Cloudflare Workers config, security headers and the `/tools/*` CSP.
- [x] Design system ("Daylight", [DECISIONS D21](DECISIONS.md)):
  - always light, whatever the visitor's system setting;
  - pastel light washes and silk ribbons, with the App Store art's vivid colours as accents;
  - device frames with real app captures, and the App Store screenshots in a tour;
  - motion that respects reduced-motion;
  - system fonts (SF Pro on Apple devices), so no web-font downloads.
- [x] Conversion parts:
  - Smart App Banner;
  - App Store badge and buttons with campaign tokens;
  - sticky bar;
  - CTA cards by angle;
  - desktop QR code;
  - device-aware download page;
  - the price beside every main CTA.
- [x] Attribution plumbing:
  - `pt`/`ct`/`mt` links (waiting on the provider token);
  - custom product page slots mapped by angle (waiting on the IDs);
  - `appstore_click` events (waiting on the analytics choice).
- [x] SEO/GEO plumbing:
  - canonicals;
  - OG images rendered at build time;
  - JSON-LD (Organization, WebSite, MobileApplication with real offers, Article with a Person author, Breadcrumbs, FAQ, WebApplication);
  - sitemap, RSS, `robots.txt` open to all crawlers, `llms.txt`;
  - IndexNow key and workflow;
  - SEO lint.
- [x] First-party analytics proxy (`worker/index.js`, [DECISIONS D8](DECISIONS.md)): visitors' browsers never contact the provider, and the provider gets a shortened IP.
- [x] Analytics switched on: Umami Cloud, free Hobby plan (2026-12-10, OWNER-TASKS 8).

### 2. Money pages
- [x] Home, with the calculator demo.
- [x] Features hub, plus calculator vault, decoy vault and break-in alerts pages.
- [x] Security, pricing, download.
- [x] Comparisons: Quantum vs Hidden album, how to choose a photo vault app.
- [x] About, press kit, support/FAQ, privacy, terms, 404.
- [ ] Keepsafe and Private Photo Vault alternative pages. In the engine backlog; need dated, sourced competitor facts.

### 3. Free tools
- [x] Calculator-disguise demo (home page).
- [x] Photo Privacy Scanner: view and remove EXIF/GPS, in the browser.
- [x] Encryption crack-time calculator, redesigned 2026-12-13: verdict, meter, live attack, three charts, shareable settings.
- [x] iPhone Privacy Checkup: 11 built-in settings with Apple's steps for iOS 27.2, each marked done or not for me, saved in the browser only.
- [x] Password generator, password strength checker (with leak check), photo blur and redact, Wi-Fi QR code generator, browser privacy test (2026-12-13, DECISIONS D24).
- [x] HEIC to JPG converter (2026-12-13): batch, JPG or PNG, ZIP, location removed; libheif in a Web Worker outside Safari.

### 4. Cornerstone articles (11, all fact-checked against Apple docs for iOS 27.2)
- [x] Guides:
  - hide photos on iPhone;
  - hide photos from a Shared Library;
  - passports and IDs;
  - forgot vault password;
  - move a vault to a new iPhone;
  - see who tried to unlock my iPhone.
- [x] Learn: AES-256 explained; calculator vault apps; is the Hidden album safe.
- [x] Compare: Quantum vs Hidden album; how to choose a photo vault app.
- [ ] Next from the backlog:
  - photo vault recovery;
  - lock photos (iOS 27);
  - is a photo vault app safe;
  - Hidden album passcode;
  - decoy vaults explained.

### 5. Daily engine
- [x] Discovery from Search Console, Bing, autocomplete, staleness and the backlog (`scripts/engine/discover.mjs`).
- [x] Skill with research, writing and checking rules (`.claude/skills/content-engine/SKILL.md`).
- [x] Workflow with separate draft and publish jobs, gate, MDX guard and weekly cap. Gate tested end to end: 24 cases, including tampered patches.
- [x] IndexNow on every publish; Check workflow on every PR and push.
- [x] First live run (2026-12-06): refreshed the hide-photos guide.

### 6. Owner launch tasks
- [ ] See [OWNER-TASKS.md](OWNER-TASKS.md): domain, Cloudflare, crawlers, email, Search Console, Bing, engine token, analytics, provider token, custom product pages.

### 7. Off-site growth and iteration
- [ ] AlternativeTo, YouTube Shorts, Reddit, Product Hunt, list outreach (OWNER-TASKS 12).
- [ ] Monthly review loop: Search Console, Bing AI performance, App Store campaigns → backlog.

## Next up

0. **Get app 2.1 live.** The site has stated 2.1's prices, free tier and privacy facts since 2026-12-10 (DECISIONS D23), while the App Store still had 1.0 that day. Until 2.1 is out, visitors who install meet the old paywall.
1. **Owner:** OWNER-TASKS 8–12. The App Store listing links are set on the next app version, which goes out with the owner's next code changes.
2. **After launch:**
   - Verify the Smart App Banner and campaign tokens on a real iPhone. The layout has been checked in Safari on the iOS Simulator (see the log), but the Simulator has no App Store, so the banner and the hand-off to the store still need a real device.
   - Watch the first week's indexing.
   - Guides still have no real iOS screenshots of their steps. Capturing them from the iOS Simulator (Photos, Settings, Notes on iOS 27) is the next picture task.
   - Spot-check the engine's published pages weekly; it no longer waits for review.
3. **New tools (2026-12-13):** try each on a real iPhone in Safari: the blur tool's share sheet and HEIC photos, the generator's Copy, the Wi-Fi card's print. Run Lighthouse on the six tool pages. Watch Search Console for which ones get impressions. Check the HEIC converter with real iPhone photos (48 MP, Live Photos, portrait) in Chrome on Windows and in Safari.
4. **Mid-December:** iOS 27.3 refresh. Update `IOS.current`; the engine flags pages to re-check. The engine doesn't track tools, so also re-check the privacy checkup's steps in `src/lib/tools/privacy-checkup.ts` against the Apple pages it links, then update `CHECKED_ON` and `CHECKED_DATE`.

## Log

- **2026-12-05, session 1.**
  - Rewrote the brief.
  - Ran deep research: competitors, keywords from 5,921 autocomplete suggestions, 2026 SEO/GEO, tools, stack, conversion.
  - Built the site, 3 tools and 11 fact-checked articles.
  - Corrected iCloud overclaims sitewide after reading the app's source (D6).
  - Built and tested the daily engine.
  - Wrote STRATEGY, DECISIONS, OWNER-TASKS and this file.
  - Pushed to the private repo `SalmanAhmad09/quantum-website`. Actions may open pull requests, and merged branches are deleted.
  - Added the first-party analytics proxy (`worker/index.js`) and a Lighthouse workflow.
  - Mobile polish: the header at 320 px, the answer text size, SVG icons, the demo's lock target.
  - Home page Lighthouse performance 80 → 100 (blocking time 850 ms → 0):
    - the demo's hint pulse is GPU-only;
    - the hero threads start after load and pause off screen;
    - Lighthouse does a warm-up run first.
  - All five key pages now score 100 in every Lighthouse category.
- **2026-12-05, iPhone Privacy Checkup.**
  - Built `/tools/iphone-privacy-checkup/`: 11 built-in settings in three groups (the iPhone, photos, accounts). Each has what it protects against, Apple's steps and a Done / Not for me answer saved only in `localStorage`. A summary maps what's covered, then one line on where built-in settings stop and the "hide" CTA card.
  - Checked every step against Apple's docs for iOS 27.2 and logged the new facts in VERIFIED-FACTS ("iPhone privacy settings").
  - Linked it from the tools hub, `llms.txt` (automatic), the hide-photos guide and the Hidden album explainer. `softwareTool()` and `Tool.astro` take an optional `requirements`; `CtaCard` takes `placement="tool"`.
  - Tested at 320 px and desktop, in light and dark: answers persist and sync across tabs, the controls work from the keyboard and have full accessible names, there's no console error, and no request leaves the site.
- **2026-12-06.**
  - Moved the site from quantumphotovault.com to `quantumlock.app`, which the owner bought: config, support@ address, SEO lint, engine and docs. Alternatives checked are in DECISIONS D1.
  - Cloudflare's GitHub app looped on "Connect GitHub" (a known dashboard bug), so GitHub Actions now deploys instead (`deploy.yml`, DECISIONS D2). Engine auto-merges start it with `gh workflow run`. OWNER-TASKS 2 rewritten: API token and account ID as repository secrets.
  - **Site live at https://quantumlock.app/.** First deploy from GitHub Actions; custom domain and www → root redirect (301, keeps query strings) set up by the owner. Checked: key pages, robots, sitemap, llms.txt and the `/a/` proxy return 200, unknown paths 404, and the security headers are present.
  - OWNER-TASKS 3 done: AI crawlers allowed in Cloudflare. robots.txt is the site's own, and GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot, bingbot and Applebot user agents all get 200.
  - OWNER-TASKS 4 done: support@quantumlock.app forwards to the owner (tested); MX and SPF records are live.
  - OWNER-TASKS 5 done: Search Console Domain property verified (TXT record live), sitemap submitted, indexing requested for the home page, calculator-vault feature and hide-photos guide. Engine service account has Restricted access; `GSC_SERVICE_ACCOUNT_JSON` secret and `GSC_PROPERTY=sc-domain:quantumlock.app` variable set.
  - OWNER-TASKS 6 done: Bing Webmaster Tools set up by import from Search Console, sitemap submitted, `BING_WEBMASTER_API_KEY` secret set. Ran Notify search engines with every URL: IndexNow accepted 29 URLs (HTTP 202).
  - Merged pull request 1: the iPhone Privacy Checkup tool (conflict in this file resolved; check and verify clean).
  - OWNER-TASKS 7 done: Claude token added. First engine run: Search Console and Bing connected (no data yet), refreshed `/guides/hide-photos-on-iphone/` with the locked-note method. Its push was refused because the engine schedule change landed on `main` mid-run (GitHub blocks a bot branch that carries an older workflow file), so the draft was applied by hand, checked and merged as pull request 2.
  - At the owner's request: the engine runs twice a day, `ENGINE_AUTOMERGE=true`, `ENGINE_NEW_PER_WEEK=7` (DECISIONS D19). Lesson: don't push workflow changes while an engine run is in progress.
  - Made the repo public at the owner's request, so Actions minutes are free (DECISIONS D20). Checked first: no secrets in history, no personal details in files, no risky workflow triggers.
- **2026-12-06, light redesign ("Daylight", DECISIONS D21).**
  - At the owner's request the whole site is light, on every device: `color-scheme: light only`, and every dark-mode rule and dark band removed.
  - New design system in `global.css`: pastel washes in seven palettes, silk ribbons, melting bands (`.aurora.melt`), `.page-wash` headers for articles, tools and hubs, and staggered `.reveal-group` entrances.
  - Home page rewritten, short and visual:
    - a hero with a colour aura behind the live calculator demo;
    - a ticker of what Quantum is built on;
    - a tour of the new App Store screenshots (`src/assets/store/`), each linking to its feature page;
    - covers, break-in and decoy tiles, the five layers with the numbers, the little things, compare, pricing, FAQ.
  - The 05 screenshot ("No government can break in") is left off the site's pages; it isn't an approved line (BRIEF §2).
  - Social images redrawn light. Phone frames show a light placeholder while a capture loads.
  - Header: the full menu shows from 960 px wide; below that, the menu button. The six links wrapped and pushed "Get the app" off screen at tablet widths.
  - Comparison tables no longer scroll sideways on phones, which hid the Hidden album column. Short answers fit as a narrow table; long answers (over 40 characters) stack under each question. The article layout's Markdown-table styles no longer restyle them.
  - Calculator demo: the AC and ƒ(x) keys' spoken names now start with their visible labels (WCAG 2.5.3, for voice control), and the AC key is announced as "Delete" while it shows ⌫.
  - Shipped to `main` the same day, at the owner's go-ahead.
  - Checked: every page at desktop and phone width; `npm run check` and `npm run verify` clean; Lighthouse (mobile) 100 in all four categories on the five key pages, CLS 0.
- **2026-12-06, polish pass 2** (after a screenshot audit of all 16 page types at desktop and phone).
  - **Glass was broken outside Safari.** Astro builds for `esnext`, so the CSS minifier had no browser targets and kept only the last of `backdrop-filter` / `-webkit-backdrop-filter`: Chrome, Edge and Firefox got no frosted header, buttons or pills. `astro.config.mjs` now sets `vite.build.cssTarget` (Vite's "widely available" baseline), and the built CSS carries both.
  - Spacing: a tighter `--section` scale and soft-edged `.section.alt` bands. The home hero fits a 1280×680 laptop screen; on scroll the demo phone recedes (scroll-driven, transform and opacity only).
  - Cursor light on cards and tiles (`.card`, `.spot`; mouse and trackpad only) and a reading-progress bar on articles.
  - App Store art as the main picture on the break-in, decoy, security, features and pricing pages (`StoreShot`, `PageHero store=`), cut below its own headline (DECISIONS D21).
  - Features page: each group is its App Store art beside a two-column grid of cards; an odd last card spans the row; compact cards on phones.
  - Security: the four sealing-animation captures became a light diagram of five nested chests beside the list; hovering a layer lights its chest. The decoy key slots are drawn (`KeySlots`) there and on the decoy page, as keys in random bytes instead of spinner-like glyphs. The post-quantum band now melts into the page.
  - Pricing: centred header with the plans above the fold, the app beside "Everything, on both plans", and "Monthly or Lifetime?" folded into the FAQ (it repeated the plan cards, and its price note was a duplicate).
  - Break-in alerts: the setup steps sit beside the real Settings screen; the wrong-guess schedule is a timeline that warms from cyan to orange.
  - Calculator page: the four covers swipe on phones (the page is about 2,300 px shorter); the duplicate "Type 2486" caption is gone.
  - Hubs, tools and articles: the page wash runs under the clear header (no hard edge or hairline), titles match the other pages, hubs and the tools page end with the closing banner, and a short hub grid fills its row.
  - Fixes: the closing banner's "Except you." was added to every page's own heading ("Looks like a calculator. Except you."); feature pages now pass their own second line. Leftover dark `theme-color`s from the old design removed. The tools hub showed two arrows. Settings paths can't strand a full stop on the next line. Callouts use the site's line icons instead of emoji; "Good to know" lists use a dash instead of a minus-circle. Article subheads are smaller than the title. The phone footer lists links two to a row.
  - Shipped to `main` the same day, at the owner's go-ahead.
  - Checked: the changed pages at desktop and phone width; `npm run check` and `npm run verify` clean; Lighthouse (mobile) 100 in all four categories on 11 pages (home, features, break-in, calculator, security, pricing, guides hub, a guide, tools hub, a tool, compare hub), CLS 0, blocking time 0, LCP 0.8–1.4 s.
- **2026-12-06, responsive pass** (every page at 39 screen sizes, 320 to 3440 px wide, phones and tablets in both orientations).
  - **Nothing scrolls sideways at 320 px.** Article pages were 388–422 px wide there because the breadcrumb's last item widened the grid. `.crumbs` now has `contain: inline-size`, and the current page's name ends in an ellipsis.
  - **Tables.**
    - Article tables sit in a framed box that can scroll. On phones, tables with three or more columns stack each row as a labelled card.
    - This is done by a Sätteri hast plugin, `src/lib/satteri-tables.mjs`, registered in `astro.config.mjs`. Astro 7's Markdown processor doesn't take unified rehype plugins.
    - `@astrojs/markdown-satteri` is now a declared dependency.
    - The crack-time tool's "at a glance" table stacks on phones.
    - Narrow comparison tables (`CompareTable` `.fit`) stack below 420 px.
  - **Wrapping.**
    - `Whole` (`src/components/ui/Whole.astro`) keeps hyphenated names (AES-256, ML-KEM-768, break-in) and Face ID on one line in headings, intros and FAQ questions. It also covers the security page's layer cards and the comparison tables' notes, where "AES-" and "Face" had been left at the ends of lines.
    - Buttons wrap to a balanced second line instead of running past the margin.
    - Small text never goes below 12 px.
  - **Grids.**
    - A lone last card in a two-column row is centred: container queries on `.grid-cards`, `.numbers`, the tools grid and the support tasks.
    - The footer is two columns on phones and three on small tablets.
    - Security: the jump links are 2, 3 or 6 across. The threat table's columns line up, and it stacks on phones.
    - Home: on small phones the "little things" tiles are one per row, with the icon beside the words. The privacy tile sits beside its label from 640 px.
  - **Heroes.**
    - The home demo's floating chips don't cover the demo at any width.
    - The calculator page's demo fits a 1280×720 screen.
    - Text-only heroes (about, press, privacy, terms) line up with their body column (`PageHero prose`) and leave less empty space under them.
    - The photo scanner's drop zone is laid out sideways from 960 px, so "Choose photos" is on the first screen of a 1280×720 laptop.
  - **Decoration.**
    - The aurora ribbons reach both edges and fade out instead of being cut off. The global `svg { max-width: 100% }` reset had been capping them.
    - Phone and chest glows no longer widen the page on small screens.
  - **Line length.** Notes and captions that ran past about 100 characters a line on wide screens are capped:
    - the security page's CryptoKit and post-quantum notes, and its layer cards;
    - the features page's full-row card;
    - the break-in page's fine print;
    - the privacy checkup's limit note.
  - Shipped to `main` the same day, at the owner's go-ahead.
  - **Checked:**
    - An automated layout audit of all 32 pages at the 39 sizes. It looks for sideways scrolling, text off screen or overlapping, small text, small tap targets, long lines and soft images.
    - What it still reports is intended: the breadcrumb's ellipsis, table headings hidden on phones, edge-to-edge swipe rows, and inline source links.
    - Screenshots of every changed section.
    - `npm run check` and `npm run verify` are clean, re-run on top of the engine's Hidden-album refresh (#5). Its new three-column table stacks on phones.
    - Checked in Safari on the iOS Simulator afterwards: see the next entry.
- **2026-12-06, Safari check** (Safari on the iOS 27 Simulator, iPhone 17e, portrait and landscape, against a local build).
  - Every page type looked as it does in Chrome, apart from three things only Safari does:
    - **Headings with a tinted phrase didn't balance.** WebKit turns `text-wrap: balance` off for a heading that holds an inline box with `box-decoration-break: clone`, so headings like "The little things, done right." left one word alone on the last line. `.tint` no longer clones: a phrase that wraps now carries one gradient across its lines, in every browser. `Path`'s chips dropped the same property; they never wrap, so it did nothing.
    - **The breadcrumb's "›" sat against the word before it.** Safari is the only browser with `hanging-punctuation` (`first last` on `html`), and it hung each "›" that starts a list item out into the gap. `.crumbs` turns it off.
    - **On a sideways iPhone, content ran under the notch or Dynamic Island.** The viewport is `viewport-fit=cover`, but nothing used the safe-area insets. `--gutter` is now never less than `env(safe-area-inset-left/right)`, so every container and edge-to-edge row clears them, and the sticky install bar stays inside them.
  - Left alone: a link to a fragment on the home page (such as `/#pricing`) lands short in Safari. The sections below the fold use `content-visibility: auto` with a 900 px placeholder, and Safari has no scroll anchoring to correct for their real heights once they render. Nothing links to one today. If something does, take `.below-fold` off the sections above that target.
  - **Checked:** the fixes in Safari; the layout audit re-run in Chrome on all 32 pages at the 39 sizes, with the same findings as the responsive pass plus two source links that the Hidden-album refresh (#5) added; `npm run check` and `npm run verify` clean.
  - Shipped to `main` on 2026-12-10, at the owner's go-ahead.
- **2026-12-10, engine title fix** (#12).
  - Two scheduled engine runs (Dec 8 and Dec 10) failed at the gate with a finished, verified draft: the pull-request title was 121 characters, one over the limit, and the skill never stated a limit.
  - `scripts/engine/gate.mjs` now trims the title (first line, cut at a word to fit 120 bytes) and only fails when there is none. The skill says 100 characters.
  - **Checked:** the gate in a scratch clone with long, multi-line, non-ASCII, empty and missing titles. The full engine was not run with the fix.
- **2026-12-10, "Colour blocks" redesign** (DECISIONS D22). The owner asked for a prettier, more premium site that shows every disguise and drives more installs.
  - **Research first.** A look at praised light product sites (Family, Flighty, Dia, Linear, 1Password) and current guidance on INP and scroll-driven animation. What we took: one repeated call to action with the price beside it, a proof row of checkable facts in place of reviews we don't have, privacy shown as working UI, and no violet-gradient buttons or marquees.
  - **Built:**
    - a floating header with hover panels (Features, Guides, Free tools), a QR popover behind "Get the app" on computers, and a new phone menu with the install button pinned at the bottom;
    - `CoverSwitcher`: one phone that opens as all four covers, on the home hero and the calculator page;
    - the home page: proof row, "One vault. Four disguises." with every cover and all eight icons, and a guides and free tools section;
    - colour-block tiles and swatches, an ink primary button with a spectrum rim, larger reading sizes;
    - reading pages: the short answer as a colour block, a contents list that marks the current section, a QR card in the side column, colour-block hub cards with tabs between hubs;
    - a "Popular guides" column in the footer, and the features page now leads with the art that shows every cover.
  - **SEO:** every page now links to the newest guides and explainers (header panel and footer), and the home page links to guides, explainers, comparisons and tools. No new pages: articles stay the engine's job.
  - **Checked:** `npm run check` and `npm run verify` clean on all 32 pages; the layout audit in Chrome on every page at the 39 sizes (nothing new beyond the header bar's and the scrolling cover row's intended overhang, and false alarms from hidden table headings); the cover switcher, the QR popover and the header panels by hand in Chrome; the home page, the cover switcher and the phone menu in Safari on the iOS 27 Simulator.
  - **Not checked:** desktop Safari (the hover panels and the QR popover), a real iPhone, and Lighthouse scores after the change.
  - Shipped with the rest of the day's work (see the next entries).
- **2026-12-10, later the same day: Firefox fixes, app 2.1 facts, fonts and pictures** (DECISIONS D22 additions, D23).
  - **Firefox.** The owner saw a soft, pixelated phone and a broken-looking background. Fixed by taking the flat phone out of its 3D transform, drawing its bezel with whole-pixel rings, and replacing ribbons, threads and blur filters with plain radial washes.
  - **App 2.1 facts.** The owner asked for $1.99 monthly, $19.99 yearly and $39.99 lifetime. The app's source showed 2.1 also makes the app free for 10 items, drops the trial and adds anonymous usage statistics, so every claim was updated: BRIEF §2, `site.ts`, all pages, the 11 articles (each with a changelog line), `/privacy/`, structured data, llms.txt, the engine's skill and style guide. The pricing block is now Free plus three plans.
  - **Design.** Bricolage Grotesque headlines and a Caveat handwritten note (self-hosted), the orbit stage behind the hero phone, the bouncing invite to try a disguise, a colour panel for the security section.
  - **Pictures.** 15 code-drawn illustrations on article headers, hub cards, related links, the tools hub and the home page.
  - **Checked:** `npm run check` and `npm run verify` clean; headless Firefox screenshots of the home, features, pricing and an article page; Chrome captures of the changed sections; the home page in Safari on the iOS 27 Simulator; the layout audit on all 32 pages at the 39 sizes. It caught the article header's phone capture reaching past the page at 1100 to 1180 px wide (fixed and re-audited); what remains is the intended overhang of the header bar and scrolling rows, long breadcrumb titles trimmed with an ellipsis, and false alarms from hidden table headings.
  - **Not checked:** desktop Safari, a real iPhone, Lighthouse after the font was added.
  - **Shipped to `main` on 2026-12-10, at the owner's go-ahead.** The owner chose to ship while the App Store still had 1.0, after being told the prices and "free to start" would be ahead of the app until 2.1 is live.
  - **Follow-up, same day:** the labels floating over the hero phone still looked pixelated in the owner's Firefox. They are now solid, still pills centred by layout (no frosted glass, no endless bobbing, no scaling entrance, no transform centring), the phone's entrance animation lets go when it ends, and the scroll effect that shrank the phone is gone. The owner confirmed the text is sharp.
- **2026-12-10, analytics on.** The owner chose Umami Cloud (free up to 100,000 events a month) and supplied the Website ID. `src/config/analytics.ts` now names Umami; the script and events go through the site's own `/a/` proxy as designed (D8), and the Privacy page names the provider by itself.
  - **Checked:** Umami's current script still posts to `/api/send` under `data-host-url`, which is what the proxy forwards; the live proxy already serves the script; `npm run test:worker`, `npm run check` and `npm run verify` pass.
- **2026-12-13, five new tools and a redesigned crack-time calculator** (DECISIONS D24). The owner asked for new privacy tools that drive traffic, better visuals on the crack-time tool for experts and beginners alike, and a check that the content engine runs on schedule.
  - **Engine:** healthy. 16 scheduled runs from 12-05 to 12-13; GitHub starts them 1–8 hours late and dropped one (12-07 evening). The only failures (12-08, 12-10) were the PR-title length bug fixed in #12. Four new pages went live this week (#17–#20). Cosmetic: the Check workflow shows a red X on every engine PR because the branch is merged and deleted within seconds; the engine already runs `npm run verify` itself.
  - **Shipped, one PR each:** #21 crack-time redesign; #22 password generator; #23 password strength checker and `/api/pwned/range/`; #24 photo blur and redact; #25 Wi-Fi QR code generator; #26 browser privacy test and `/api/whoami`; then a two-column tools menu, four tools on the home page and a "More free privacy tools" list on every tool page.
  - **Tests:** `npm run test:tools` (new, in the Check workflow) covers every tool's logic; `npm run test:worker` covers both new routes.
  - **Checked:** each tool in Chrome at 1280 and 375 px; the leak check and the redesigned calculator on production; the blur tool's saved file (no Exif block, boxes in the pixels) and the Wi-Fi PNG (decoded back with the browser's barcode reader).
  - **Not checked:** Safari and a real iPhone (share sheet, HEIC, clipboard), Lighthouse scores for the new pages.
- **2026-12-13, HEIC to JPG converter** (#28). The owner said yes to the follow-up.
  - Safari decodes HEIC itself; other browsers get libheif 1.23 (libheif-js, LGPL-3.0, served unmodified as its own file and credited on the page) as WebAssembly in a Web Worker, loaded only on the first HEIC. The worker script is served from `/_astro/` without a CSP, so the tools' policy didn't change: tested by serving `dist/` with the production `/tools/*` header.
  - Batch conversion one at a time, JPG (quality slider) or PNG, ZIP of everything (fflate), share sheet on iPhone; every copy is redrawn, so no metadata survives.
  - New Apple facts (Most Compatible, import and sharing behaviour) logged in VERIFIED-FACTS.
  - **Checked:** the libheif decode in Node (`npm run test:tools`, with a HEIC made by macOS `sips`), the worker path in Chromium under the production CSP, batch + ZIP names, desktop and phone layouts. **Not checked:** Safari, Firefox, real iPhone photos.

