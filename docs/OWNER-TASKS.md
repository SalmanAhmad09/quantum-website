# Owner tasks

These steps need your accounts, money or judgment. Everything else is in the repo. Do them roughly in this order: each one unlocks the next. When one is done, tick it here, or tell Claude in a session and it will update this file and wire in any values (IDs, tokens).

| # | Task | Time | Cost | Status |
|---|---|---|---|---|
| 1 | [Buy the domain](#1-buy-the-domain) | 10 min | about $14/year | ☑ |
| 2 | [Deploy on Cloudflare](#2-deploy-on-cloudflare) | 15 min | free | ☑ |
| 3 | [Keep AI crawlers allowed](#3-keep-ai-crawlers-allowed) | 2 min | free | ☑ |
| 4 | [Forward support@ email](#4-forward-support-email) | 5 min | free | ☑ |
| 5 | [Google Search Console](#5-google-search-console) | 20 min | free | ☑ |
| 6 | [Bing Webmaster Tools and IndexNow](#6-bing-webmaster-tools-and-indexnow) | 10 min | free | ☑ |
| 7 | [Turn on the content engine](#7-turn-on-the-content-engine) | 5 min | your Claude plan | ☑ |
| 8 | [Choose analytics](#8-choose-analytics) | 10 min | free (Umami) or $9/mo (Plausible) | ☑ Umami, 2026-12-10 |
| 9 | [App Store campaign links](#9-app-store-campaign-links) | 5 min | free | ☐ |
| 10 | [Custom product pages](#10-custom-product-pages) | 30–60 min each | free | ☐ |
| 11 | [Your author presence](#11-your-author-presence) | 15 min | free | ☐ |
| 12 | [Off-site launch](#12-off-site-launch) | ongoing | free | ☐ |

Then keep up the [routine](#routine). Separately, two [app suggestions](#app-suggestions) came out of building the site.

---

## 1. Buy the domain

**Done on 2026-12-06.** You bought `quantumlock.app` at Cloudflare ([DECISIONS D1](DECISIONS.md)). The site, email address and engine all use it. Make sure **auto-renew** is on under **Domain Registration › Manage Domains**.

## 2. Deploy on Cloudflare

**Done on 2026-12-06.** The site is live at https://quantumlock.app/, and `www` redirects to it. The App Store listing links (sub-step 8) are set on the next app version and go live when you submit it; Support and Marketing URLs can only change with a new version.

GitHub deploys the site: the [Deploy workflow](../.github/workflows/deploy.yml) checks, builds and uploads it to Cloudflare on every change to `main`. Cloudflare's own GitHub app isn't used, because its connect step loops ([DECISIONS D2](DECISIONS.md)).

1. **Create an API token.** In Cloudflare, open **My Profile › API Tokens › Create Token** and choose **Use template** next to **Edit Cloudflare Workers**.
   - **Account Resources:** Include › your account.
   - **Zone Resources:** Include › Specific zone › `quantumlock.app`.
   - Choose **Continue to summary › Create Token** and copy the token. Cloudflare shows it only once.
2. **Copy your Account ID.** It's in the right-hand column of your account home page, and under **Workers & Pages**.
3. **Add both to GitHub.** In the `quantum-website` repository, open **Settings › Secrets and variables › Actions › New repository secret** and add:
   - `CLOUDFLARE_API_TOKEN`: the token
   - `CLOUDFLARE_ACCOUNT_ID`: the account ID

   Never paste either into a file or a chat.
4. **Run the first deploy.** In GitHub, open **Actions › Deploy › Run workflow**. It takes about 3 minutes, and creates the `quantum-website` Worker with a `workers.dev` address you can open.
5. **Connect the domain.** In Cloudflare, open **Workers & Pages › quantum-website › Settings › Domains & Routes › Add › Custom domain**, enter `quantumlock.app` and choose **Add domain**. Cloudflare sets up the DNS record and certificate itself, which takes a few minutes.
6. **Send `www` to the main domain:**
   1. In the domain's **DNS › Records**, add a record: type `AAAA`, name `www`, IPv6 address `100::`, **Proxied**.
   2. In **Rules**, create a redirect rule from the **"Redirect from WWW to root"** template.
7. **Check** that `https://quantumlock.app/` loads and that `https://www.quantumlock.app/guides/` redirects to `https://quantumlock.app/guides/`.
8. Once it loads, open the app in **App Store Connect** and set the links on its listing:
   - **Marketing URL:** `https://quantumlock.app/`
   - **Support URL:** `https://quantumlock.app/support/`
   - **Privacy Policy URL** (under App Privacy): `https://quantumlock.app/privacy/`

   The App Store then links back to the site, which helps people and search engines tie the two together.

From then on, every merge to `main` goes live in about 3 minutes. Watch it under **Actions › Deploy**.

## 3. Keep AI crawlers allowed

**Done on 2026-12-06.** Search, training and agent crawlers are all set to Allow; Bot Preference Sync (managed robots.txt), Bot Fight Mode and AI Labyrinth are off. Keep it that way.

Being readable by ChatGPT, Claude, Perplexity, Copilot and Google's AI is part of the strategy ([DECISIONS D13](DECISIONS.md)). Cloudflare can block these crawlers at the edge, whatever `robots.txt` says. In your domain's dashboard:

1. Set **Block AI bots** (under Security › Bots, or AI Crawl Control) to *do not block*.
2. Make sure **Managed robots.txt** is **off**.
3. Leave **Bot Fight Mode** off.
4. In **AI Crawl Control**, confirm that no crawler is set to block or charge.
5. Open `https://quantumlock.app/robots.txt`. It should start with `# Quantum: everyone may read this site`.

## 4. Forward support@ email

**Done on 2026-12-06,** and tested. The catch-all rule stays disabled. The destination is a school address; switch it to a long-lived personal one before you lose access.

1. Open your domain's **Email › Email Routing** and choose **Get started**.
2. Create the custom address `support@quantumlock.app` and set its destination to your personal inbox.
3. Confirm the verification email. Cloudflare adds the DNS records itself.

Replies go out from your personal address unless you also set up "Send mail as" in your mail app.

## 5. Google Search Console

**Done on 2026-12-06.** The `quantumlock.app` Domain property is verified by a TXT record in Cloudflare DNS, the sitemap is submitted, and indexing was requested for the three pages below. The engine's service account (`engine` in the Google Cloud project `quantum-engine`, on a personal Google account) has Restricted access, and the `GSC_SERVICE_ACCOUNT_JSON` secret and `GSC_PROPERTY` variable are set. Search data starts appearing two to three days after verification; the first engine run (step 7) shows whether discovery reads it.

**The property**

1. Open **search.google.com/search-console › Add property › Domain** and enter `quantumlock.app`.
2. Copy the TXT record it shows.
3. In Cloudflare **DNS**, add the record: type `TXT`, name `@`.
4. Back in Search Console, choose **Verify**.
5. In **Sitemaps**, submit the full address, `https://quantumlock.app/sitemap.xml`. A Domain property rejects a bare `sitemap.xml`.
6. Use **URL Inspection** on the home page, `/features/calculator-vault/` and `/guides/hide-photos-on-iphone/`, and choose **Request indexing** for each.

**Read access for the engine.** The engine uses this to find searches the site shows up for but doesn't answer yet. Use a personal Google account. School and work accounts often block key creation.

1. Open **console.cloud.google.com** and create a project, e.g. `quantum-engine`. If it doesn't appear in the project picker, check the notifications bell, or create it from **Manage resources**.
2. In **APIs & Services › Library**, enable **Google Search Console API**.
3. In **IAM & Admin › Service Accounts**, choose **Create service account**. Name it `engine`, skip the roles and choose **Done**.
4. Open the account, then **Keys › Add key › Create new key › JSON**. A file downloads.
5. In Search Console, open **Settings › Users and permissions › Add user**. Paste the service account's email (it ends in `iam.gserviceaccount.com`) and choose **Restricted**.
6. On GitHub, open the repository's **Settings › Secrets and variables › Actions**:
   1. On the **Secrets** tab, choose **New repository secret**. Name it `GSC_SERVICE_ACCOUNT_JSON` and paste the whole file.
   2. On the **Variables** tab, choose **New repository variable**. Name it `GSC_PROPERTY` with the value `sc-domain:quantumlock.app`.
7. Delete the downloaded key file.

## 6. Bing Webmaster Tools and IndexNow

**Done on 2026-12-06.** The site was imported from Search Console, the sitemap is submitted, the `BING_WEBMASTER_API_KEY` secret is set, and Notify search engines sent all 29 URLs (IndexNow answered HTTP 202).

Bing feeds Microsoft Copilot and is ChatGPT's best-known search partner, so this is the cheapest AI-search work there is.

1. Open **bing.com/webmasters** and sign in. Choose **Import from Google Search Console**; it's the fastest way, so do step 5 first. If you're still on the Welcome page afterwards, refresh it.
2. In **Sitemaps** (in the site's left menu, once the site is added), submit `https://quantumlock.app/sitemap.xml`. The import may bring in no sitemaps if Google hasn't read yours yet.
3. Open **Settings (gear) › API access › API key** and choose **Generate**. Add the key as the repository secret `BING_WEBMASTER_API_KEY`.
4. On GitHub, open **Actions › Notify search engines › Run workflow**. Tick **Submit every URL in the sitemap** and run it. You only do this once, at launch; after that every published change is submitted on its own.

## 7. Turn on the content engine

**Done on 2026-12-06.** The `CLAUDE_CODE_OAUTH_TOKEN` secret is set. The first run read Search Console and Bing (both connected, no data yet) and refreshed the hide-photos guide with the locked-note method (pull request 2, merged). The engine now runs twice a day and publishes without review ([DECISIONS D19](DECISIONS.md)).

1. In Terminal, run:

   ```bash
   claude setup-token
   ```

   Sign in with the Claude account whose plan should pay for the runs (Pro or Max). Copy the token it prints.
2. Add it as the repository secret `CLAUDE_CODE_OAUTH_TOKEN`. Never paste it into a file or a chat.
3. Open **Actions › Content engine › Run workflow** to run it once now.

From then on it runs twice a day (01:23 and 13:23 UTC). Each run publishes at most one page, without review while `ENGINE_AUTOMERGE` is on ([DECISIONS D19](DECISIONS.md)). Settings, pausing and costs are in [engine/README.md](engine/README.md).

## 8. Choose analytics

**Done 2026-12-10:** the owner chose Umami Cloud's free Hobby plan and created the website there. Its Website ID is in `src/config/analytics.ts`. The dashboard is at cloud.umami.is (the owner's account).

The site measures App Store taps (`appstore_click`) by page and placement. That's how you'll see which pages sell.

- **Recommended:** Umami Cloud's free Hobby plan (100,000 events a month).
  1. Sign up at **umami.is**.
  2. Add the website `quantumlock.app`.
  3. Copy its **Website ID** and give it to Claude.
- **Alternative:** Plausible, $9 a month after a trial. It has a nicer dashboard and automatic outbound-link tracking.

Claude then sets the provider in `src/config/analytics.ts`. The script and events go through the site's own `/a/` proxy, so visitors' browsers only ever talk to quantumlock.app, and the provider sees a shortened IP address, never the full one ([DECISIONS D8](DECISIONS.md)). The Privacy page updates itself to name the provider.

You don't need Cloudflare Web Analytics: the Cloudflare dashboard already shows traffic without any script.

## 9. App Store campaign links

Campaign tokens let App Store Connect show installs, trials and proceeds by page type and placement.

1. In **App Store Connect**, open **Analytics › Acquisition › Campaigns** and choose **Generate a campaign link**.
2. The link contains `pt=` followed by a number. That number is your provider token. Give it to Claude, or paste it into `APP.providerToken` in `src/config/site.ts`.
3. A week after launch, check **Acquisition › Campaigns**. Each `w-…` token appears once it has 5 downloads.

## 10. Custom product pages

When a visitor taps from a passport guide, the App Store should open on screenshots about documents, not the generic page. Apple reports custom pages convert 2.5 points better on average.

1. In **App Store Connect**, open the app's **Custom Product Pages › Create**. Choose screenshots and promotional text for the theme and submit them for review.
2. After approval, copy the page's ID (the `ppid` value in its link) into `APP.customProductPages` in `src/config/site.ts`, or give it to Claude.
3. Start with these three, the biggest content clusters:

   | Key | Theme | Pages that use it |
   |---|---|---|
   | `calculator` | Looks like a calculator | Calculator vault feature page, calculator-vault guides, the demo |
   | `documents` | Passports, IDs and documents | Passport and ID guides |
   | `switchers` | Switching from another vault; no account, export anytime | Comparisons, alternatives, recovery and new-iPhone guides |

4. Later, add `photos`, `decoy`, `breakins` and `encryption`.

Claude can produce matched screenshot sets with the `app-store-media` skill.

## 11. Your author presence

Google expects a real person behind advice pages, and assistants learn who a developer is from consistent profiles. Send Claude:

- a photo (square, at least 400 px);
- a 2–3 sentence bio (what you build, why privacy);
- the public profiles you want linked (TikTok, YouTube, X, LinkedIn, GitHub).

They go on the About page and in structured data.

## 12. Off-site launch

Mentions on other sites drive AI recommendations more than anything on our own pages. In order of payoff:

1. **AlternativeTo.** List Quantum as an alternative to Keepsafe and Private Photo Vault. AlternativeTo shows up for 6 of 9 core searches.
2. **YouTube Shorts.** Post your TikTok explainers, each linking to its matching guide. YouTube mentions correlate strongly with AI visibility.
3. **Reddit.** Answer real questions in r/iphone, r/ios and r/privacy as yourself, say you're the developer, and follow each subreddit's self-promotion rules. Never post AI-written answers.
4. **Product Hunt.** Launch on a Tuesday–Thursday. Prepare a gallery, a first comment from you and a launch-day offer code if you want one.
5. **List authors.** Ask authors of recent "best photo vault app" lists to consider Quantum, e.g. Digital Edge's list of 2026-11-18. Send facts and a promo code. Never pay for placement.

## Routine

- **Daily, about 15 minutes.** Review the engine's pull request.
  - Read the page in the pull request: **Files changed › ⋯ › View file** shows it as written.
  - Check its fact table.
  - Try any iOS steps on your iPhone.
  - Merge it, or comment and close.
  - If you checked a page yourself, add `reviewedBy: "Your Name"` to its front matter before merging.
- **When Apple ships an iOS update** (27.3 is expected in mid-December):
  1. Update `IOS.current` (and `IOS.major` for a major version) in `src/config/site.ts`.
  2. The engine starts flagging pages for a re-check.
- **When the app changes** (price, features, version): update `APP` in `src/config/site.ts` and BRIEF §2 the same day. The site must never promise what the app doesn't do.
- **Monthly**, about 30 minutes:
  - Search Console: indexed pages and top queries.
  - Bing Webmaster Tools: AI performance.
  - App Store Connect: campaigns, including download-to-paid.
  - Then tell Claude what you saw; it adjusts the backlog.

## App suggestions

Two things in the iOS app worth a decision. The site's copy already matches today's behaviour.

1. **iCloud Backup.**
   - **Today:** The vault folder (Application Support) isn't excluded from device backups. An iCloud Backup therefore holds the encrypted vault. Restoring that backup to the *same* iPhone should bring the vault back, because Apple restores `ThisDeviceOnly` Keychain items only to the device they came from; worth testing once. A *different* iPhone gets files it can never open.
   - **Option A:** keep it, and say "restore on the same iPhone only" in the app's help.
   - **Option B:** set `isExcludedFromBackup` on the vault folder. That saves users' iCloud space and lets the site say the vault stays out of iCloud entirely, but it gives up the same-device restore.
2. **Calculator attempts.** A 4-digit entry followed by `=` that isn't a passcode counts as a failed attempt toward "erase after 10". Someone using the disguise as a real calculator could, in principle, run that count up. Consider counting only entries made after the calculator has been idle, resetting the count after a successful unlock (if it doesn't already), or a warning before the final attempts.
