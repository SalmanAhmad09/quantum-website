# Content style guide

Every guide, explainer and comparison on the site follows this guide, whether a person or the daily engine writes it. Product facts and banned words are in [BRIEF.md §2](BRIEF.md#2-the-product-we-are-selling-facts-only-never-embellished). Where this guide and a later entry in [DECISIONS.md](DECISIONS.md) disagree, the decision wins.

## 1. The rule above all rules

**Solve the reader's problem completely, even if they never install Quantum.** Put the free or built-in fix first. Recommend Quantum only where it genuinely does more, and say plainly what that is. A reader who leaves with their problem solved and trusts us is worth more than one who feels sold to.

## 2. Pick one intent per page

- Each page answers **one** search intent (its `query`). Similar wordings of the same question belong on the same page, never on separate pages. Google calls near-duplicate pages written for every query variation *scaled content abuse*.
- Before writing, check that no existing page already covers the intent. If one does, **improve that page** and add a changelog line instead of writing a new one.
- **Good targets for a new site.** These are long-tail problems, specific needs and questions that forums, stale articles and small sites answer badly:
  - vault-app problems
  - hiding things from family or a Shared Library
  - ID and passport photos
  - intruder photos
  - decoy vaults
  - calculator vaults
  - "is X safe"
- **Poor targets for now.** The head terms are held by Apple and the big publishers. See `docs/reports/` for the ranked list.

## 3. Page types and their shape

| Type | Folder | Use for | Shape |
|---|---|---|---|
| Guide | `src/content/guides/` | How to do something, or fix a problem | Short answer → steps for each method (free first) → when a vault app helps → FAQ |
| Explainer | `src/content/learn/` | What something is, how it works, is it safe | Short answer → plain explanation → numbers and examples → limits and caveats → FAQ |
| Comparison | `src/content/compare/` | X vs Y, alternatives, how to choose | Short answer and verdict by use case → table → section per criterion → who should pick what → FAQ |

Every page has:
- the short answer (`answer`, 2 sentences);
- 3–5 key takeaways;
- H2 sections a reader can scan;
- at least 3 internal links to related pages;
- an FAQ of 3–6 real questions;
- sources;
- dates.

## 4. Front matter

```yaml
---
title: "How to Hide Photos on iPhone (iOS 27): Every Way, Ranked"   # H1, ≤ 90 chars
seoTitle: "How to Hide Photos on iPhone (iOS 27)"                   # optional; ≤ 51 chars (the site adds " · Quantum")
description: "Hide photos on iPhone with the Hidden album, a locked Photos app or a vault app. Steps for iOS 27, and what each method doesn't protect." # 70–160 chars
query: "how to hide photos on iphone"
published: 2026-12-05
updated: 2026-12-05
checkedOn: "27.2"          # guides: the iOS version the steps were checked against
answer: "…two sentences that fully answer the query…"
takeaways: ["…", "…", "…"]
cta: hide                  # hide | calculator | decoy | breakins | documents | encryption | switch | none
faq:
  - q: "Can someone see my hidden photos?"
    a: "…≤ 60 words, plain text…"
sources:
  - title: "Hide photos and videos on iPhone"
    url: "https://support.apple.com/en-us/104987"
    publisher: "Apple Support"
related: ["guides/lock-apps-on-iphone", "learn/is-the-hidden-album-safe"]
shot: home                 # optional capture from src/assets/app/iphone
art: hide                  # optional illustration (a scene name from src/lib/art.ts); left out, it follows `cta`
shotAlt: "…"
changelog:
  - date: 2026-12-05
    note: "First published."
---
```

The build rejects pages that are missing required fields, have badly formed dates, or list no sources.

`reviewedBy` is set **only** after a person has actually reviewed the page. The page then says so.

## 5. Accuracy

- **iOS steps.** Every step comes from Apple's current documentation (Apple Support or the iPhone User Guide) for the iOS version in `src/config/site.ts` (`IOS.current`), and that page is cited. Use Apple's exact names in bold, for example **Settings › Apps › Photos** and **Collections › Utilities › Hidden**. Write paths with `<Path to="Settings > Apps > Photos" />`.
- **Facts and numbers.** Every number, date and claim about a law, a study or another company has a source in `sources`. Quote primary sources (Apple, NIST, the paper itself) over articles about them.
- **Competitors.**
  - State only verifiable, dated facts: the App Store listing, the app's own help pages, its privacy label.
  - Never disparage.
  - Security studies of vault apps (for example "Casing the Vault", 2022) tested Android and older versions. Describe them as such; never present them as current flaws of a named app.
- **Quantum.** Use only the facts in BRIEF §2.
  - Never write "unbreakable", "unhackable", "quantum-proof", "military-grade" or "100% secure".
  - Never invent ratings, reviews, user numbers or quotes.
  - State the free limit (10 items in a vault) and the Quantum Pro prices wherever you recommend the app. There is no free trial.
  - Never write "Data Not Collected" or "collects nothing": from 2.1 the app sends anonymous usage statistics (BRIEF §2, Privacy).
- **Uncertainty.** If you can't confirm something, leave it out or say plainly that it is unconfirmed. Never guess at a menu name.

## 6. Voice

- Plain US English, second person, warm and direct. Short sentences. One idea per paragraph.
- Lead with the answer, then the detail. No throat-clearing ("In today's digital world…").
- Be specific: numbers, menu names, versions, dates.
- Be calm about privacy. No fear-mongering, no shaming. Assume a good reason for wanting privacy.
- Avoid filler phrases such as "it's important to note", "in conclusion", "delve", "robust", "seamless", "game-changer" and "unlock the power".
- Headings say what the section gives you, e.g. "Lock the Hidden album with Face ID", not "Method 1".

## 7. Answer engines (Google AI Overviews, ChatGPT, Claude, Perplexity)

- The `answer` must stand alone as a quotable two-sentence answer.
- Open each H2 section with one sentence that answers that section's question.
- Use tables for comparisons and numbered steps for procedures, with the facts written out.
- Write quotable facts with numbers, units and dates, e.g. "Recently Deleted keeps photos for 30 days."
- Define each term the first time it appears.
- Don't write anything special "for AI". Google's guidance is that clear, accurate, helpful pages are what get cited.

## 8. The app on the page

- **Order.**
  1. Free and built-in methods first.
  2. Then a section such as "When a vault app is the better fix" that is honest about the trade-offs: the price, no passcode reset, export needed to switch phones.
- **Cards.** The layout adds one app card at the end, chosen by `cta`. You may add **one** `<CtaCard angle="…" />` mid-article, after the free methods. Never more than two cards in an article.
- **Links.** Link to feature pages (`/features/calculator-vault/`, `/features/decoy-vault/`, `/features/break-in-alerts/`, `/security/`) rather than straight to the App Store, so readers can learn more first.
- **Images.** Show the app with `<Shot name="…" alt="…">caption</Shot>` (captures listed in `src/assets/app/iphone/`). Alt text describes what is on screen.

## 9. MDX components (no import needed)

```mdx
<Steps>
1. Open **Photos** and tap **Collections**.
2. Scroll to **Utilities** and tap **Hidden**.
</Steps>

<Path to="Settings > Apps > Photos" />

<Callout type="tip|note|warning|privacy" title="Optional title">Text</Callout>

<CtaCard angle="hide|calculator|decoy|breakins|documents|encryption|switch" />

<Shot name="decoy" alt="A decoy vault with recipes and ordinary photos">The decoy vault</Shot>

<CompareTable caption="…" columns={['Quantum', 'Hidden album']} rows={[{ label: '…', values: [true, false] }]} />
```

## 10. Never

- Doorway pages, or one page per city, device or keyword variation.
- Fake freshness: changing `updated` without a real change. Every new `updated` needs a changelog line saying what changed.
- Self-promotional "best X apps" lists that rank Quantum first. Write fair buying guides instead.
- Content that helps someone spy on a partner, track a person or get into someone else's phone or vault.
- Pages on detecting or finding a vault app, or hidden photos, on someone else's phone.
- Anything framed as hiding things from parents or guardians, or written for children. Lead with adult situations: a partner scrolling, a phone handed over for repair, a Shared Library, a passport photo.
- Copied text: no more than one short quote (under 15 words) per source, in quotation marks.
- "QVault" anywhere. The app is **Quantum** or **Secret Photo Vault: Quantum**.

## 11. Before publishing (the engine runs this list too)

- [ ] Answers its one query fully; free fix first; nothing duplicated from another page.
- [ ] Every iOS step matches Apple's current page for `IOS.current`, and that page is in `sources`.
- [ ] Every fact has a source; nothing about Quantum goes beyond BRIEF §2; no banned words.
- [ ] Title ≤ 60 with suffix, description 70–160, one H1, H2s scannable, ≥ 3 internal links, FAQ 3–6.
- [ ] `npm run verify` passes (build plus SEO lint).
- [ ] A changelog entry exists for this publish.
