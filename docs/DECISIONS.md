# Decisions

Settled choices and the reasons for them, so later sessions don't re-argue them. To change one, add a new entry that supersedes it; don't edit history. Newest last.

---

### D1. Domain: quantumlock.app (2026-12-06)

- **Decision:** `quantumlock.app`. The owner bought it at Cloudflare on 2026-12-06. It replaces the first choice, quantumphotovault.com (2026-12-05), which was never bought.
- **Why:**
  - The owner wanted at most two words and a name that's easy to remember.
  - "Quantum" comes first, so search results, AI assistants and the App Store listing line up. "Lock" says what the app does; ".app" says what it is.
  - Keywords in a domain give no ranking boost (Google), so memorability and brand match decided it.
  - It's discreet: it doesn't say "secret photos" in someone's browser history.
- **Alternatives checked on 2026-12-06** with the registries and the Wayback Machine:
  - Taken: every strong two-word .com (quantumvault, quantumphotos, photovault, secretvault, hidephotos, calcvault), quantumvault.app (someone's "Launching Soon" page), and qvault.com, .app and .ca.
  - Rejected: quantumvault.us and .ca. Google treats .us and .ca as aimed at one country, both have eligibility rules, and .us bans WHOIS privacy. hidepics.com is free but used to host adult content and gambling spam.
- **Trade-off:** someone else has owned quantumlock.com since 2009; it shows a blank page. Say "dot app" clearly in videos.
- **HTTPS only.** Every .app domain is on browsers' HSTS preload list, so the site only works over HTTPS. Cloudflare handles this.
- **If it ever changes:** change `SITE_URL` in `astro.config.mjs` and `SITE.email` in `src/config/site.ts`, then search the repo for the old domain.

### D2. Stack: Astro static site on Cloudflare Workers static assets (2026-12-05)

- **Decision:**
  - Astro 7 with MDX content collections, pure static output.
  - Everything is served as static assets from `./dist`. The only Worker code is the analytics proxy, which runs for `/a/*` alone (D8).
  - GitHub Actions deploys every push to `main` ([`deploy.yml`](../.github/workflows/deploy.yml)): `npm run verify`, then `wrangler deploy` with an API token. Changed on 2026-12-06 from Cloudflare's Workers Builds, whose GitHub connect step looped for the owner; it's a known Cloudflare dashboard bug with no reliable fix. The cost is no automatic preview links for pull requests.
- **Why:**
  - Static-asset requests on Workers are free and unlimited. A deploy takes about 3 minutes of GitHub Actions time.
  - Cloudflare now points new static sites to Workers rather than Pages.
  - Static HTML is the fastest, safest thing to serve.
  - Vercel Hobby is non-commercial, Netlify's free deploys are too few for daily publishing, and GitHub Pages isn't for business sites.

### D3. Public naming (2026-12-05)

- **Decision:**
  - Visitors only ever see **Quantum** or **Secret Photo Vault: Quantum**, never "QVault" (the internal project name).
  - In structured data the app is `Secret Photo Vault: Quantum`, with `Quantum` as its alternate name.
  - The developer name and one-line description are the same everywhere.
- **Why:** "Secret Photo Vault" is also a rival app's name, and "quantum" is ambiguous. One consistent entity is how search engines and assistants learn who we are.

### D4. Evidence over volume (2026-12-05)

- **Decision:**
  - One intent per page.
  - No programmatic, doorway or machine-translated pages.
  - US English first.
  - At most 4 new pages a week to start (the engine's `ENGINE_NEW_PER_WEEK`). Refreshes fill the other days.
- **Why:**
  - Google's 2026 updates and its AI-optimization guide treat pages written for every query variation as scaled abuse.
  - Rivals with thousands of templated URLs have 9–80 ratings.
  - Pages with something only we have (current-iOS checks, exact cryptography, dated tests) are what Google and AI answers reward.

### D5. Lanes we stay out of (2026-12-05)

- **Decision:** no content that:
  - helps someone spy on a person;
  - helps someone detect or get into someone else's phone or vault;
  - is framed as hiding things from parents.

  Adult situations lead: a partner scrolling, a phone handed over for repair, a Shared Library, a passport photo. The engine's discovery script also filters these queries out (`POLICY` in `scripts/engine/discover.mjs`).
- **Why:** A child-safety review already presents decoy PINs and disguised icons as ways a child deceives a parent. Marketing Quantum's signature features carelessly would make that its reputation.

### D6. iCloud wording (2026-12-05)

- **Decision:**
  - Never write "nothing goes to iCloud", "never leaves your device" or anything similar.
  - Say that Quantum **never uploads** anything, that the vault **stays out of iCloud Photos** and never syncs, and, where backups come up, that an iCloud Backup of the iPhone includes the vault's encrypted files, which can't be opened on any other device.
- **Why:**
  - The app stores the vault in Application Support without excluding it from backups.
  - The device secret is Keychain-only, `ThisDeviceOnly`.
  - So device backups carry encrypted, unusable copies.
  - The old wording was false.
- **Revisit if:** the app marks the vault folder `isExcludedFromBackup` (suggested in OWNER-TASKS). Then the site can say the vault stays out of iCloud entirely.

### D7. Security claims (2026-12-05)

- **Decision:**
  - Numbers and cryptography come only from `FACTS` in `src/config/site.ts` and BRIEF §2: AES-256-GCM, a key per file, PBKDF2-SHA256 at 600,000 rounds, and X-Wing (ML-KEM-768 + X25519).
  - The best known attack on full AES-256 is the 2011 biclique attack at 2^254.4 operations, so say "no practical attack", never "never been attacked".
  - The post-quantum layer seals break-in records only. It's defence in depth, never a headline, and never "quantum-proof".
  - No "military-grade".
- **Why:** Accuracy is the brand. Ente already ships hybrid ML-KEM, so we can't claim to be first, and NIST expects AES-256 to stay safe against quantum computers anyway.

### D8. Analytics: cookieless and off until chosen (2026-12-05)

- **Decision:**
  - The site always calls `window.qtrack(event, props)`, and `src/config/analytics.ts` decides where events go: nowhere, Plausible or Umami.
  - The key event is `appstore_click {placement, page_type, path}`.
  - Free tools (`/tools/*`) run under a Content Security Policy that allows connections only to this site. Third-party analytics is blocked there on purpose: it's what makes "your photos never leave your browser" checkable.
- **Why:**
  - BRIEF §4 bans cookies, ad pixels and third-party scripts that leak IP addresses.
  - The cleanest compliant setup is a cookieless tool served through our own domain.
- **The proxy (built 2026-12-05):** `worker/index.js`, tested by `npm run test:worker`.
  - It serves the provider's script at `/a/u.js` (Umami) or `/a/p.js` (Plausible) and forwards events from `/a/api/send` or `/a/api/event`.
  - It accepts events only from this site's own origin.
  - It forwards no cookies, and passes only the visitor's **network**: IPv4 /24, IPv6 /48. That's enough for country and visitor counts, not enough to identify anyone. The Privacy page says so.
  - `assets.run_worker_first: ["/a/*"]` keeps every other request on free static assets.
  - So `/tools/*` are measured too, without loosening their CSP.
- **Rejected:** Cloudflare's Web Analytics beacon. It's a third-party script, and the Cloudflare dashboard already shows traffic without one.

### D9. Attribution: coarse campaign tokens, matched product pages (2026-12-05)

- **Campaign tokens:** every App Store link carries `pt` (provider token), `ct=w-<template>-<placement>` (≤ 30 characters) and `mt=8`, once the provider token is set.
  - Tokens are deliberately coarse. App Store Connect hides a campaign until it has 5 first-time downloads.
  - Per-URL clicks come from the site's own analytics instead.
- **Custom product pages:** articles pick one by their end-card angle (`CPP_FOR_ANGLE` in `src/lib/appstore.ts`) or by `cpp` in front matter.
- **Smart App Banner:** carries tokens through the undocumented `affiliate-data` parameter. Verify on a real iPhone.
- **Why:** These are the only attribution tools that need no SDK. The app's "Data Not Collected" label is part of what the site sells.

### D10. Price before the tap (2026-12-05)

- **Decision:** Every primary call to action shows the trial and both prices.
- **Why:** Quantum has a hard paywall, so an install from someone expecting a free app is a cost: lower conversion and angry reviews. $19.99 lifetime is also the lowest one-time price among the rivals found.

### D11. No borrowed social proof (2026-12-05)

- **Decision:**
  - Star ratings appear only once the App Store shows at least 20 genuine ratings (`SHOW_RATING_FROM`).
  - No `AggregateRating` markup built from App Store ratings: Google forbids marking up ratings collected elsewhere.
  - No testimonials until real ones exist, with permission.
- **Why:** Trust is the product, and one fake signal undoes it.

### D12. Structured data for entity clarity (2026-12-05)

- **Decision:**
  - Sitewide: Organization, WebSite and BreadcrumbList.
  - Articles: (Tech)Article with a Person author and modified date.
  - The app: MobileApplication with its two real offers, not price 0.
  - Each tool: WebApplication.
  - FAQ markup stays (cheap), but nothing depends on rich results.
- **Why:** Google dropped FAQ rich results on 2026-05-07, and app rich results need first-party ratings. Schema now mostly tells engines what things are.

### D13. Open to every crawler (2026-12-05)

- **Decision:**
  - `robots.txt` allows all search and AI crawlers, training crawlers included.
  - Cloudflare's "Block AI bots" and "Managed robots.txt" stay off.
  - `llms.txt` ships but isn't a priority.
  - Bing Webmaster Tools and IndexNow are.
- **Why:** For a new app, being retrieved and known matters far more than training opt-outs. The site holds marketing copy, not user data. ChatGPT searches with brand names it already knows, and Bing feeds Copilot and ChatGPT.

### D14. The daily engine (2026-12-05)

- **How it runs:**
  - Claude Code in GitHub Actions (`anthropics/claude-code-action@v1`) on the owner's Claude subscription (`CLAUDE_CODE_OAUTH_TOKEN`).
  - Model `claude-opus-5-5` at high effort.
  - It does one job a day: a new page, or a real upgrade.
  - It opens a pull request, and a person merges.
- **Guardrails:**
  - `dontAsk` permissions with a narrow allow-list.
  - A static MDX guard.
  - A deterministic path gate.
  - Separate jobs, so the Claude token and the write token never meet.
  - A weekly cap on new pages.
  - A skip when 3 drafts are waiting.
- **Why:**
  - No extra spend.
  - An auditable PR per page.
  - Google's 2026 guidance asks for a human fact-check of everything a model writes.
  - One manual action could erase visibility in Search and AI answers at once.
- **Publishing without review:** auto-merge (`ENGINE_AUTOMERGE`) exists but stays off until weeks of drafts merge without changes.
- **Details:** [engine/README.md](engine/README.md).

### D15. Articles can't run code (2026-12-05)

- **Decision:** `scripts/check-content.mjs` runs before every build and rejects anything in MDX beyond allow-listed components with literal props: no imports, exports, `{expressions}`, scripts, event handlers or unsafe URLs.
- **Why:** MDX compiles to JavaScript that runs at build time. The engine reads arbitrary web pages, so a poisoned page must never be able to become code.

### D16. Honest AI assistance (2026-12-05)

- **Decision:**
  - Engine pages carry `assisted: true`.
  - Only a person who checked a page may add `reviewedBy`. The gate blocks the engine from setting it.
  - The About page explains how guides are researched and checked.
- **Why:** Google's guidance expects disclosure where readers would expect it, and treats invented author personas as deception.

### D17. Repository and CI (2026-12-05)

- **Decision:**
  - Private GitHub repository on the owner's account.
  - The **Check** workflow runs the type check and `npm run verify` on every pull request and push.
  - The **Deploy** workflow puts every push to `main` live on Cloudflare (D2), in about 3 minutes of Actions time.
- **Budget:** GitHub Free gives 2,000 Actions minutes a month for private repos. The engine uses about 20–40 a day, so if minutes run short, run it on weekdays only, or make the repo public. Its content is public on the site anyway, though the engine's prompts and scripts would become visible.

### D18. Free tools: buyer fit over raw demand (2026-12-05)

- **Decision:** Build tools that fit a photo-vault buyer:
  - the calculator-disguise demo;
  - the Photo Privacy Scanner;
  - the encryption crack-time table;
  - the iPhone Privacy Checkup.

  Skip crypto toys (text encryption, hashes, steganography).
- **Why:** Generic tool demand belongs to sites with thousands of links and doesn't install a photo vault. Tools that end where iOS's built-in protection stops make the app the natural next step.

### D19. Engine: twice a day, publishing without review (2026-12-06)

- **Decision (the owner's):** supersedes the cap in D4 and the review rule in D14.
  - The engine runs twice a day, at 01:23 and 13:23 UTC.
  - `ENGINE_AUTOMERGE` is `true`: a page that passes the gate, content guard, build and SEO lint merges, deploys and goes to IndexNow without a person reading it.
  - `ENGINE_NEW_PER_WEEK` is `7`: at most about one new page a day. The other runs refresh a page or skip.
- **Why:** The owner doesn't want to review each pull request and wants the engine working at least twice a day.
- **Why the new-page cap stays at 7, not 14:**
  - The domain is new, and Google's scaled-content policy targets many unreviewed AI pages on a site without a track record.
  - There are only so many distinct intents in this niche; two new pages a day would run into near-duplicates within weeks.
  - Raise it once Search Console shows the pages are indexed and earning impressions.
- **Watch:** the owner's Claude plan limits. Actions minutes stopped being a limit when the repo went public (D20). Spot-check new pages weekly; set `ENGINE_AUTOMERGE` to `false` to go back to review.

### D20. Public repository (2026-12-06)

- **Decision (the owner's):** `SalmanAhmad09/quantum-website` is public. Supersedes "Private GitHub repository" in D17.
- **Why:** Twice-daily engine runs would pass the 2,000 free Actions minutes a private repo gets, and running out stops every workflow, deploys included. Standard runners are free on public repos.
- **Checked before switching:** no tokens, keys or `.env` files anywhere in the history; no personal details in files; no `pull_request_target`, `workflow_run` or `issue_comment` triggers. Fork pull requests run without secrets, and first-time contributors' runs need the owner's approval.
- **Now visible, accepted by the owner:**
  - the owner's commit email;
  - the strategy and research docs;
  - the engine's prompts and rules (the gate doesn't rely on being secret);
  - Actions logs and artifacts, including the engine's discovery report with Search Console queries.

### D21. Always light: the "Daylight" design (2026-12-06)

- **Decision (the owner's):** the site is light, on every device and whatever the visitor's system setting. It replaces the dark aurora design.
  - `color-scheme: light only`, a `color-scheme` meta tag, and no `prefers-color-scheme: dark` rules anywhere.
  - Colour comes from pastel light washes that drift slowly (`.aurora` with a palette class), silk ribbons, and the App Store art's vivid hues as accents: the hero aura, gradient text, tile icons, the screenshot tour.
  - Bands in the middle of a page melt into the white around them (`.aurora.melt`); reading pages use `.page-wash` headers, with the wash running under the clear header as on every other page.
  - The App Store art is the main picture on the feature, security, features and pricing pages (polish pass 2, 2026-12-06). Beside a heading it is cut just below its own headline (`src/assets/store/device/`, made by `npm run assets:import`), so two headlines never compete. Sepia in-app captures stay only where a section shows one specific screen (Settings, the covers, Disguise, the passcode).
  - The home page is short and visual: a headline, one line, the demo, then the App Store screenshots and short sections. Detail lives on the feature and security pages.
  - Social images (`/og/*.png`) are light too.
- **Why:** The owner wanted a brighter, more premium look in the style of apple.com, built around the new App Store screenshots.
- **Kept:**
  - The official App Store badge, unmodified, once per page.
  - Generic phone frames, never a drawn iPhone.
  - The accuracy rules: the 05 screenshot ("No government can break in") stays off the site's own pages. It isn't one of the owner's approved bold lines in BRIEF §2. The press kit still offers the full App Store set as files.
  - Lighthouse targets (BRIEF §8). Don't fade the hero's headline in; it is the largest paint.
