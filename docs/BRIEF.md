# Project brief: the Quantum web growth engine

*Rewritten on 2026-12-05 from the owner's original request (kept at the bottom). Every session works from this brief. If something here conflicts with a later decision in `docs/DECISIONS.md`, the decision wins.*

---

## 1. Mission

Build and run the website that turns search demand into installs of **Secret Photo Vault: Quantum** (App Store id `6837414279`). Every page, feature and dollar is judged by one question:

> **Does this increase App Store installs, and the purchases they lead to?**

Traffic that cannot plausibly become an iPhone install (vanity traffic) is worth little. Traffic from people with a real privacy problem on an iPhone or iPad is worth a lot.

## 2. The product we are selling (facts only, never embellished)

- **Names.** On the App Store it is "Secret Photo Vault: Quantum". Under the icon and in the app it is "Quantum". **"QVault" is an internal working name and must never appear anywhere a visitor can read it** (pages, titles, alt text, URLs, structured data, OG images, llms.txt).
- **What it is.** An encrypted vault for photos, videos, documents and notes that lives only on the device. iPhone and iPad, iOS/iPadOS 26 or later. English. First released 2026-11-21; the current version is 2.1. (Version 1.0 was a hard paywall with a 7-day free trial; 2.1 made the app free with a limit. The site describes 2.1.)
- **What it does.**
  - Every file is sealed with AES-256-GCM under a key of its own.
  - Keys come from the passcode (PBKDF2-SHA256, 600,000 rounds) combined with a secret held in this device's Keychain.
  - Names, folders and thumbnails are encrypted too.
  - Break-in records are sealed with post-quantum X-Wing (ML-KEM-768 + X25519).
- **Disguise.** It opens as a real, working calculator; typing the passcode and pressing = opens the vault. Other covers: notebook, weather, unit converter. Original alternate Home Screen icons.
- **Decoy vault.** A second passcode opens a harmless decoy. Eight fixed key slots mean the file never reveals how many vaults exist.
- **Break-in alerts.** Optional: from the 2nd wrong passcode in a row, each attempt is logged with its time and, if on, a front-camera photo of whoever is trying. Optional erase after 10 wrong tries.
- **Everyday features.** Private camera and document scanner. Encrypted video streaming with scrubbing and speed control. Folders, favourites, search and sort. It offers to remove originals from Photos after import. Auto-lock, and flip face-down to lock. Export originals at any time to Files, Photos or anywhere ("Never locked in").
- **Privacy.** No account, no cloud, no ads, no tracking. No server ever holds your files, and photos and files are never uploaded. Works offline.
  - **Usage statistics (from 2.1).** The app sends anonymous usage statistics through PostHog: which setup screens were reached, what the purchase screen showed and what was done on it, what the App Store says is owned, and that an import happened (a rough count). Each event carries a random ID made on that install, the app version, device model, iOS version, language and App Store country.
  - **Never sent:** anything inside a vault (files, names, notes, thumbnails, folders), passcodes or wrong attempts, whether a decoy exists, which vault was opened, break-in photos, or the cover or icon in use.
  - **Consent.** In the EEA the app asks for consent during setup. The choice is in Settings › About.
  - **App Store privacy label.** No longer "Data Not Collected". It lists Purchases (purchase history) and Usage Data (product interaction, other usage data), used for analytics, **not linked to you** and **not used to track you**. Never write "Data Not Collected" or "collects nothing".
- **Deliberate trade-offs.** These are features, explained honestly:
  - No Face ID; a 4-digit PIN.
  - No passcode reset and no backdoor.
  - A vault cannot be restored onto another device; to move, export and re-import.
