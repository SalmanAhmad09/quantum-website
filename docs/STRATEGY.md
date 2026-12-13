# Strategy

The plan for turning search and AI-answer traffic into installs of **Secret Photo Vault: Quantum**. The research behind it, with sources, is in [reports/Quantum website SEO strategy.md](reports/Quantum%20website%20SEO%20strategy.md). Product facts are in [BRIEF.md](BRIEF.md), and the rules for writing are in [CONTENT-STYLE.md](CONTENT-STYLE.md).

## How we win

Apple and the big publishers own the head terms ("how to hide photos on iPhone"). The templated 2026 vault sites own volume: one rival publishes 7,692 URLs and has 80 ratings. Neither publishes evidence. We take the long tail of specific needs and vault problems, where Google currently answers with forum threads, recovery-software vendors and guides written for iOS 16–18. We win it with what nobody else ships:

- steps checked against Apple's documentation for the current iOS (27.2), with the version stamped on the page;
- exact cryptography instead of "military-grade";
- dated tests and sourced numbers;
- prices shown before the tap;
- the app's trade-offs stated before a reviewer finds them: a 4-digit PIN instead of Face ID, no passcode reset, and moving to a new iPhone only by export and re-import.

The same evidence wins AI answers. In 2026 research, whether a page gets retrieved explained about 32% of AI citations; the page's own properties explained under 3%. So the order of work is:

1. Get indexed by Google and Bing, and keep crawlers open.
2. Make facts quotable and sourced.
3. Build brand mentions off the site.

## The funnel

1. **The search.** Someone searches a hide-or-lock question, or asks an assistant.
2. **The page.** Our page answers it in the first two sentences and solves it with the free iOS method first.
3. **The pitch.** Then it says exactly where Quantum does more, in one contextual card after the free method and one end card. Never more than two per article.
4. **The tap.** The App Store link carries the price ("Free for your first 10 items. Unlimited from $1.99 a month, or $39.99 once"), a campaign token for the page type and placement, and later a custom product page matched to the section.
5. **The install.** The App Store opens on a page that matches the promise. From version 2.1 the app is free for the first 10 items in a vault, and Quantum Pro removes the limit. We state the limit and the prices before the tap, so nobody installs expecting unlimited free storage.

Desktop visitors get a QR code. Android visitors get the full guide and a plain "for iPhone and iPad" line, with no badge as the main ask.

## Who we write for

See [BRIEF §5](BRIEF.md). In short:

- **Hiders** (the largest group) → how-to guides.
- **Protectors** (passports, IDs) → guides and checklists.
- **Switchers** (Keepsafe and Private Photo Vault users) → comparisons and alternatives.
- **Fixers** (lost or locked vaults, new phones) → troubleshooting.
- **The security-minded** → explainers and the security page.
- **Tool users** → free tools.

Searchers say *hide* and *lock*, not *encrypt*. Titles use their words, and encryption is the reason to trust the answer, not the hook.

## Content

- **One intent per page.** No doorway pages, no page per device or city, and no machine-translated locales. US English first.
- **Priorities.** From the 50-page plan, highest scores first:
  1. Calculator vaults
  2. Photo vault recovery
  3. Passports on iPhone
  4. Locking photos (iOS 27)
  5. "Is a photo vault app safe?"
  6. Keepsafe and Private Photo Vault alternatives
  7. Can the Hidden album have its own passcode?
  8. Intruder selfies
  9. Forgotten passcodes, new iPhones, broken apps, backups
  10. Decoy vaults
  11. iOS 27's Identity Documents album

  The three hub pages (hide photos, the Hidden album, lock apps) are anchors that link the tail together.
- **Built.** 11 articles: 6 guides, 3 explainers and 2 comparisons. The rest are queued in [engine/BACKLOG.md](engine/BACKLOG.md).
- **Cadence.** At most 4 new pages a week for the first eight weeks, enforced by the engine's weekly cap. Other days go to refreshes. Raise the cap only when Search Console shows most submitted pages indexed.
- **Every page needs something only this site has:** a current-iOS screenshot, a test result or a sourced number. A person checks it before it merges.
- **Off limits:**
  - spying on someone, or detecting someone else's vault;
  - anything framed as hiding from parents;
  - self-ranked "best apps" lists.

  A fair buying guide, with ownership disclosed and evidence for each entry, is fine.
- **Name confusion.** "Secret Photo Vault" is also a rival's name, and "quantum" collides with computing and crypto. Use one entity everywhere: *Secret Photo Vault: Quantum* as the app's name, *Quantum* as its alternate name, the same developer and the same one-line description.

## AI search (GEO)

