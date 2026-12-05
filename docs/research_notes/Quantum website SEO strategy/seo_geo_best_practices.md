# SEO and GEO playbook for a new content and free-tools site (quantumphotovault.com), checked 2026-12-05

Evidence labels used throughout: **[PROVEN]** = official platform documentation or statement, or a primary measurement by the platform itself. **[LIKELY]** = large independent studies or expert case studies that agree in direction (mostly correlational). **[SPECULATIVE]** = vendor opinion, a single unverified or secondhand source, or conflicting reports. **[OLD]** = source dated before 2025 and not re-verified in this session, so it may be outdated. Dates in parentheses are publication or effective dates. All Google, OpenAI, Anthropic, Perplexity, Apple and Cloudflare documentation pages cited below were fetched on 2026-12-05 unless marked [OLD].

## 1. Google 2025-2026: core and spam updates, the AI-content stance, and what changed in 2026

### Takeaway
Google ran core updates in March, June and December 2025 and in March, May and November 2026. A December 2026 core update was pre-announced on 24 Nov 2026. There were also an August 2025 spam update and four 2026 spam updates (March, June, August, September). Google published no description of what any 2026 spam update targeted. The policy framework behind all of them dates from March 2024: helpful-content signals were folded into core ranking, and scaled content abuse, site reputation abuse and expired domain abuse became spam policies. As of late 2026 Google's position is that AI-assisted content is acceptable if it is fact-checked and adds value. Generating many low-value pages, including pages written to manipulate AI answers, counts as scaled content abuse. The main 2026 changes:
- FAQ rich results were removed (7 May 2026).
- Google published an official "AI optimization guide" that says AEO/GEO "is still SEO" (15 May 2026).
- Search Console gained a generative-AI performance report (June 2026), with clicks and CTR added on 1 Dec 2026.
- Search Console gained a per-property opt-out for AI features, rolled out worldwide by 31 Aug 2026.

### Cited Findings
**Ranking update timeline [PROVEN]** (Google Search Status Dashboard, Ranking history. End dates are approximate, computed from the listed durations):

| Update | Start | Duration (approx. end) |
|---|---|---|
| March 2025 core update | 13 Mar 2025 | 13d 21h (~27 Mar) |
| June 2025 core update | 30 Jun 2025 | 16d 18h (~17 Jul) |
| August 2025 spam update | 26 Aug 2025 | 26d 15h (~22 Sep) |
| December 2025 core update | 11 Dec 2025 | 18d 2h (~29 Dec) |
| February 2026 Discover update (Discover-only) | 5 Feb 2026 | 21d 17h (~27 Feb) |
| March 2026 spam update | 24 Mar 2026 | 19h 30m |
| March 2026 core update | 27 Mar 2026 | 12d 4h (~8 Apr) |
| May 2026 core update | 21 May 2026 | 11d 21h (~2 Jun) |
| June 2026 spam update | 24 Jun 2026 | 2d 1h |
| August 2026 spam update | 18 Aug 2026 | 2d 16h |
| September 2026 spam update | 24 Sep 2026 | 13d 16h (~8 Oct) |
| November 2026 core update | 10 Nov 2026 | 13d 20h (~24 Nov) |
| December 2026 core update | posted 24 Nov 2026 as an "Information" entry | no start posted at the 5 Dec check |