- **Price.** Free with a limit. Quantum is free to download and use. Without Quantum Pro a vault holds 10 items (photos, videos, files and notes; folders and Recently Deleted don't count; every vault, a decoy too, is counted by itself). Every protection is included free: encryption, decoy vault, break-in photos, disguise. Quantum Pro does one thing: it removes the limit.
  - **Quantum Pro prices** (US; they vary by country): $1.99 a month, $19.99 a year, or $39.99 once (Lifetime). **No free trial on any plan.** Yearly works out to about $1.67 a month, about 16% less than paying monthly ($19.99 against $23.88); state no other savings figure. Lifetime costs about the same as two years of Yearly.
  - **Purchase screen.** It is not part of setup. It appears once after the first import, when you add to a full vault, and in Settings › Quantum Pro. It can always be closed ("Continue with Quantum Free").
  - The website states the limit and the prices plainly. Never write "unlimited free" or "free forever". Visitors who install expecting no limit and meet one hurt ratings.
  - *History: until 2.1 (version 1.0) the app was a hard paywall with no free version: $4.99/month with a 7-day free trial, or $19.99 lifetime.*
- **Verified app details** (checked in the app's source code, support page and privacy policy on 2026-12-05; safe to state):
  - **Passcode.** 4 digits, chosen at setup. Changed in Settings › Lock › Change passcode. Settings opens from the gear button at the top of the vault.
  - **Settings layout.** Lock (Change passcode; Auto-lock: Immediately, 15 seconds, 1 minute, 5 minutes; Flip face-down to lock). Protection (Decoy vault, Break-in alerts, Disguise). Your data (Export; Recently Deleted, erased after 30 days, tap an item for Put back or Erase now). Erase (Erase after 10 failed attempts; Erase… → Erase this vault or Erase everything). About (Security, Haptics, Help, Privacy policy, Terms of use, Version).
  - **Getting in through a cover.** In the calculator, a 4-digit number entered on its own and followed by = is tried as the passcode; a wrong one counts as a failed attempt. In the notebook, weather and unit-converter covers, the search box does the same, and a wrong code just shows no results. Holding the calculator's display (or a cover's title) for one second shows the lock screen. The calculator has a scientific mode (the mode key).
  - **Disguise screen.** App icons: Quantum, Light, Neon, Stealth. Cover icons: Calc, Notebook, Forecast, Tools (picking one switches its cover on). Opens as: Calculator, Notes app, Weather app, Unit converter (at most one). Home Screen name via Shortcuts. The app also suggests iOS's own "Require Face ID, then Hide and Require Face ID".
  - **Wrong passcodes, counted in a row (a correct passcode resets the count).** The 1st is not logged. From the 2nd, each attempt is logged with date, time and attempt number, plus a front-camera photo if "Take a photo" is on and camera access is allowed. After the 3rd and 4th the lock screen shows tries left. Waits: 30 s after the 5th, 1 min after the 6th, 5 min after the 7th, 15 min after the 8th, 1 hour after the 9th and later. After the 10th, everything is erased if "Erase after 10 failed attempts" is on (it removes every vault on the device, decoys included).
  - **Break-in log.** Keeps the 15 most recent records. When a photo is taken the lock screen says "Photo taken". Records are written while locked, sealed to each vault's public key with X-Wing, and every vault on the device (decoy included) gets its own copy. Nothing is sent anywhere; there are no push alerts.
  - **Decoy.** Settings › Protection › Decoy vault › Create decoy vault; the decoy passcode must differ from the main one. From the main vault you can change the decoy's passcode or remove the decoy (which deletes its contents, after a confirmation). Eight key slots always; empty ones hold random bytes and a throwaway public key; indexes are padded in 16 KiB steps so a small decoy and an empty slot are the same size.
  - **Device secret.** A 256-bit key in the Keychain, accessible only when unlocked, this device only: never synced by iCloud Keychain and never restored onto another device.
  - **Backups (verified 2026-12-05 in KeyStore.swift).** The vault lives in the app's Application Support folder and is *not* excluded from backups. Quantum itself never syncs or uploads anything, but with iCloud Backup (or a computer backup) on, the backup holds the vault's encrypted files. No other device can open them, because the device secret never leaves the iPhone. So never write "nothing goes to iCloud" or "never leaves your device"; write "never syncs or uploads" or "stays out of iCloud Photos".
  - **Subscription ends.** Nothing is locked, hidden or deleted. The vault opens as before and everything in it can be viewed, edited, exported and deleted; only adding new items is held back while the vault is over the free limit. (The "Export my files" button that 1.0 showed on the purchase screen no longer exists; don't mention it.)
  - **Private camera.** Photos and videos shot with Quantum's camera go straight into the vault and never touch the photo library (verified in ImportFlow.swift).
  - **Forgot? / moving devices.** "Forgot?" sits at the bottom of the lock screen and opens a "No reset" sheet with "Erase everything" (after a confirmation). A vault restored or transferred onto a different device shows "Made on another device": no passcode works there, and the user can erase the locked copy and start a new vault. Deleting the app deletes the vault.
  - **Purchases.** Restore: on the purchase screen and in Settings › Quantum Pro, with the same Apple Account. A running subscription shows "Manage subscription" in Settings › Quantum Pro. Cancel: iPhone Settings app › your name › Subscriptions › Quantum. Refunds: Apple, at reportaproblem.apple.com. Quantum Pro works on every device signed in to the same Apple Account, but each device has its own vault.
  - **Library access.** Items are chosen with the system photo picker, which doesn't give the app access to the library. Photos access is requested only to delete originals after import or to save exports back to Photos. The microphone is used only to record sound in in-vault videos.
  - **Viewing.** Photos are decrypted in memory; videos stream from the encrypted file. Built on Apple's CryptoKit.
- **Wording rules** (from the app's own review notes):
  - Say "AES-256", "post-quantum key encapsulation (ML-KEM)", "encrypted on your device".
  - Never say "unbreakable", "unhackable", "quantum-proof", "military-grade", or "100% secure".
  - The bold lines the owner chose are allowed, with their facts on record: "No one can get in. Except you.", "World's strongest encryption", 10⁷⁷ possible keys, 10⁵¹ years to crack, 0 times cracked.
  - **Never invent** ratings, reviews, user counts, press quotes or awards.

## 3. What success means

| Level | Metric | Where it is measured |
|---|---|---|
| North star | Installs from the web, then purchases | App Store Connect › App Analytics › Acquisition: Web Referrer + campaign links (`ct=` per page type) |
| Conversion | Click-through to the App Store per page (target ≥ 4% on guides, ≥ 12% on feature and comparison pages) | Privacy-friendly analytics, outbound-click events |
| Reach | Indexed pages, impressions, clicks, average position | Google Search Console, Bing Webmaster Tools |
| AI reach | Mentions or citations of Quantum in ChatGPT, Perplexity, Claude, Gemini and Google AI answers for ~30 tracked prompts | Weekly AI-visibility check |
| Quality | Core Web Vitals green on mobile; zero factual errors reported; zero manual actions | CrUX / PageSpeed, issue log |

Honest timeline for a brand-new domain:
- **Weeks 0–4:** indexing.
- **Months 1–3:** first long-tail rankings and AI citations.
- **Months 4–9:** compounding.

Free tools and comparison pages carry the early months.

## 4. Non-negotiables

1. **Helpful first.** Every page fully solves the searcher's problem even if they never install, the same rule as the owner's TikTok explainers ("they should teach something even to someone who never downloads the app"). The app is offered where it is genuinely the better fix, never forced.
2. **True and checkable.**
   - Every factual claim about iOS has a source (preferably Apple Support), and every claim about a competitor is verifiable.
   - Every guide states the iOS version it was checked on.
   - Each page has a visible "Last updated" date and a changelog.
3. **Premium.**
   - The site looks and moves like the App Store screenshots: luminous colour gradients, glass call-outs, real captures of the app in titanium-style device frames, bold white headlines with one tinted phrase, and the violet→cyan Q.
   - Motion is smooth, purposeful and respects `prefers-reduced-motion`.
4. **Fast.** Static HTML, near-zero JavaScript by default. Mobile LCP < 2.0 s, CLS < 0.05, INP < 150 ms. No layout shift from banners or fonts.
5. **Private by design.** The site of a privacy app collects nothing it does not need: no cookies, no ad pixels, no third-party fonts or scripts that leak visitors' IPs. Free tools run 100% in the browser, and we say so.
6. **Accessible.** WCAG 2.2 AA. Every animation is decorative, and the content stays readable without it.
7. **Lean spending.** Pay only for what clearly moves installs: the domain, and API/model usage for the daily engine if the owner's Claude plan can't run it. Everything else runs on free tiers until the numbers justify more.
8. **Search-engine policy safe.**
   - No scaled thin pages, doorway pages, fake freshness or keyword stuffing.
   - AI-assisted writing is fine; unhelpful writing is not.
   - Publishing velocity stays at a level where every page gets a real research and fact-check pass.

## 5. Who we are writing for

| Segment | What they search | What they need | Best page type |
|---|---|---|---|
| **Hiders** (largest) | how to hide photos on iPhone, hidden album, secret photo app, calculator vault | Hide private photos/videos from partners, family, kids, friends who borrow the phone | How-to guide → feature page |
| **Protectors** | where to keep passport/ID photos, secure documents on iPhone | Keep sensitive documents and screenshots away from the camera roll and its search | Guide + checklist |
| **Switchers** | best photo vault app, Keepsafe alternative, is Private Photo Vault safe | Escape ads, subscriptions and data-loss fears; want real encryption | Comparison / alternative pages |
| **Fixers** | vault app lost photos, move vault to new phone, forgot vault password | Solve a problem with another app or iOS | Troubleshooting guide |
| **Security-minded** | is iCloud safe for private photos, AES-256, post-quantum encryption | Understand the tech and trust it | Explainer + security page + free tools |
| **Tool users** | password generator, remove location from photo, encrypt text | A quick job done safely | Free tool with a natural bridge to the app |

## 6. Scope: what we build

**A. Site and conversion system**
- Home page plus intent-matched feature pages: calculator vault, decoy vault, break-in alerts, encryption/security, pricing.
- Download page: device-aware; QR code on desktop; honest note for Android visitors.
- About, Press kit, Support/FAQ, Privacy, Terms.
- Conversion parts:
  - Safari Smart App Banner on every page.
  - A sticky mobile CTA that never covers content.
  - In-article CTA cards matched to the article's problem.
  - Official Apple badge.
  - Per-placement campaign tokens (`ct`), plus custom product pages (`ppid`) once the owner creates them.

**B. Content engine**
- Guides: how-to and troubleshooting.
- Learn: explainers and glossary.
- Compare: best-of lists, alternatives, head-to-heads, plus "is X safe?" pages that stick to verifiable facts.
- Hub-and-spoke clusters with deliberate internal links.
- Every article has an answer-first summary, steps with exact iOS paths, an FAQ, sources, a date and an author.

**C. Free tools (client-side, private, linkable)**
- First picks:
  - photo metadata/location remover
  - password and passphrase generator
  - password strength and breach check (k-anonymity)
  - text/file encryption
  - an "AES-256 crack-time" visualiser
- Final list and order come from the research.

**D. AI search (GEO)**
- Allow AI search crawlers, and make sure the Cloudflare zone does not block them by default.
- llms.txt, clean semantic HTML, structured data (Organization, MobileApplication, Article, Breadcrumb, FAQ).
- Quotable facts and comparison tables.
- Bing Webmaster Tools + IndexNow (ChatGPT and Copilot draw on Bing).
- Presence on third-party lists, Reddit and AlternativeTo.

**E. Daily engine (automation)**
- Every day, the engine:
  1. pulls search data (Search Console, Bing, autocomplete)
  2. finds queries we are not capturing, or pages slipping or ranking 8–20
  3. picks the best opportunity
  4. researches it live
  5. writes or refreshes one page to the style guide
  6. fact-checks it with a second, adversarial pass
  7. validates (schema, links, SEO lint, build)
  8. publishes
  9. pings IndexNow
  10. logs what it did
- A weekly report summarises traffic, rankings, AI visibility and installs.

**F. Measurement**
- Search Console (Google), Bing Webmaster Tools.
- Cookieless analytics with outbound-click events.
- App Store Connect campaign reports.
- Weekly AI-visibility snapshot.

**G. Off-site growth** (owner-assisted; we prepare everything)
- Launch posts (Product Hunt, Show HN for the open-source tools).
- AlternativeTo listing.
- Outreach to authors of "best photo vault app" lists.
- Reddit participation within each sub's rules.
- Press kit for journalists.

## 7. Order of work (highest impact first)

1. Foundation, so nothing has to be redone later:
   - domain decision
   - site architecture
   - design system
   - conversion components
   - analytics and attribution
   - SEO/GEO plumbing
2. Money pages: home, feature pages, pricing, comparisons and alternatives. These convert best and AI assistants cite them.
3. Linkable free tools: they earn the links a new domain needs.
4. Cornerstone guides for the biggest problem clusters, written to the highest standard by hand.
5. Daily engine: automated discovery → writing → verification → publishing, with guardrails.
6. Launch tasks for the owner: buy the domain, Cloudflare, Search Console, Bing, App Store campaign token, custom product pages.
7. Off-site growth and iteration on what the data shows.

## 8. Definition of done (per page type)

- **Any page:**
  - unique title (≤ 60 characters) and meta description (≤ 155)
  - one H1; canonical URL; OG image; breadcrumbs; structured data
  - at least 3 contextual internal links in and out
  - a campaign-tagged App Store link where relevant
  - passes the SEO lint and the build
  - Lighthouse mobile ≥ 95 performance and 100 SEO/accessibility where achievable
- **Guide:**
  - answer in the first 2 sentences
  - steps verified against Apple Support for the current iOS version
  - "checked on iOS X" line
  - the native/free fix first, then the app only where it genuinely solves more
  - FAQ from real "People also ask" questions; sources listed
- **Comparison:** facts dated and sourced; a fair verdict per use case, not "Quantum wins everything".
- **Tool:**
  - runs offline in the browser, with no network calls except the documented k-anonymity breach check
  - explains how it works and its limits
  - has an accessible UI and a crawlable explainer below the tool

## 9. How we work across sessions

- `CLAUDE.md`: how to work in this repo (read first, every session).
- `docs/PROGRESS.md`: the living checklist and log. Tick items, add dated notes, and keep "Next up" current.
- `docs/DECISIONS.md`: fixed decisions and why. Don't re-litigate them.
- `docs/OWNER-TASKS.md`: what only the owner can do, with exact steps and status.
- `docs/STRATEGY.md`: the plan (SEO, GEO, CRO, content, tools, automation, budget).
- `docs/reports/` and `docs/research_notes/`: the research behind the plan.
- `src/` (articles in `src/content/`): the site.
- The daily engine: `docs/engine/README.md` explains it. The code is in `scripts/engine/`, `.claude/skills/content-engine/` and `.github/workflows/content-engine.yml`.

---

## The owner's original request (2026-12-05, verbatim)

> There is an app with the directory called QVault under iOS Projects directory under Desktop. I want to set up a website for this app that can generate traffic and views from google searches, capture them and direct them to my website and then to my app store to download the app. It would automatically run everyday, find new google searches that it is not capturing, create a. guide or an article to capture them and push them to the website.
> This website project will also live under the iOS Projects directory. I want the website to be extremely highly converting, make the user want to download the app, the guides should actually help the user and the articles too and they should capture google searches.
> Come up with a comprehensive plan with deep research how to set everything up, what should everything be. The website should be extremely polished, very professional, eye catching etc. Maybe if some encryption tools or some other tools that we can offer for free would also derive traffic to the website and we can add them too.
> I want to only spend money where it will help make the website really good.
> Let me know if there is something you need from me. Also tell me the steps I need to do and help me do them too. Record the progress etc so that we can do this across multiple sessions.
> Before doing anything make the prompt much much better, understand the goal of increasing installs on the app and do anything and everything to achieve that goal. Do high impact stuff first etc. Use best practices to do everything.
> Github can be used of my account to set the repo up and push everything to remote etc. This will be the worlds greatest SEO project with the best success in the world.
> Do research on competitors, take inspiration from them, improve upon them, make this even better than anything else out there. Maybe even target AI search engines like openAI and anthropic too etc. Think deep. The website should look super premium, smooth animations etc. Make everything as close to perfect as possible, take as long as you need.