- **Retrieval first.**
  - Google and Bing indexing.
  - IndexNow pings on every publish (Bing feeds Copilot and is ChatGPT's best-known search partner).
  - Every search and AI crawler allowed, training crawlers included (see [DECISIONS](DECISIONS.md)).
- **Quotable facts.** A two-sentence answer up top, numbers with sources, dated "checked on iOS" stamps.
- **Brand mentions.** Brand mentions correlate with AI visibility. Get them from AlternativeTo, Product Hunt, honest developer participation on Reddit (disclosed, never AI-written), YouTube demos (reuse the owner's TikTok explainers) and inclusion in fresh independent lists.
- **llms.txt** ships because it's cheap. It isn't a lever.

## Free tools

| Tool | Status | Why |
|---|---|---|
| Calculator-disguise demo (home page) | Built | The product in miniature; "calculator vault" draws 1,600 US searches a month |
| Photo Privacy Scanner (EXIF/GPS view and remove) | Built | "metadata viewer" draws 8,100; photos plus privacy fits the buyer |
| Encryption crack-time table | Built | Linkable reference; hosts the honest post-quantum explainer |
| iPhone Privacy Checkup | Built | "iphone privacy settings" draws 1,300; no interactive tool ranks for it |
| Crack-time calculator, redesigned (verdict, meter, live attack, charts) | Built 2026-12-13 | Year-stamped "how long to crack a password" demand; linkable |
| Password generator (passwords, passphrases, PINs) | Built 2026-12-13 | "passphrase generator" 8,100; "pin generator" 880; head term 201,000 |
| Password strength checker + leaked-password check | Built 2026-12-13 | "password strength test" 6,600; "how secure is my password" 4,400 |
| Photo blur and redact | Built 2026-12-13 | "blur image" 18,100; "pixelate image" 14,800; "blur face" 5,400; photos fit the buyer |
| Wi-Fi QR code generator | Built 2026-12-13 | Large, privacy-sensitive demand (most generators see your password) |
| Browser privacy test | Built 2026-12-13 | "browser fingerprint test", "what does my browser know about me" |
| HEIC to JPG (with location removed) | Built 2026-12-13 | "heic to jpg" 246,000; native in Safari, libheif WebAssembly in a worker elsewhere |
| Text encryption, hashes, steganography | Skip | Demand without buyers |

All tools run entirely in the browser under a strict Content Security Policy, say so, and explain their limits. One example: Safari strips GPS from photos uploaded on iPhone, so the scanner says that instead of declaring a photo clean.

## Conversion

- **Smart App Banner on every page.** Safari hides it on devices that can't run the app. It carries campaign tokens once the provider token is set.
- **Campaign tokens.** Format `w-<template>-<placement>`, ≤ 30 characters, kept coarse on purpose. Apple hides any campaign with fewer than 5 downloads.
- **Custom product pages.** Start with three: calculator disguise, private documents, switchers.
- **The free limit and the price beside every main call to action.** "Free for your first 10 items. Unlimited from $1.99 a month, or $39.99 once." (The earlier note that $19.99 lifetime undercut every rival's one-time price was about version 1.0 and has not been re-checked at $39.99; don't claim it.)
- **No invented social proof.** Stars appear only after 20 genuine ratings. Until then, use proof a reader can check: the security page, the privacy label, the developer's name, release notes.
- **Speed is conversion.** Static HTML, near-zero JavaScript. Targets: mobile LCP < 2.0 s, CLS < 0.05, INP < 150 ms.

## Measurement

| Question | Where |
|---|---|
| Are pages indexed and shown? | Search Console, Bing Webmaster Tools (both feed the engine) |
| Do assistants cite us? | Bing's AI performance report, Search Console's generative-AI report, a monthly hand check of ~30 prompts |
| Do visitors tap through? | `appstore_click` events in cookieless analytics (provider not chosen yet: [OWNER-TASKS](OWNER-TASKS.md)) |
| Do taps install and pay? | App Store Connect › Acquisition: campaigns by token, download-to-paid, proceeds |

For the first six months, judge the site on leading indicators: indexed pages, impressions, AI citations and clicks per token. Installs become readable once campaigns clear Apple's five-download threshold. App Store Connect undercounts the web by design: taps from Chrome count as App Referrer, not the website.

Targets ([BRIEF §3](BRIEF.md)): click-through to the App Store of at least 4% on guides and at least 12% on feature and comparison pages.

## Automation

Every day the engine finds the most valuable missing or weak page, researches it, drafts or upgrades it and opens a pull request. A person reviews and merges. How it works and how to run it: [engine/README.md](engine/README.md).

## Budget

| Item | Choice | Monthly |
|---|---|---|
| Hosting, builds, DNS, email forwarding | Cloudflare free plan | $0 |
| Domain | quantumlock.app, at cost via Cloudflare | about $1.20 |
| Daily engine | Claude subscription the owner already has; GitHub Actions free minutes | $0 extra |
| Analytics | Umami Cloud Hobby (free) or Plausible ($9) | $0–9 |
| Keyword volumes (optional, later) | DataForSEO pay-as-you-go, $50 minimum deposit | $5–15 |

Spend more only when the data shows a lever: for example, Plausible when the free tier runs out, or DataForSEO once Search Console shows which clusters work.

## Roadmap

| When | Focus |
|---|---|
| **Launch week** | Buy the domain, deploy on Cloudflare, connect Search Console and Bing, submit the sitemap and IndexNow, choose analytics, set the provider token, turn on the engine |
| **Weeks 1–4** | Indexing. Spot-check the engine's published pages weekly. Create the first three custom product pages. List on AlternativeTo. Verify the Smart App Banner and tokens on a real iPhone |
| **Months 2–3** | First long-tail rankings and AI citations. Refresh for iOS 27.3, including the privacy checkup's steps. Product Hunt launch. YouTube versions of the explainers |
| **Months 4–6** | Double down on clusters that earn impressions. Raise the weekly cap if indexing keeps up. Publish a quarterly data study, e.g. privacy labels of the top 50 vault apps |
| **Months 6–12** | Compounding. A/B test the sticky bar and price-forward copy with campaign download-to-paid data. Add custom product pages for decoy and break-in |

Expect 3–6 months to the first long-tail clicks and 6–12 months to meaningful traffic.

## Open questions to test early

1. How live Google results compare with the proxy index the research used.
2. How much brand demand exists, and how badly "Secret Photo Vault" and "quantum" collide.
3. Whether the Smart App Banner's undocumented `affiliate-data` parameter attributes correctly.
4. Whether `ppid` combined with campaign tokens credits both.
5. Whether showing the price costs more taps than it gains in paying customers. Campaign download-to-paid data can answer this within a quarter.