Source: [Google Search Status Dashboard, Ranking history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history); [Dashboard summary](https://status.search.google.com/summary); [Nov 2026 incident](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc); [Mar 2026 incident](https://status.search.google.com/incidents/7eTbAa2jWdToLkraZj5y); [May 2026 incident](https://status.search.google.com/incidents/wdAXJk6LRRihEjpzEeWE)

- The November 2026 core update applied globally and to all languages. Google said it would announce the start of the December 2026 core update on the day it begins (secondary report). — [Priority Pixels](https://prioritypixels.co.uk/insights/google-november-2026-core-update-finished-december-2026-core-update/); [Search Engine Journal](https://www.searchenginejournal.com/google-november-2026-core-update-complete/598751/)
- [PROVEN] The dashboard has no descriptive text for the March, June, August or September 2026 spam updates. Google did not say what they targeted. — [Dashboard history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [SPECULATIVE] Agency blogs mostly say the 2026 spam updates hit **scaled content abuse** and thin AI-assisted pages. They conflict on whether site reputation abuse was a target. One claims Google confirmed the June and August updates did *not* target link spam or site reputation abuse, but that confirmation is secondhand. — [Clique Studios](https://cliquestudios.com/university/resources/google-june-2026-spam-update); [ALM Corp](https://almcorp.com/google-august-2026-spam-update-guide/); [Orange Monke (Sept 2026)](https://orangemonke.com/blogs/google-september-2026-spam-update/)
- [PROVEN] Core updates "don't target specific sites or individual web pages" and happen "several times a year". Smaller core updates are continuous and "are not announced because they aren't widely noticeable" (section added 9 Dec 2025 per the updates log). Recovery "could take several months", and it may mean "waiting until the next core update". Google advises against "quick fix" changes and says "Deleting content is a last resort." — [Google: core updates](https://developers.google.com/search/updates/core-updates); [Search Central updates log](https://developers.google.com/search/updates)
- [OLD, PROVEN at the time, Mar 2024] The March 2024 core update folded the helpful content system into core ranking. It also introduced the scaled content abuse, expired domain abuse and site reputation abuse spam policies, with site reputation abuse enforced from May 2024. — [Google Search Central blog, Mar 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)

**Current spam-policy definitions [PROVEN]** ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)):
- **Scaled content abuse**: "when many pages are generated for the primary purpose of manipulating search rankings". The listed examples include "Using generative AI tools or other similar tools to generate many pages without adding value for users", scraping feeds or search results, "Stitching or combining content from different web pages without adding value", and "Creating multiple sites with the intent of hiding the scaled nature of the content".
- **Expired domain abuse**: "an expired domain name is purchased and repurposed primarily to manipulate search rankings".
- **Doorway abuse**: "sites or pages are created to rank for specific, similar search queries". The example given is "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy".
- **Site reputation policy**: third-party content published "mainly because of that host's already-established ranking signals". The current text weighs whether content was "created with sufficient input, editorial oversight, or contribution from the host site". This wording appears softer than the Nov 2024 clarification [OLD]. Enforcement was "adjusted in the EEA" on 28 Aug 2026 ([updates log](https://developers.google.com/search/updates)).
- **New in 2026**: a back button hijacking policy (13 Apr 2026). Spam policies now explicitly cover "attempting to manipulate generative AI responses in Google Search" (15 May 2026). Spam reports may be used for manual actions (14 and 23 Apr 2026). — [Updates log](https://developers.google.com/search/updates)

**Google's AI-content stance as of late 2026 [PROVEN]:**
- AI use is not banned. "Generative AI can be particularly useful when researching a topic, and to add structure to original content." The same page warns that using gen-AI "to generate many pages without adding value for users may violate" the scaled content abuse policy. — [Google: Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- Updated 1 Oct 2026 with Search Quality Rater Guidelines material: "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing". This explicitly includes titles, meta descriptions, structured data and image alt text. The page cites QRG sections 4.6.5 (scaled content abuse) and 4.6.6 (main content with "little to no effort, little to no originality, and little to no added value"), and notes rater ratings "don't directly influence ranking". — [Google: Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content); [Updates log, Oct 1 2026](https://developers.google.com/search/updates)
- From the "Who, How, Why" guidance:
  - Who: "We strongly encourage adding accurate authorship information, such as bylines".
  - How: "Is the use of automation, including AI-generation, self-evident to visitors through disclosures or in other ways?"
  - Trust: "trust is most important". Fabricated creator profiles, such as AI headshots or false credentials, are deception that makes a page "untrustworthy to both users and our automated quality systems".
  — [Google: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- The AI optimization guide (15 May 2026) says "optimizing for generative AI search is optimizing for the search experience, and thus still SEO". It also says that creating pages for every query variation to manipulate AI responses violates the scaled content abuse policy. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [Search Central blog, May 2026](https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing)
- [LIKELY, vendor data] Ahrefs (2025) analysed 600k top-20 pages with its own AI detector. 86.5% contained some AI-generated text and 4.6% were fully AI. The correlation between AI share and ranking position was 0.011, which is negligible. Ahrefs' July 2026 follow-up (~150k top-10 pages) found 54.7% of top-ranking pages had less than 20% AI text, and pages under 50% AI held 82.2% of top-3 spots. It also found that heavily AI-flagged pages had lower positions and fewer indexed pages, which it attributes to quality. — [Ahrefs 2025](https://www.ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings); [Ahrefs 2026](https://ahrefs.com/blog/google-doesnt-punish-ai-content/); [eMarketer](https://emarketer.com/content/google-doesn-t-penalize-ai-content-86-5--of-top-pages-use-some-ai--study-finds)

**What changed in 2026 (Google) [PROVEN unless marked]:**
- AI Overviews moved to Gemini 3 as the global default model, and users can now continue from an AI Overview into AI Mode (27 Jan 2026) [LIKELY, press coverage of a Google announcement]. — [9to5Google](https://9to5google.com/2026/01/27/gemini-3-ai-overviews/); [Google blog](https://blog.google/products-and-platforms/products/search/ai-mode-ai-overviews-updates/)
- **Structured data**:
  - Practice problem docs were removed (6 Jan 2026).
  - FAQ rich results stopped showing on 7 May 2026. The deprecation notice went up 8 May and the docs were removed 15 Jun 2026.
  - Earlier removals: Dataset markup became Dataset-Search-only (5 Nov 2025). Book actions, course info, ClaimReview, estimated salary, learning video, special announcement and vehicle listing got deprecation banners on 12 Jun 2025, and five of them had their docs removed on 9 Sep 2025.
  — [Updates log](https://developers.google.com/search/updates)
- **AI optimization guide** (15 May 2026; per coverage, announced at Google I/O 2026). The guide covers "non-commodity content", AEO/GEO "mythbusting" and initial guidance on AI agents. On 15 Jun 2026 Google added that Search doesn't need `llms.txt`. On 2 Dec 2026 the old "AI features and your website" page was redirected into this guide. — [Updates log](https://developers.google.com/search/updates); [SEJ coverage](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/)
- **Search Console reporting**:
  - AI Mode data has been counted in Performance totals since 16 Jun 2025.
  - The "Search Generative AI performance" reports (Search and Discover) launched in June 2026 for a subset of sites, with impressions only.
  - On 1 Dec 2026 Google added clicks, CTR, "AI query groups", "AI impression share", platform properties and property groups.
  - Also on 1 Dec 2026, a `googsrc=ai-uk` URL parameter was added for UK traffic from AI features.
  - AI Overviews and AI Mode are reported combined, not separately.
  — [Search Central blog, Jun 2026](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports); [Updates log](https://developers.google.com/search/updates); [TechRepublic](https://www.techrepublic.com/article/news-google-ai-overviews-ai-mode-click-data/)
- **"Search generative AI control"** in Search Console Settings. It governs inclusion in AI Overviews, AI Mode and Discover generative features.
  - Inclusion "is the default control for all properties".
  - It was rolled out "to all websites worldwide" by 31 Aug 2026.
  - It "isn't used as a ranking or inclusion signal affecting other parts of Search" and "doesn't affect AI training".
  - Exclusion takes effect in about 1-2 days.
  — [Search Console Help](https://support.google.com/webmasters/answer/16908024?hl=en); [9to5Google, Jun 2026](https://9to5google.com/2026/06/02/google-ai-mode-overviews-opt-out/)
- **Preferred sources**: site-owner docs on 30 Jan 2026, all languages on 30 Apr 2026, rolling out to AI Overviews and AI Mode on 27 May 2026. **Analytics**: a page on identifying Search traffic via HTTP `Referer` (12 Nov 2026). **Ranking**: a ranking-principles section, plus pages on generative-AI controls and on "attribution and factuality" in AI features (24 Nov 2026). — [Updates log](https://developers.google.com/search/updates)

### Inferences
- The risk to this project does not come from "AI content" as such. It comes from the daily automated pipeline producing many similar, commodity pages. The 2026 guidance adds three things: fact-check requirements that cover metadata, an explicit ban on query-variation pages aimed at AI answers, and spam reports that can trigger manual actions, which matters in a competitive "photo vault app" niche.
- Leave the Search generative AI control at its default (included). Opting out removes AI Overview and AI Mode exposure and gains nothing in ranking.
- Core updates land about 3-4 times a year and recovery is slow. A quality mistake made in month 1 may take one or two core-update cycles (4-8 months) to undo, so gate quality before publishing rather than relying on cleanup afterwards.

### Gaps
- Google has not said what the 2026 spam updates (Mar, Jun, Aug, Sep) targeted. Third-party claims conflict and cite secondhand "confirmations".
- The December 2026 core update had no start date as of 5 Dec 2026.
- I did not read the QRG PDF (2025/2026 editions) directly. Its AI-content wording here comes from Google's gen-AI guidance page.
- I did not verify whether the site reputation policy wording changed in 2026 relative to Nov 2024, or what the EEA adjustment involves.

## 2. AI Overviews and AI Mode: measured CTR impact and how cited sources are selected

### Takeaway
Every major dataset finds large CTR losses when an AI Overview appears.
- Ahrefs (Dec 2025 data): about 58% lower CTR for position 1.
- Pew (Mar 2025 browsing): users clicked a result in 8% of visits with an AI summary versus 15% without.
- A randomized field experiment (2026): about 38-40% fewer organic clicks.
- Seer (early 2026): CTR on AI-Overview queries partly rebounded.

Being cited inside the AI Overview roughly doubles clicks per impression compared with not being cited, but those pages still trail queries with no AI Overview. Citation selection now correlates much less with classic top-10 rank: Ahrefs found 38% of AIO citations come from the top 10 (Mar 2026), down from about 76% in Jul 2025. Selection runs through retrieval: query fan-out, then grounding on the Search index.

### Cited Findings
**CTR impact:**
- [LIKELY, vendor, 300k keywords, Dec 2023 vs Dec 2025, published 4 Feb 2026] Ahrefs: an AI Overview is associated with a **58% lower average CTR for the top-ranking page**.
  - Position-1 CTR on AIO keywords fell from 0.073 to 0.016. On informational keywords overall it fell from 0.076 to 0.039.
  - The drop is about 50.8% at position 2 and about 19.4% at position 10.
  - Ahrefs' April 2025 run had found 34.5%.
  - Ahrefs labels this a correlation.
  — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)
- [LIKELY, agency client data] Seer Interactive's 2026 update (53 brands, 5.47M queries, Jan 2025-Feb 2026):
  - Organic CTR on AIO-present queries bottomed at about 1.3% in Dec 2025 and recovered to about 2.4% in Feb 2026.
  - No-AIO CTR went from 2.8% (Jan 2025) to 3.2% (Dec 2025) to 3.8% (Feb 2026).
  - "Being cited in the AIO delivers +120% more organic clicks per impression versus when you are not cited. But it still underperforms No AIO by -38%."
  - Seer's earlier (Sept/Nov 2025) installment reported AIO-query organic CTR falling from 1.76% to 0.61%.
  - Seer cautions it "cannot definitively prove that citation causes higher CTRs".
  — [Seer 2026 update](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update); [Seer Sept 2025 update](https://seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update)
- [PROVEN as panel measurement, independent nonprofit; published 22 Jul 2025, data from Mar 2025, 900 US adults] Pew Research:
  - Users clicked a traditional result in **8%** of visits to pages with an AI summary, versus **15%** without one.
  - Only 1% of those visits involved a click on a link inside the summary.
  - 18% of searches produced a summary.
  - Wikipedia, YouTube and Reddit were the most-cited sources, and .gov made up 6% of summary links versus 2% in standard results.
  - Google called the methodology "flawed".
  — [Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)
- [LIKELY, causal design, not peer-reviewed] Agarwal (ISB) and Sen (CMU), "Google AI Overviews and Publisher Traffic: Evidence from a Field Experiment". Posted to SSRN on 3 Apr 2026 and revised 17 Jun 2026.
  - Design: 1,065 US desktop-Chrome users, randomized through a browser extension that removed AI Overviews or forced AI Mode.
  - AI Overviews cut outbound organic clicks on triggered queries by about **38%** in the first draft (zero-click rose from 54% to 72%) and **39.8%** in the revision, with no improvement in user-experience ratings.
  - In the AI Mode arm, compliers made 0.36 external clicks per search versus 0.53 in control.
  — [Draft PDF](https://www.tse-fr.eu/sites/default/files/TSE/documents/sem2026/eco_platforms/agarwal_google_search_aio.pdf); [SEJ](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/573145/); [PPC Land](https://ppc.land/researchers-find-google-ai-overviews-cut-publisher-clicks-39-8/)
- [SPECULATIVE, secondhand] Semrush's AI Mode early-adoption analysis (~69M US sessions) reportedly found 92-94% of AI Mode sessions had no external click. — [SEJ roundup of 10 AI Mode studies](https://www.searchenginejournal.com/the-impact-of-ai-mode-on-seo-analysis-of-10-studies/558816/)
- [LIKELY, vendor panel; the vendor has a commercial interest] SparkToro/Similarweb, Jan-Apr 2026: 68% of US Google searches ended with no click, and only **0.34% of searches transitioned into AI Mode**. AI Mode was still a small share of behaviour in early 2026. — [Search Engine Land](https://searchengineland.com/google-zero-click-searches-2026-study-479717)
- [LIKELY] Ahrefs notes that Authoritas, Seer and Kevin Indig data point the same way, at roughly 47% to over 50% declines. — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)

**How cited sources are selected:**
- [PROVEN] Google describes AI Overviews and AI Mode as retrieval-augmented: they retrieve pages from the Search index and use "query fan-out", which it defines as "a set of concurrent, related queries generated by the model".
  - A page is eligible only if it is indexed and "eligible to be shown in Google Search with a snippet", and only if the site is "included in Search generative AI features in Search Console".
  - No special markup, chunking or rewriting is needed.
  - "Non-commodity content" means "unique expert or experienced takes that go beyond common knowledge". Google recommends it along with first-hand perspective, accuracy and freshness, clear structure, and high-quality images and video.
  — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [LIKELY, vendor, 863k SERPs and 4M AIO URLs, ~4 Mar 2026] Ahrefs: **about 38% of AI Overview citations rank in the top 10** for the same query (37.1% when counting organic blue links only), 26.2% rank 11-100, and 36.7% don't rank in the top 100. The July 2025 version of the study found about 76%. Among citations not ranking in the top 100, 18.2% were YouTube URLs. — [Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10/)
- [SPECULATIVE, secondary report of BrightEdge, Feb 2026, different method] BrightEdge reportedly found only about 17% top-10 overlap, ranging from 24.0% (healthcare) to 9.3% (restaurants). — [DEV summary](https://dev.to/juanauriti/ai-overviews-overlap-with-top-10-organic-results-dropped-from-76-to-17-in-18-months-50cl)
- [LIKELY, correlational, 75k brands, May 2025] Ahrefs: branded web mentions had the strongest correlation with AI Overview brand visibility (Spearman 0.664), ahead of branded anchors (0.527), branded search volume (0.392) and branded ad traffic (~0.216). The Dec 2025 update covered ChatGPT, AI Mode and AIO and found **YouTube mentions** correlated most (~0.737). — [Ahrefs May 2025](https://ahrefs.com/blog/ai-overview-brand-correlation/); [Ahrefs Dec 2025](https://ahrefs.com/de/blog/ai-brand-visibility-correlations/); [TNW](https://thenextweb.com/news/ahrefs-youtube-mentions-ai-visibility-brand-search)
- [LIKELY, observational; 100 B2B "best X software" queries, Apr-Jun 2026] Lily Ray: AI Overviews cited self-promotional "best" listicles but **left the publishing brand out of the recommendation 69% of the time**. For "best" queries, AIO relied heavily on Reddit, Forbes Advisor and YouTube. — [Lily Ray](https://lilyraynyc.substack.com/p/why-calling-yourself-the-best-could); [Search Engine Land](https://searchengineland.com/google-ai-overviews-cite-self-serving-listicles-recommend-competitors-480573)
- [LIKELY, expert case study, 20 Apr 2026] After a manual action for scaled content abuse, NationalToday.com's AI-generated /us/ section disappeared from AI Overviews and AI Mode, and from nearly all ChatGPT citations. — [GSQi (Glenn Gabe)](https://www.gsqi.com/marketing-blog/when-mt-ai-crumbles-chatgpt-follows/)

### Inferences
- An informational guide that ranks well will still get far fewer clicks wherever an AI Overview appears. For an installs-only site, two kinds of query are less exposed:
  - Queries where the next step is an action: tool usage, "app that does X", comparisons that end in "download".
  - Pages that are citable (clear answer plus a unique asset: screenshots, test results, a working tool).
- Top-10 rank is now neither necessary nor sufficient for an AIO citation. Covering the sub-questions a fan-out would generate (setup steps, limits, iOS-version caveats, safety and privacy facts) plausibly raises the chance of being retrieved for at least one of them. This is inference, consistent with Google's fan-out description and with the Chen & Koudas retrieval finding in section 4.
- Measure two separate funnels: Google's new Gen-AI report (impressions, clicks, AI impression share) and Bing's AI Performance (citations). Neither shows installs, so App Store attribution needs its own tagging. App Store campaign links are not researched here; verify separately.

### Gaps
- I found no AI-Mode-specific data on how often citations overlap with organic rankings.
- I did not fetch the original Authoritas or BrightEdge CTR studies. Their figures appear here only through secondary summaries.
- The Semrush AI Mode zero-click figure (92-94%) was not checked against Semrush's original.
- I found no study of CTR for app-recommendation queries specifically (for example "best photo vault app").

## 3. Publishing cadence and quality for AI-assisted content at scale (new domain, solo developer)

### Takeaway
No official or credible published number gives a "safe" publishing velocity. Google's policies are volume-neutral and value-based. In practice, sites get hit for scaled sameness: many templated, near-duplicate or query-variation pages with nothing beyond common knowledge, and date bumps with no real change. The documented 2026 failures are tens to hundreds of thousands of AI pages, for example NationalToday's 850k-URL section. For a solo developer, E-E-A-T rests on these: a real, verifiable author identity, a disclosed AI workflow, first-hand testing evidence (original screenshots and device and iOS details), accurate dates with substantive changelogs, and a human fact-check of every page, metadata included.

### Cited Findings
- [PROVEN] Google's self-assessment lists these "search-engine-first" warning signs:
  - "Are you producing lots of content on many different topics in hopes that some of it might perform well in search results?"
  - "Are you using extensive automation to produce content on many topics?"
  - "Are you changing the date of pages to make them seem fresh when the content has not substantially changed?"
  - Writing to a target word count.
  - Entering a niche without real expertise mainly for traffic.
  — [Google: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [PROVEN] Google says there is "no ideal page length". Content does not need to be chunked, and you "don't need to write in a specific way just for generative AI search". Creating pages for every query variation to manipulate AI responses is scaled content abuse. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [PROVEN] Doorway abuse covers "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy". Scaled abuse includes "Stitching or combining content from different web pages without adding value". — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [PROVEN] All AI-generated content must be fact-checked before publishing, including titles, meta descriptions, structured data and alt text (updated 1 Oct 2026). Google suggests explaining how automation was used. — [Google: Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [PROVEN] For E-E-A-T, Google strongly encourages accurate bylines, wants automation or AI use to be "self-evident to visitors through disclosures", and treats fabricated author personas as deception. "Trust is most important"; the other E-E-A-T aspects "contribute to trust". — [Google: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [PROVEN] Google's non-commodity content recommendation: first-hand perspectives, accurate and up-to-date information, clear structure, high-quality images and video. Generic "tips" lists are commodity content. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [LIKELY, expert case study, 20 Apr 2026] NationalToday.com /us/ had "over 850K urls indexed" of AI-generated local news. Visibility surged around the March 2026 core update. The section then received a manual action for "Scaled content abuse" and was removed from the index, and its AI Overview, AI Mode and ChatGPT visibility collapsed along with it. Gabe's conclusion: risky scaled AI tactics "work until [they don't]", and Google penalties cascade into AI search platforms. — [GSQi](https://www.gsqi.com/marketing-blog/when-mt-ai-crumbles-chatgpt-follows/)
- [PROVEN] Spam report submissions may be used for manual actions (Apr 2026). — [Updates log](https://developers.google.com/search/updates)
- [SPECULATIVE, secondhand vendor summary; which agency blog carried it is uncertain] Glenn Gabe's 2026 spam-update case studies reportedly show sites losing roughly 14k to over 200k ranking queries, concentrated in scaled and thin AI-assisted pages. — surfaced among agency write-ups such as [ALM Corp](https://almcorp.com/google-august-2026-spam-update-guide/) and [BrandViz](https://www.brandviz.ai/blog/google-august-2026-spam-update-impact)
- [LIKELY, vendor] The Ahrefs AI-content studies (2025, Jul 2026) found no penalty for AI use as such. Heavily AI-flagged pages did show lower positions and fewer indexed pages, which Ahrefs attributes to quality issues. — [Ahrefs 2026](https://ahrefs.com/blog/google-doesnt-punish-ai-content/)
- [LIKELY, vendor, ~17M citations, Jul 2025] AI assistants cite somewhat fresher pages than organic search does: about 25.7% younger by publish date and about 13.1% by last-updated date. ChatGPT shows this most strongly and Google AIO not at all. The average cited page is still about 2.9 years old. Freshness is a modest lever. — [Ahrefs](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/)
- [PROVEN] For sites hit by core updates, Google says recovery can take months. "Avoid doing 'quick fix' changes", and deleting content is "a last resort". — [Google: core updates](https://developers.google.com/search/updates/core-updates)

### Inferences
These are my inferences for the Claude-based daily pipeline. None of them is from a source.
- **Velocity**: 1-2 pages a day is not inherently a signal. Sameness is. On a zero-authority domain, a conservative ramp lets you see which pages get indexed before scaling:
  - Weeks 1-8: about 3-5 new pages a week, plus tools.
  - After that: up to 1-2 a day, provided the indexed/submitted ratio in Search Console stays healthy.
  - If many URLs sit in "Crawled - currently not indexed" or "Discovered - currently not indexed", slow down and consolidate.
- **Per-page publish gate** (fail closed). A page publishes only if it:
  - (a) answers a query no existing page answers (semantic-similarity check against all existing pages, and update rather than create when similarity is high);
  - (b) contains at least one non-commodity element: original screenshots from a named iPhone model and iOS version, a step-by-step test the developer actually ran, original data, or an embedded working tool;
  - (c) passes human fact-check of claims and metadata, with a checklist logged per page;
  - (d) has no query-variation siblings (one canonical page per intent);
  - (e) is linked from a hub page.
- **Refresh rules**: change `dateModified` and the visible "Updated" date only for substantive changes (new iOS version, changed steps, new facts), and log them in a visible per-page changelog. Never bump dates for cosmetic edits. Google lists this explicitly as a warning sign.
- **Solo-developer E-E-A-T kit**:
  - A real author page: name, photo, developer role, App Store developer link, GitHub or LinkedIn.
  - A "How we test" methodology page (devices, iOS versions, what was verified).
  - A per-article disclosure ("Drafted with AI assistance, tested and fact-checked by [name] on iPhone X, iOS Y").
  - A disclosure that the site belongs to the app's developer, especially on comparisons.
  - Original screenshots with device frames.
  - No stock "expert" personas.
- **Avoid**: templated pages per device model, per iOS version or per city; "X vs Y" pages for every competitor pair with interchangeable text; auto-generated glossary stubs; scraped App Store reviews.

### Gaps
- I found no empirical study that sets safe publishing velocities for new domains. Google gives no numeric thresholds.
- Vendor blogs cite cases such as a travel startup deindexed after about 22k templated AI pages, but I could not trace them to a reliable primary source.
- I found no data on how Google evaluates the "update logs" or "changelogs" signal specifically.

## 4. Generative engine optimization (GEO): what increases citations and brand mentions; which index each assistant uses

### Takeaway
The best 2026 evidence says the biggest lever is *being retrieved*: ranking in the underlying search index for the sub-queries the assistant generates, plus the model already knowing your brand. On-page tactics come a distant second.
- Chen & Koudas (Oct 2026): retrieval explains about 32% of citation variation, page properties about 2.8%.
- The Princeton/IIT GEO paper (KDD 2024) showed adding quotations, statistics and citations raises visibility by up to about 40%, but only for a source *already in the model's context*. A 2026 survey finds those gains do not reliably transfer to organic discoverability.
- Brand mentions (especially on YouTube), third-party editorial coverage, Reddit and UGC presence, and freshness all correlate with AI visibility. Self-promotional listicles are a double-edged tactic.

Which index each assistant uses:
- ChatGPT: OpenAI's own OAI-SearchBot index plus third-party providers (Bing the best known; mix undisclosed).
- Copilot: Bing.
- Gemini, AI Overviews and AI Mode: Google's index.
- Claude: Brave Search (per Anthropic's subprocessor list), plus Claude-SearchBot.
- Perplexity: its own PerplexityBot index.

So Bing Webmaster Tools and IndexNow matter for ChatGPT and Copilot, and Brave indexing matters for Claude.

### Cited Findings
**Academic research:**
- [PROVEN for its lab setting; published Nov 2023, revised Jun 2024 for KDD 2024, so treat as older] Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan and Deshpande, "GEO: Generative Engine Optimization". They report that GEO "can boost visibility by up to 40%" and that effective strategies vary by domain. — [arXiv 2311.09735](https://arxiv.org/abs/2311.09735)
  - GEO-bench results (GPT-3.5 engine). Changes in Position-Adjusted Word Count versus a 19.5 baseline are computed from Table 1:
    - Quotation Addition: 27.8 (about +43%)
    - Statistics Addition: 25.9 (about +33%)
    - Fluency Optimization: 25.1 (about +29%)
    - Cite Sources: 24.9 (about +28%)
    - Technical Terms: 23.1
    - Easy-to-Understand: 22.2
    - Authoritative: 21.8
    - Unique Words: 20.7
    - Keyword Stuffing: 17.8 (about -9%)
    — [arXiv HTML v3](https://arxiv.org/html/2311.09735v3)
  - Effect by original rank: for the **rank-5** source, Cite Sources gave +115.1%, Quotation +99.7% and Statistics +97.9%. The **rank-1** source *lost* visibility (-30.3%, -22.9% and -20.6%). Fluency plus Statistics was the best combination. On Perplexity.ai, Quotation Addition gave +20.7% PAWC and Statistics Addition +37.2% subjective impression, while keyword stuffing was again negative (-9.1%). The Cite Sources subjective score in the Perplexity table is internally inconsistent. — [arXiv HTML v3](https://arxiv.org/html/2311.09735v3)
  - Domain effects: statistics work best for Law and Government, Debate and Opinion. Quotations work best for People and Society, Explanation and History. Cite Sources works best for Statement, Facts and Law and Government. — [arXiv HTML v3](https://arxiv.org/html/2311.09735v3)
- [PROVEN as literature review, 15 Jul 2026] Martinez, "A Critical Survey of Generative Engine Optimization (2023-2026)", reviews 45 studies.
  - The foundational GEO gains hold "only when a source is already in the model's context".
  - "Topical relevance and context position are the most reproducible levers."
  - Citation-oriented rewrites can *hurt retrieval*.
  - Commercial audits show low source overlap and high run-to-run variability.
  - No technique shows a stable, cross-platform effect on organic discoverability.
  — [arXiv 2607.14035](https://arxiv.org/abs/2607.14035)
- [LIKELY, large observational study plus controlled experiments, 10 Oct 2026] Chen and Koudas, "What Drives AI Citations?" (158,099 answers, 468,037 citations, ChatGPT, Gemini and Perplexity).
  - Retrieval explains about **32%** of citation variation, page properties about **2.8%**.
  - Within one site, pages whose titles and paragraphs match the questions people ask get cited more.
  - FAQ blocks, structured data, summary boxes and page speed "appear effective only across websites, not within them".
  - ChatGPT's rewritten sub-queries rarely coincide with Google's or Bing's results, and every page ChatGPT cites was retrieved by its own search.
  - ChatGPT writes brands it knows into its searches and prefers sites it knows. In controlled tests, brand names reordered product rankings even when the facts were identical.
  — [arXiv 2610.15033](https://arxiv.org/abs/2610.15033)
- [LIKELY but contested, Sept 2025] Chen et al., "Generative Engine Optimization: How to Dominate AI Search": AI search engines lean heavily toward third-party editorial ("earned") sources over brand-owned and social content, unlike Google's more balanced mix. A 2026 paper argues this partly reflects the query mix: listing pages win transactional queries, editorial content wins experiential ones. — [arXiv 2509.08919](https://arxiv.org/pdf/2509.08919); [arXiv 2603.20062](https://arxiv.org/html/2603.20062v1)
- [Academic, 2026, snippet only] A related framework separates "citation selection" (whether a page is cited) from "citation absorption" (whether its content is actually used in the answer), across 602 prompts on ChatGPT, Google AIO/Gemini and Perplexity. — [arXiv 2604.25707](https://arxiv.org/pdf/2604.25707)

**Industry data:**
- [LIKELY, correlational] Brand web mentions (0.664, May 2025) and YouTube mentions (~0.737, Dec 2025) correlate most strongly with AI visibility across ChatGPT, AI Mode and AIO. — [Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/); [TNW](https://thenextweb.com/news/ahrefs-youtube-mentions-ai-visibility-brand-search)
- [LIKELY, ~17M citations, Jul 2025] Freshness: assistants cite pages about 25.7% fresher than organic results, with ChatGPT the strongest effect and AIO none. — [Ahrefs](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/)
- [LIKELY, vendor, 30M sources, Mar 2026] Reddit was the #1 cited domain across ChatGPT, AI Mode, Gemini, Perplexity and AIO (US), followed by YouTube, LinkedIn and Wikipedia. G2 appeared only for Perplexity. — [Peec AI](https://peec.ai/blog/top-domains-cited-by-ai-search-analysis-based-on-30m-sources)
- [LIKELY, multiple trackers agree] **Reddit's share of ChatGPT citations collapsed in August 2026**:
  - OtterlyAI: 4.01% to 0.44%, in steps on 8 and 14 Aug.
  - Promptwatch (via Semrush): 3.83% to 0.52%.
  - AirPulse: 2.057% to 0.289%.
  - The data cannot show whether ChatGPT stopped retrieving Reddit or just selected it less.
  — [OtterlyAI](https://insights.otterly.ai/reddit-citation-study/); [AirPulse](https://airpulse.ai/research/reddit-citation-share-drop-chatgpt-august-2026); [GrowByData](https://growbydata.com/chatgpt-reddit-citations/)
- [LIKELY, vendor] Semrush (Jan-Feb 2026, 325k prompts): LinkedIn was cited in 14.3% of ChatGPT Search answers, 13.5% of AI Mode answers and 5.3% of Perplexity answers. Ahrefs (78.6M searches): Wikipedia's citation share is 16.3% in ChatGPT, 12.5% in Perplexity and 8.4% in AIO. — [Semrush](https://www.semrush.com/blog/most-cited-domains-ai/); [Ahrefs](https://ahrefs.com/blog/top-10-most-cited-domains-ai-assistants)
- [LIKELY/SPECULATIVE] **Listicles.**
  - Self-promotional "best X" listicles do get cited. Peec found about 11% of 232k citations came from them and says the tactic "works" for now.
  - But AIO left the publishing brand out 69% of the time (Lily Ray).
  - Ray also reports Google began demoting sites built on self-serving listicles around Jan 2026, with SaaS brands losing 29-49% of visibility, continuing into the May 2026 core update. This is observational.
  - Ahrefs ran an experiment titled "Self-Promotional Content Works—Until It Backfires".
  — [Peec](https://peec.ai/blog/self-promotional-listicles-analysis-from-232k-citations); [Lily Ray](https://lilyraynyc.substack.com/p/why-calling-yourself-the-best-could); [Search Engine Land](https://searchengineland.com/has-google-demoted-listicles-485775); [Ahrefs](https://ahrefs.com/blog/self-promotional-content-ai-seo-experiment/)
- [PROVEN, Bing guidance, 10 Feb 2026] To improve AI visibility, Bing recommends:
  - depth of coverage;
  - "Clear headings, tables, and FAQ sections";
  - "Examples, data, and cited sources";
  - regular updates (freshness);
  - consistency across text, images and video;
  - IndexNow.
  — [Bing Webmaster blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [PROVEN, Google] Chasing "inauthentic mentions" is not as helpful as it seems. llms.txt, chunking, AI-specific rewriting and special schema give no advantage in Google AI features. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

**Which index each assistant uses:**

| Assistant | Retrieval source(s) | Evidence |
|---|---|---|
| ChatGPT search | OpenAI's own crawler and index (**OAI-SearchBot**): "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers" (robots.txt changes take ~24h). Plus third-party providers, Bing the best known; the mix is not disclosed. In Aug 2025, The Information reported partial use of Google results scraped via SerpApi for current-events answers (not confirmed by OpenAI). An Ahrefs figure reported secondhand in coverage of that story says 83.39% of ChatGPT's chosen results do not appear in Google's results for the same fan-out queries (original not checked). | [PROVEN] [OpenAI bots doc](https://developers.openai.com/api/docs/bots); [SPECULATIVE] [Search Engine Land on SerpApi](https://searchengineland.com/openai-chatgpt-serpapi-google-search-results-461226), [LLMrefs](https://llmrefs.com/blog/openai-cached-index-chatgpt-search), [Gagan Ghotra](https://gaganghotra.com/notes/chatgpt-own-search-index-openai-documentation/) |
| Microsoft Copilot | Bing. [PROVEN] The Bing AI Performance report covers Copilot, Bing AI summaries and "select partner integrations". [SPECULATIVE, secondhand quote; exact page not verified] Third-party guides quote Microsoft's webmaster guidelines: "Bing and Copilot search experiences rely on the same core crawling, indexing, and ranking foundation as traditional search". | [Bing blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); quote reported in guides such as [Relevant Audience](https://www.relevantaudience.com/seo/how-to-optimize-content-for-microsoft-search-ai-in-2025/) and [eSEOspace](https://eseospace.com/blog/bing-webmaster-tools-indexnow-ai-search/) |
| Gemini / AI Overviews / AI Mode | Google Search index (RAG plus query fan-out). Inclusion in AI Overviews and AI Mode is controlled by indexing, snippet eligibility and the Search Console "Search generative AI control", **not** by Google-Extended. Google-Extended is the training lever: the Search Console help page says the control "doesn't affect AI training; to limit training of the models used to generate responses", use Google-Extended. Per secondary summaries of Google's (now redirected) AI-features page, it also governs grounding in Gemini Apps and Vertex AI. | [PROVEN] [Google AI guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [Search Console Help](https://support.google.com/webmasters/answer/16908024?hl=en); [SPECULATIVE on the Gemini Apps grounding detail] search summaries of [Google AI features page](https://developers.google.com/search/docs/appearance/ai-features) |
| Claude | **Brave Search**: Anthropic added Brave to its subprocessor list in Mar 2025 (reported by TechCrunch on 21 Mar 2025), plus Anthropic's own **Claude-SearchBot**, which "navigates the web to improve search result quality". A blog claims TurboPuffer (May 2026) and Parallel Web Systems (Oct 2026) were added as subprocessors, and a 2026 study reportedly found 87.8% of Claude-retrieved pages in Brave's top 10. | [LIKELY] [TechCrunch](https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/); [PROVEN] [Anthropic help](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler); [SPECULATIVE] [Danu](https://www.danu-agency.ai/blog/what-search-engine-does-claude-use-the-confirmed-answer-plus-what-most-guides-miss) |
| Perplexity | Own index via **PerplexityBot** ("designed to surface and link websites in search results"). Reportedly also a SerpApi customer (unconfirmed). | [PROVEN] [Perplexity docs](https://docs.perplexity.ai/guides/bots); [SPECULATIVE] [Search Engine Land](https://searchengineland.com/openai-chatgpt-serpapi-google-search-results-461226) |
| Apple (Siri, Spotlight, Safari) | **Applebot**. Crawled data "may supply context for AI-generated answers"; opt out with nosnippet (doc dated 4 Sep 2026). | [PROVEN] [Apple](https://support.apple.com/en-us/119829) |

**Bing Webmaster Tools and IndexNow:**
- [PROVEN] Bing WMT **AI Performance** went into public preview on 10 Feb 2026. It shows Total Citations, Avg. Cited Pages, "grounding queries" (a sample) and page-level citations across Copilot, Bing AI summaries and partners. It shows no clicks and no placement. A June 2026 update added intents, topics, citation share and a compare view. — [Bing, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [Bing, Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare); [Adobe guide](https://experienceleague.adobe.com/en/docs/brand-visibility-learn/tutorials/measurement/bing-webmaster-tools-ai-performance-report)
- [PROVEN] IndexNow is "notifying participating search engines whenever content is added, updated, or removed", which Bing says keeps AI experiences current. Participants are Bing, Yandex, Naver and Seznam. Google does not participate; it tested IndexNow in 2021 and never adopted it. — [Bing blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [IndexNow search engines](https://indexnow.org/searchengines); [specification.website, May 2026](https://specification.website/spec/seo/indexnow/)
- [LIKELY] Google index removal cascaded to ChatGPT citations in the NationalToday case, which suggests ChatGPT's retrieval draws on Google-derived data at least partly. Gabe suggests the remaining citations came from Bing or another source. — [GSQi](https://www.gsqi.com/marketing-blog/when-mt-ai-crumbles-chatgpt-follows/)

### Inferences
- **Priority order for GEO on this site**:
  1. Get indexed and ranking in Google, Bing and Brave for the long-tail sub-questions around iPhone photo privacy. Retrieval is the main gate.
  2. Build brand knowledge outside the site: YouTube demos and reviews, tech-press mentions, honest Reddit participation, review roundups that include the app. Model priors and earned media drive recommendations.
  3. On-page: question-matching H2s, a direct answer up top, original statistics, quoted sources and citations. These are modest gains within the site.
  4. Substantive freshness.
- Use one consistent entity name everywhere. Decide between "Secret Photo Vault: Quantum" and "Quantum Photo Vault" as the canonical brand string. Chen & Koudas show the model's brand knowledge shapes both its searches and its recommendations.
- Comparison pages ("Quantum vs Private Photo Vault vs Keepsafe") should be honest, disclose ownership and give real criteria. The evidence says pure self-ranking listicles get cited while recommending competitors, and can attract Google demotion.
- Register with Bing WMT on day 1 (import from GSC). Fire IndexNow on every publish and substantive update. Watch AI Performance grounding queries as a free source of "uncaptured queries" for the pipeline.
- Check the site in Brave Search, since Claude depends on it. No submission route was researched here.

### Gaps
- OpenAI has not disclosed the share of ChatGPT retrieval that comes from its own index versus Bing or Google.
- Anthropic has not documented Claude's search index beyond the subprocessor listing. The 87.8% Brave-overlap figure is unverified.
- I found no study of how often apps.apple.com or AlternativeTo pages are cited for app-recommendation prompts.
- I found no published method to submit URLs to Brave Search.

## 5. AI crawlers: user agents, citation versus training, and exactly what to set in Cloudflare

### Takeaway
Crawlers that drive citations: OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot and Applebot, plus the user-triggered fetchers ChatGPT-User, Claude-User and Perplexity-User. Crawlers that drive training: GPTBot, ClaudeBot, Google-Extended (a robots token only), Applebot-Extended (a token only), CCBot, Bytespider, meta-externalagent and Amazonbot.

On Cloudflare, current docs (updated 2 Nov 2026) say **new domains default to Allow for Search, Agents and Training**. Conflicting third-party reports describe a 15 Sep 2026 change that blocks training and agent crawlers for *ad-monetized* new domains. Allowing everything therefore means:
1. Set all three AI policy categories to Allow.
2. Leave Bot Preference Sync / managed robots.txt off, or confirm it stays inert.
3. Make sure no crawler is set to Block or Charge in AI Crawl Control.
4. Check for leftover WAF block rules.

Model prior knowledge measurably affects recommendations, so allowing training crawlers is plausibly useful for an app that wants to be recommended. This is inference.

### Cited Findings
**Crawler reference (as of 5 Dec 2026):**

| Operator | User agent / token | Purpose | robots.txt | Source |
|---|---|---|---|---|
| OpenAI | **OAI-SearchBot** | Surfaces sites in ChatGPT search. Opted-out sites are not shown in search answers (they can still appear as navigational links); ~24h to take effect. | Used for search opt-out | [OpenAI](https://developers.openai.com/api/docs/bots) |
| OpenAI | **GPTBot** | Training of foundation models | Disallow = don't train | [OpenAI](https://developers.openai.com/api/docs/bots) |
| OpenAI | **ChatGPT-User** | User-initiated fetches in ChatGPT and GPT Actions; "not used to determine whether content may appear in Search" | "robots.txt rules may not apply" | [OpenAI](https://developers.openai.com/api/docs/bots) |
| OpenAI | **OAI-AdsBot** | Checks pages submitted as ChatGPT ads; not used for training | not stated | [OpenAI](https://developers.openai.com/api/docs/bots) |
| Anthropic | **ClaudeBot** | Training | Honors robots.txt and Crawl-delay | [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Anthropic | **Claude-SearchBot** | Indexing "to improve search result quality"; blocking "prevents our system from indexing your content for search" | Honors | same |
| Anthropic | **Claude-User** | Fetches for user questions; blocking "prevents our system from retrieving your content in response to a user query" | Honors | same |
| Perplexity | **PerplexityBot** | Search index ("To ensure your site appears in search results, we recommend allowing PerplexityBot"); ~24h to take effect | Implied yes | [Perplexity](https://docs.perplexity.ai/guides/bots) |
| Perplexity | **Perplexity-User** | User-requested fetches | "generally ignores robots.txt rules" | same |
| Google | **Googlebot** | Search, including AI Overviews and AI Mode | Yes | [Google crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) |
| Google | **Google-Extended** | Robots token only ("doesn't have a separate HTTP request user agent string"; "the robots.txt user-agent token is used in a control capacity"). It limits AI training, including, per the Search Console help page, training "of the models used to generate responses" in Search AI features. Secondary summaries say it also covers grounding in Gemini Apps and Vertex AI. It does not control inclusion in AI Overviews or AI Mode. | Token | [Google crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers); [Search Console Help](https://support.google.com/webmasters/answer/16908024?hl=en) |
| Google | GoogleOther, Google-CloudVertexBot, user-triggered fetchers (Google-NotebookLM added 9 Oct 2025, Google-CWS 3 Nov 2025, Google-Pinpoint 12 Nov 2025) | Research crawls; site-owner-requested Vertex agents; user-triggered tools | n/a | [Google crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers); [Updates log](https://developers.google.com/search/updates) |
| Apple | **Applebot** | Spotlight, Siri, Safari search; may train; may supply context for AI answers (opt out via nosnippet). Follows Googlebot rules if no Applebot rules; ignores crawl-delay. | Yes | [Apple, 4 Sep 2026](https://support.apple.com/en-us/119829) |
| Apple | **Applebot-Extended** | "does not crawl webpages"; controls training use; "not considered in ranking for Search" | Token | same |
| Others | **Amazonbot, Bytespider (ByteDance), CCBot (Common Crawl), meta-externalagent (Meta)** | Cloudflare's managed robots.txt classes these as AI-training crawlers to Disallow | — | [Cloudflare managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) |
| Microsoft | **Bingbot** | Bing index, which also grounds Copilot (and partly ChatGPT) | Yes | [Bing blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) |

**Other robots.txt facts:**
- [PROVEN] If both GPTBot and OAI-SearchBot are allowed, OpenAI "may use the results from just one crawl for both use cases". IP lists are published at openai.com/searchbot.json, gptbot.json and chatgpt-user.json. — [OpenAI](https://developers.openai.com/api/docs/bots)
- [PROVEN] Anthropic says IP blocking "may not work correctly or persistently"; robots.txt is the supported method. — [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [PROVEN, emerging standard]
  - Google "intends to support the shared machine-readable training preference signal" in early 2027 via a robots.txt group `user-agent: __usage_ai-training`. — [Google crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers)
  - The token comes from an Anthropic-authored IETF draft (Oct 2026). It covers training only, and its absence means no preference. — [IETF draft](https://datatracker.ietf.org/doc/html/draft-kelley-aipref-training-preference-signal)
  - Anthropic's help page notes it began recognizing an AI-training preference signal on 30 Oct 2026. — [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [PROVEN] Chen & Koudas (Oct 2026): ChatGPT prefers brands and sites it already knows. This is the empirical basis for weighing training access as a visibility input, not only a cost. — [arXiv 2610.15033](https://arxiv.org/abs/2610.15033)

**Cloudflare:**
- [PROVEN] **AI Crawl Control** (formerly AI Audit) is on all plans. It offers per-crawler **Allow / Block / Charge**; "Charge" is **pay per crawl**, in closed or private beta. Blocks are implemented as a WAF custom rule on the zone and return a 403 or 402. An "Enforce robots.txt" option exists. — [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/) (modified 14 Aug 2026); [Manage AI crawlers](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/) (modified 28 Jul 2026)
- [PROVEN] **AI Crawler and Agent access policies** live at Security > Settings > Bot traffic.
  - Categories: **Search**, **Agent** and **Training**.
  - Actions: Block, "Block on pages with ads", Allow (do not block), and **Disallow** (Training only, via robots.txt; with Bot Preference Sync it is also enforced at the edge).
  - Defaults: "For new domains, **Search**, **Agents**, and **Training** use **Allow (do not block)** by default."
  - "Mixed-purpose crawlers used for both Search and Training are excluded from this edge block."
  — [Cloudflare docs](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) (modified 2 Nov 2026)
- [SPECULATIVE, conflicting secondary reports] **History**:
  - In July 2025 Cloudflare pre-selected "block AI crawlers" at sign-up for new domains.
  - A reported **15 Sep 2026** change splits Search, Training and Agent. It sets "Disallow AI Training" and blocks agents on ad-bearing pages for *ad-monetized* new domains, and retires the single "Block AI Bots" toggle.
  - One write-up warns that a plain Block on training can also catch Googlebot, Applebot and Bingbot.
  - A November 2026 source quotes the current docs (all Allow) and says the September defaults were not applied.
  — [Presenc](https://presenc.ai/research/cloudflare-ai-bot-default-block-september-2026); [Blankspace](https://blankspace.so/blog/cloudflare-september-2026-ai-crawler-defaults/); [LLMrefs](https://llmrefs.com/blog/cloudflare-blocks-ai-crawlers)
- [PROVEN] **Managed robots.txt / Bot Preference Sync**: active when any policy is Block, Block-on-ads or Disallow.
  - It prepends `Content-signal: search=yes, ai-train=no, use=reference`.
  - It adds `Disallow: /` for Amazonbot, Applebot-Extended, Bytespider, CCBot, ClaudeBot, Google-Extended, GPTBot and meta-externalagent.
  - "If every policy is set to allow", robots.txt is served unchanged.
  - Search Console may flag Content Signals as "Syntax not understood", which Cloudflare says has no effect.
  — [Cloudflare managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) (modified 2 Nov 2026); [Content Signals Policy blog](https://blog.cloudflare.com/content-signals-policy/)

### Inferences
**Cloudflare checklist** (my reading of the docs above, verify in the dashboard). Goal: allow citation and agent access, and allow training too.
1. **Security > Settings > Bot traffic > AI Crawler and Agent access policies**: set Search = **Allow**, Agent = **Allow**, Training = **Allow**. If the owner prefers to refuse training, use Training = **Disallow**, never Block. That avoids catching mixed-purpose search crawlers, but it does add Disallow lines for GPTBot, ClaudeBot, Google-Extended, Applebot-Extended and CCBot.
2. **Bot Preference Sync / managed robots.txt**: leave it off, or confirm robots.txt is "served unchanged" (all policies Allow).
3. **AI Crawl Control > Crawlers**: confirm every listed crawler shows Allow. Do not join pay per crawl ("Charge"). Then check **Security > WAF > Custom rules** for any auto-created AI-crawler block rule and delete it.
4. **Origin robots.txt**: `User-agent: *` / `Allow: /` plus `Sitemap:`. Optionally add explicit Allow groups for OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot, ClaudeBot, Google-Extended and Applebot-Extended, as documentation of intent.
5. **Verify**: in AI Crawl Control analytics or logs, confirm 200 responses to OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot and Applebot within the first weeks.
6. Leave Google's Search generative AI control at its default (included).

### Gaps
- I did not verify whether Cloudflare's Bot Fight Mode or Super Bot Fight Mode challenges verified AI crawlers. Check it on the zone.
- I could not resolve the conflict over the September 2026 Cloudflare defaults. The docs say all Allow; secondary reports say ad-page rules apply. Since the site carries no ads, the ad-page rules would not apply anyway.
- I did not verify Meta, Amazon or ByteDance crawler purposes from those companies' own documentation.

## 6. llms.txt and Markdown versions of pages for agents

### Takeaway
There is no evidence that llms.txt or Markdown-for-agents improves rankings or citations. Google says Search does not use them. Server-log studies show AI crawlers almost never request llms.txt, and a ~300k-domain study found no citation effect. Both are cheap and harmless. Treat them as optional hygiene, not a growth lever.

### Cited Findings
- [PROVEN for Google] Google says you don't need "new machine readable files, AI text files, markup, or Markdown" to appear in generative AI search. They are harmless but won't help. The note that Search doesn't need `llms.txt` was added on 15 Jun 2026. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [Updates log](https://developers.google.com/search/updates)
- [LIKELY, vendor log studies, 2025-2026]
  - Limy: about 515M bot events, with only 408 llms.txt requests over 90 days across more than 500M AI bot visits.
  - OtterlyAI: about 0.1% of AI-bot visits requested the file.
  - Ahrefs (137,210 domains): 97% of llms.txt files received zero requests.
  — [Limy](https://limy.ai/blog/llms-txt-in-2026-the-full-guide); [cite.solutions](https://cite.solutions/blog/do-ai-crawlers-read-llms-txt); [richdevtools](https://richdevtools.com/articles/web/llms-txt-evidence-2026)
- [LIKELY, vendor; the study date is reported as both Nov 2025 and May 2026] SE Ranking (~300k domains): 10.13% of sites have llms.txt, up from 0.4% in Apr 2025. Removing the llms.txt variable *improved* their model's accuracy, meaning no positive correlation with citations. — [Geoly summary](https://www.geoly.ai/blog/does-llms-txt-work); [Derivatex](https://derivatex.agency/blog/llms-txt-guide/)
- [SPECULATIVE] Profound data reportedly shows Microsoft and OpenAI crawlers fetching llms.txt and llms-full.txt. This conflicts with the near-zero log data. — [Derivatex](https://derivatex.agency/blog/llms-txt-guide/)
- [PROVEN] **Cloudflare Markdown for Agents** (12 Feb 2026) works by HTTP content negotiation.
  - A client sending `Accept: text/markdown` gets an edge-converted Markdown version, with `Vary: Accept` and an `x-markdown-tokens` header. The origin HTML must be 2 MB or less.
  - Cloudflare says coding agents such as Claude Code and OpenCode already send this header.
  - HTML is returned for `*/*`.
  — [Cloudflare docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents); [Cloudflare blog](https://blog.cloudflare.com/markdown-for-agents/); [Changelog](https://developers.cloudflare.com/changelog/2026-02-12-markdown-for-agents)
- [SPECULATIVE] Google has not said whether serving Markdown through content negotiation falls under its cloaking guidelines. A third party reports that Cloudflare's conversion output can be inconsistent. — [SEJ](https://www.searchenginejournal.com/cloudflares-new-markdown-for-ai-bots-what-you-need-to-know/567339/); [Document360](https://document360.com/blog/cloudflare-markdown-for-ai-agents/)
- [PROVEN] Google's agent guidance: browser agents may analyse screenshots, the DOM and the accessibility tree. Google points to web.dev's agent-friendly site guidance and to emerging protocols such as the Universal Commerce Protocol. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### Inferences
- If the static-site generator can emit llms.txt for free, let it, but spend no pipeline effort on it. Semantic, accessible HTML (headings, labels, alt text, tables) serves Google, AI crawlers and browser agents alike.
- Markdown for Agents is a one-click Cloudflare setting with low risk for a content site whose Markdown matches the HTML. Its main audience is coding agents, not answer engines. Treat it as low priority.

### Gaps
- I found no controlled experiment, peer-reviewed or vendor, showing that llms.txt or Markdown negotiation raises citations in ChatGPT, Claude, Perplexity or Copilot.

## 7. Structured data status as of late 2026

### Takeaway
These still produce rich results and fit this site: Article, Breadcrumb (desktop only since Jan 2025), Organization (logo and knowledge panel information), Software App, Review snippet, Video, Image metadata, Profile page, Discussion forum and Q&A.

FAQ rich results were removed entirely on 7 May 2026. HowTo, Sitelinks search box, practice problems, ClaimReview, estimated salary and others are gone from the gallery.

The Software App rich result needs a price (0 for free) *and* `aggregateRating` or `review`. Ratings must come directly from users on your site: Google forbids aggregating ratings from other websites, so App Store ratings cannot be copied into markup.

Google says structured data is not required for its AI features. Academic data suggests markup correlates with citations only *across* sites, not within one.

### Cited Findings
- [PROVEN] The Google Search Gallery currently lists 25 features: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, Video. FAQ, HowTo, Sitelinks search box, Practice problems, Estimated salary and ClaimReview are absent. — [Google Search Gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [PROVEN] Timeline of removals:
  - Breadcrumbs documented as desktop-only (22 Jan 2025).
  - Banners on book actions, course info, estimated salary, ClaimReview, learning video, special announcement and vehicle listing (12 Jun 2025); docs for five of them removed (9 Sep 2025).
  - Practice problem deprecated (5 Nov 2025) and its docs removed (6 Jan 2026).
  - FAQ rich results stopped 7 May 2026; docs removed 15 Jun 2026 ("The FAQ rich result feature is no longer shown in Google Search results").
  — [Updates log](https://developers.google.com/search/updates)
- [OLD, PROVEN at the time, Aug-Sep 2023] FAQ rich results were first restricted to well-known authoritative government and health sites, and HowTo rich results were removed. Consistent with HowTo's absence from the 2026 gallery. — [Google blog, Aug 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes)
- [PROVEN] **Software App** (SoftwareApplication, with MobileApplication and WebApplication subtypes):
  - Required: `name`, `offers.price` ("If the app is available without payment, set `offers.price` to `0`"), and `aggregateRating` or `review`.
  - Recommended: `applicationCategory` and `operatingSystem`.
  - "offers can indicate the marketplaces that carry the application."
  — [Google Software App docs](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- [PROVEN] **Review snippet rules**:
  - If the reviewed entity controls its own reviews, pages with `LocalBusiness` or `Organization` markup are "ineligible for star review feature" (self-serving reviews).
  - "Don't aggregate reviews or ratings from other websites."
  - "Ratings must be sourced directly from users."
  - "Don't include fake or undisclosed incentivized reviews" (added 24 Jul 2026 per the log).
  - Advice against multiple ways of indicating the reviewed item (12 Nov 2025).
  - `SoftwareApplication` is a valid `itemReviewed` type.
  — [Google Review snippet docs](https://developers.google.com/search/docs/appearance/structured-data/review-snippet); [Updates log](https://developers.google.com/search/updates)
- [PROVEN] For AI features: "Structured data isn't required for generative AI search". There is no special schema.org markup for AI. Keep using structured data for rich-result eligibility. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [PROVEN] Google uses schema.org markup and `og:image` to choose thumbnails ("preferred image" guidance, 2 Mar 2026). VideoObject added `creator` (24 Sep 2026). Discussion Forum and QAPage gained supported properties (24 Mar 2026). — [Updates log](https://developers.google.com/search/updates)
- [LIKELY, academic, correlational] FAQ blocks, structured data and summary boxes "appear effective only across websites, not within them". — [Chen & Koudas, arXiv 2610.15033](https://arxiv.org/abs/2610.15033)
- [SPECULATIVE, secondhand quote of Google; which article carried it is uncertain] Coverage of the FAQ deprecation reports Google saying unused structured data "does not cause problems for Search" but has no visible effect. — e.g. [HOTH](https://www.thehoth.com/blog/google-faq-rich-results-deprecated/); [Webwise](https://webwise.digital/blog/google-structured-data-guidelines-2026-update)

### Inferences
**Recommended markup set for a static site:**
- `Organization` (logo, `sameAs` to the App Store developer page and social profiles) and `WebSite` site-wide.
- `BreadcrumbList` on all pages.
- `Article` or `BlogPosting` on guides, with `author` as a `Person` linked to the real author page, plus accurate `datePublished` and `dateModified`.
- `SoftwareApplication`/`MobileApplication` for the app entity, with `offers.price` 0 and an App Store URL. Expect no star rich result unless genuine on-site user reviews exist.
- `WebApplication` for each free tool (entity clarity; no rich result without on-site ratings).
- `VideoObject` for demo videos and `ImageObject` metadata for original screenshots.

**Other notes:**
- FAQPage markup may stay as harmless semantic markup, but it earns no rich result.
- Never mark up App Store star ratings, testimonials collected off-site, or incentivized reviews.
- Fact-check JSON-LD generated by the pipeline. Google's 2026 AI-content guidance names structured data explicitly.

### Gaps
- I found no documentation or study on whether ChatGPT, Claude, Perplexity or Copilot parse JSON-LD when choosing citations. The available evidence is correlational across sites.

## 8. Technical SEO essentials for a static site

### Takeaway
A static, pre-rendered site starts with structural advantages: easy Core Web Vitals and no JavaScript-indexing risk. The 2025-2026 changes worth knowing:
- Googlebot processes only the first **2 MB** of each HTML response.
- Non-200 pages may not be rendered.
- `noindex` injected by JavaScript is unreliable.
- Nested sitemap index files are unsupported.

Core Web Vitals thresholds are unchanged: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile. Google says crawling a new page takes "a few days to a few weeks", and there is an unpublished quota on manual indexing requests.

### Cited Findings
- [PROVEN; page last updated 31 Oct 2024 but current] Core Web Vitals: **LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less**, measured at the 75th percentile, segmented by mobile and desktop. INP replaced FID in 2024. Stable metrics change at most once a year. I found no 2025-2026 changes. — [web.dev Web Vitals](https://web.dev/articles/vitals)
- [PROVEN] Googlebot fetches up to **2 MB** per URL, including HTTP headers (PDFs get 64 MB). Content past the cutoff is ignored without any error. CSS and JS files are fetched separately with their own limits, while inline code counts toward the page's 2 MB. The change was reported around 9 Feb 2026 (down from the 15 MB general crawler limit) and explained in a March 2026 Google post. — [Google Search Central blog, Mar 2026](https://developers.google.com/search/blog/2026/03/crawler-blog-post); [Updates log, 3 Feb 2026](https://developers.google.com/search/updates); [Seobility](https://www.seobility.net/en/blog/google-reduces-crawl-limit-to-2-mb)
- [PROVEN] Rendering and indexing notes from the updates log:
  - Non-200 pages may not be sent to rendering (18 Dec 2025).
  - `noindex` in JavaScript-driven pages "is not well-defined" (15 Dec 2025).
  - JavaScript canonicalization best practices (17 Dec 2025).
  - Canonical re-evaluation timing clarified (10 Jul 2026).
  - Use hyphens rather than underscores in URLs (23 Oct 2026).
  - Nested sitemap index files are not supported. Expanded 404 guidance, including not blocking 404 URLs in robots.txt (27 Nov 2026).
  - Crawling docs moved to Google's crawling-infrastructure site (Nov-Dec 2025).
  — [Updates log](https://developers.google.com/search/updates)
- [PROVEN] Indexing timeline and tools:
  - "Crawling can take anywhere from a few days to a few weeks."
  - "There's a quota for submitting individual URLs" through URL Inspection.
  - Requesting a crawl "does not guarantee that inclusion in search results will happen instantly or even at all".
  - Repeat requests won't speed it up.
  - "If you have large numbers of URLs, submit a sitemap."
  — [Google: Ask Google to recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [PROVEN] The Indexing API quota page was updated in Oct 2026. Historically the API is limited to job-posting and livestream content [OLD scope, not re-verified]. — [Updates log, 16 Oct 2026](https://developers.google.com/search/updates)
- [OLD, PROVEN at the time, Jun 2023] Google uses sitemap `lastmod` only when it is consistently accurate, and retired the sitemap "ping" endpoint. — [Google blog, Jun 2023](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping)
- [PROVEN] Programmatic-page risk is defined by the doorway and scaled-content policies (see section 3). — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [PROVEN] IndexNow reaches Bing, Yandex, Naver and Seznam, but not Google. — [IndexNow](https://indexnow.org/searchengines)
- [OLD, not re-verified] hreflang (for later localization): each language version should list itself and all alternates (reciprocal links), using HTML `link` elements, HTTP headers or sitemaps. — [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [OLD, not re-verified] Google Images supports BMP, GIF, JPEG, PNG, WebP, SVG and AVIF. — [Google image SEO](https://developers.google.com/search/docs/appearance/google-images)

### Inferences
- **Build**:
  - Pre-render every page to static HTML well under 2 MB; avoid inlining large SVG or JS.
  - Free tools run client-side, but the explanatory text, FAQs and how-to content must be in the initial HTML.
  - Never inject `noindex` or canonicals with JavaScript.
- **Images**: AVIF or WebP with explicit width and height (for CLS), `loading="lazy"` below the fold, a preloaded LCP image, original screenshots with descriptive file names and alt text, and `og:image` set per page.
- **Information architecture**: hubs with spokes, for example an "iPhone photo privacy" hub, a "Hide photos on iPhone" hub, a "Photo vault app comparisons" hub and a "Free privacy tools" hub, with each guide linking up to its hub and across to 2-4 siblings. Breadcrumbs on every page. Self-referencing canonicals. One URL per intent.
- **Sitemaps**: split by type (guides, tools, comparisons). `lastmod` only on substantive changes, the same rule as visible dates. Submit in Google Search Console and Bing WMT. Ping IndexNow on publish and update.
- **Indexing**: do not spend the URL Inspection quota on every page. Use it for hubs and important new pages, and rely on sitemaps and internal links for the rest.
- **Localization later**: use subdirectories (/de/, /fr/) with reciprocal hreflang. Only translate pages that have proven demand, and have translations reviewed, to avoid scaled-content signals.

### Gaps
- Google has not published the URL Inspection "Request indexing" quota. Community figures exist but were not verified.
- I found no 2025-2026 primary evidence quantifying how much hub-and-spoke topical clusters affect ranking. It is industry consensus, not measured fact.

## 9. Off-page for a new domain on a lean budget

### Takeaway
What evidence supports: brand mentions (strongest correlate of AI visibility, especially YouTube) and earned third-party editorial coverage (which AI engines favour, though this is contested). Journalist-request platforms are the main cheap path to editorial mentions now that HARO has closed: Source of Sources is free, Qwoted is vetted with free and paid tiers, and Featured.com now owns the relaunched HARO brand. AI-generated pitches have flooded these platforms, so original data wins.

What to avoid: inauthentic mention campaigns (Google says they don't help), self-ranking listicles (demotion risk), and anything covered by spam policy (link schemes, expired domains, parasite placements). I found no 2026 quantitative evidence for Product Hunt, AlternativeTo or directories. Their value is inference: entity consistency, referral traffic and presence on pages AI engines cite for software queries.

### Cited Findings
- [LIKELY, correlational] Branded web mentions correlate 0.664 with AIO visibility and YouTube mentions about 0.737 with visibility across ChatGPT, AI Mode and AIO. Ahrefs notes "correlation ≠ causation". — [Ahrefs May 2025](https://ahrefs.com/blog/ai-overview-brand-correlation/); [TNW on Dec 2025 update](https://thenextweb.com/news/ahrefs-youtube-mentions-ai-visibility-brand-search)
- [LIKELY but contested] AI engines favour earned third-party editorial sources over brand-owned content (Sept 2025). This is partly query-dependent per a 2026 rebuttal. — [arXiv 2509.08919](https://arxiv.org/pdf/2509.08919); [arXiv 2603.20062](https://arxiv.org/html/2603.20062v1)
- [PROVEN] Google says seeking inauthentic mentions across the web is "not as helpful as it seems" because AI features run on its quality and spam systems. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [PROVEN] Expired domain abuse and site reputation abuse are spam (buying old domains, or placing content on high-authority hosts mainly for their ranking signals). Spam reports can now feed manual actions (Apr 2026). — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies); [Updates log](https://developers.google.com/search/updates)
- [SPECULATIVE, vendor reviews, 2025-2026] **HARO replacements**:
  - **Source of Sources**: free daily email from HARO founder Peter Shankman; no interface; filter by keyword in your inbox.
  - **Qwoted**: sources must apply and be approved. Free plan; paid tiers reported at about $99/month or from $149/month depending on the source.
  - **Featured.com**: acquired the HARO brand and relaunched helpareporter.com in April 2025. Backlinko measured an 18-day average turnaround (vendor data).
  - Others named: MentionMatch, ProfNet, SourceBottle, Muck Rack, Help a B2B Writer.
  - HARO/Connectively closed on 9 Dec 2024.
  - AI-generated pitches flood these platforms; pitches built on proprietary data are what still earn citations.
  — [Backlinko](https://backlinko.com/haro-alternatives); [Stork](https://www.stork.ai/blog/haro-alternatives-2026); [Search Engine Land guide](https://searchengineland.com/guide/haro-alternatives)
- [LIKELY] Reddit is the #1 cited domain across AI engines overall (Peec, Mar 2026), but its share of ChatGPT citations collapsed in Aug 2026 (multiple trackers). — [Peec](https://peec.ai/blog/top-domains-cited-by-ai-search-analysis-based-on-30m-sources); [OtterlyAI](https://insights.otterly.ai/reddit-citation-study/)
- [SPECULATIVE, single study, general software, not mobile apps] In ChatGPT software-recommendation answers, the most-cited domains mixed vendor sites with roundup and review sites (Capterra, PCMag). G2 appears in Perplexity's top domains. — [HackerNoon](https://hackernoon.com/chatgpt-and-claude-can-cite-very-different-parts-of-the-web-when-you-ask-for-software); [Peec](https://peec.ai/blog/top-domains-cited-by-ai-search-analysis-based-on-30m-sources)
- [LIKELY/SPECULATIVE] Self-promotional "best" listicles are cited but often help competitors, and sites built on them saw demotions starting around Jan 2026. — [Lily Ray](https://lilyraynyc.substack.com/p/why-calling-yourself-the-best-could); [Search Engine Land](https://searchengineland.com/has-google-demoted-listicles-485775)

### Inferences
None of these tactics has 2026 effect-size data for app sites. They are inference.

**Do, ranked by expected value per solo-developer hour:**
1. **Free client-side tools as linkable assets**: an EXIF/location metadata stripper, a "what does this photo reveal" checker, a file hash checker, an AES encrypt/decrypt demo, a password or passphrase generator. Pitch them to privacy newsletters, r/privacy-style communities (following each subreddit's rules on self-promotion and disclosing that you are the developer), and "best free privacy tools" roundups.
2. **One original data study per quarter.** Examples: analyse App Store privacy "nutrition labels" across the top 50 photo-vault apps (tracking, data linked to you, ads); test which vault apps survive iCloud backup or restore; survey how people hide photos. Pitch it through Source of Sources, Qwoted and Featured, and to journalists covering iPhone privacy.
3. **YouTube**: short demos of the calculator disguise, decoy vault and break-in photos, plus outreach to iOS and privacy YouTubers for reviews. YouTube mentions correlate most with AI visibility.
4. **Consistent entity profiles**: App Store listing, Product Hunt launch, AlternativeTo listing (as an alternative to Private Photo Vault, Keepsafe and others), Crunchbase or Wikidata-style entries only where legitimately notable, and GitHub for open-sourced tools. Use the same name, description and URL everywhere.
5. **Expert commentary**: answer journalist queries on iPhone privacy and photo security to earn mentions on news and how-to sites.

**Avoid:**
- Bought links and PBNs.
- Expired-domain redirects.
- "Guest posts" on parasite subfolders.
- Mass directory submissions.
- AI-written Reddit or Quora answers and sockpuppets.
- Incentivized App Store reviews (also an Apple and Google review-policy problem).
- Self-ranked "best vault apps" lists without real methodology and disclosure.

### Gaps
- I found no 2025-2026 quantitative data on Product Hunt, AlternativeTo or directory listings and their effect on rankings or AI citations.
- I found no data on Reddit participation ROI for app installs.
- No reliable outcome statistics exist for journalist-request platforms; the turnaround figures are vendor claims.

## 10. Realistic timelines and benchmarks for a new domain (2025-2026)

### Takeaway
Expect:
- Indexing of first pages: days to weeks (Google's stated range).
- First long-tail rankings and clicks: about 3-6 months.
- Meaningful channel traffic: about 6-12 months, and longer for competitive "best photo vault app" terms.

Google denies a formal "sandbox", but new sites rank slowly in practice for lack of links and history. Core-update recovery or reassessment can take months. AI citations can come earlier for niche questions with few good sources, but this is inference with no benchmark data. I found no rigorous 2025-2026 cohort study of new-domain growth curves.

### Cited Findings
- [PROVEN] Crawling takes "a few days to a few weeks". Requesting indexing does not guarantee inclusion. — [Google](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [PROVEN] After quality improvements, "it could take several months for our systems to learn and confirm" changes, possibly not until the next core update. — [Google: core updates](https://developers.google.com/search/updates/core-updates)
- [SPECULATIVE, vendor consensus, 2026] Typical new-site timelines: first meaningful long-tail rankings at 3-6 months; traffic becomes a meaningful channel at 6-12 months; competitive keywords take 12+ months; very specific or local queries can rank within weeks. — [BloggersPassion](https://bloggerspassion.com/how-long-does-it-take-to-rank-on-google/); [ValueStream AI](https://valuestreamai.com/blog/seo-for-new-website-first-90-days-2026); [iDesign Collective](https://idesigncollective.com.au/blog/how-long-does-it-take-for-a-new-website-to-rank-on-google/)
- [OLD, secondhand] Ahrefs' new-URL studies (2017 and later updates) found only a small share of new pages reach Google's top 10 within a year: about 5.7% in one version and about 1.74% in another. The two versions are not comparable. — [BloggersPassion summary](https://bloggerspassion.com/how-long-does-it-take-to-rank-on-google/); [Ahrefs original](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- [SPECULATIVE] Google denies a formal sandbox. Vendors attribute new-site slowness to missing links and history. — [BloggersPassion](https://bloggerspassion.com/how-long-does-it-take-to-rank-on-google/)
- [PROVEN] AI-side latency is short once a site is crawlable. OpenAI says robots.txt changes reach search in about 24h, as does Perplexity. — [OpenAI](https://developers.openai.com/api/docs/bots); [Perplexity](https://docs.perplexity.ai/guides/bots)
- [SPECULATIVE, secondhand; exact source uncertain] Bing WMT guides say AI Performance data appears about 24h after a site is added (sites can be imported from Search Console). — e.g. [Similarweb](https://aisearch.similarweb.com/blog/bing-ai-performance-tool/); [Adobe guide](https://experienceleague.adobe.com/en/docs/brand-visibility-learn/tutorials/measurement/bing-webmaster-tools-ai-performance-report)
- [LIKELY] A cautionary curve: NationalToday's AI section surged around the March 2026 core update, then collapsed after a manual action (2026). Fast "Mt. AI" growth curves can reverse abruptly. — [GSQi](https://www.gsqi.com/marketing-blog/when-mt-ai-crumbles-chatgpt-follows/)

### Inferences
These are planning benchmarks for quantumphotovault.com, all inference.

| Period | Expected stage | Milestones |
|---|---|---|
| Month 0-1 | Indexing | Sitemaps in GSC and Bing WMT; IndexNow live; hub pages and 10-20 cornerstone guides plus 2-3 tools indexed; zero to minimal clicks |
| Months 1-3 | Long-tail impressions | Rising impressions on long-tail iPhone privacy queries; first Bing/Copilot citations possible (watch AI Performance); first Google Gen-AI report impressions |
| Months 3-6 | First clicks | Clicks from long-tail and tool queries; first earned links from tools and the data study; first ChatGPT or Perplexity mentions for niche prompts |
| Months 6-12 | Compounding or stalling | Growth if links and mentions accumulate. Track indexed-to-submitted ratio, impressions per page, AI impression share, Bing citations, and App Store installs from web referrals. Each core update (expect about 3-4 a year) is a checkpoint. |

- Kill or merge signals:
  - Pages still not indexed after 8-12 weeks.
  - Pages with impressions but no clicks for 3+ months on AIO-heavy queries (rework toward actionable, tool or download intent).
  - A rising share of "Crawled - currently not indexed" (slow the pipeline down).

### Gaps
- I found no rigorous, independent 2025-2026 dataset of growth curves for new content sites. Timelines are vendor consensus.
- There is no benchmark for time-to-first-AI-citation for new domains.
- I could not confirm the Ahrefs new-URL percentages from the current Ahrefs page, only from a secondary summary.
