# Engine log

One entry per run, newest first. The engine appends here; people can too. Keep each entry short:

```
## YYYY-MM-DD · new | refresh | skip
- Query: "…" → page (or the page refreshed)
- Why: the data that picked it (Search Console numbers, autocomplete, backlog score, SERP gaps)
- Result: pull request title, or why the run was skipped
- Follow-ups: ideas added to the backlog, things the reviewer should check
```

## 2026-12-12 · new (second run)
- Query: "is photo vault safe" → /learn/is-photo-vault-safe/ (new explainer)
- Why: the cap allows a new page (1 of 7 this week). Search Console (136 impressions, 65 queries) still lists only AES-256 crack-time queries, which /learn/aes-256-encryption/ and the crack-time tool answer, plus two navigational ones. So the top `todo` row, "is a photo vault app safe" (score 60), named as the next new page in the previous run. Today's report has its biggest autocomplete set (about 20 phrasings: "is photo vault safe from hackers / to use iphone / secure / reliable", "can photo vault be hacked", "can photo vault see your pictures", "is keepsafe safe / secure / legit", "is private photo vault safe / encrypted / legit"). The pages ranking now are App Store listings (some calling rivals unsafe), Keepsafe's own help pages, a data-broker site's undated review, and parent-monitoring reviews; none separates the four risks, explains who can read a cloud copy, or shows how to check what a vault app contacts.
- Result: "New explainer: Is a photo vault app safe? Four risks, and how to check yours"
- Follow-ups: kept distinct from compare/how-to-choose-a-photo-vault-app (buying checklist, before install); this page is for an app you already use, and links there for the label walkthrough. compare/how-to-choose-a-photo-vault-app and learn/calculator-vault-apps now link to it (body and `related`; no fact changed, so `updated` is unchanged). VERIFIED-FACTS gains "App Privacy Report network activity, Data Protection defaults, privacy-label definitions". Keepsafe's help center returns 403 again: its AES-256 and "not completely zero-knowledge" wording comes from search snippets; the reviewer should open both links. On a device, check whether Quantum shows up under App Network Activity, since the page says it will show the domain its usage statistics go to.

## 2026-12-12 · new
- Query: "photo vault recovery" → /guides/photo-vault-recovery/ (new guide)
- Why: first day the weekly cap allows a new page (0 of 7). Search Console (136 impressions, 65 queries) lists only AES-256 crack-time queries, which /learn/aes-256-encryption/ and the crack-time tool already answer, plus "quantumlock" and "quantum support" (navigational). So the highest-scoring `todo` backlog row: photo vault recovery (64), flagged in four earlier runs as the strongest new-page candidate. Autocomplete returns about 30 recovery phrasings ("recover deleted photos from vault app", "accidentally deleted photo vault app iphone", "keepsafe recover deleted items", "private photo vault recovery without backup", "calculator vault recover photos"). The pages ranking now are recovery-software sellers (CleverFiles, Wondershare, Stellar, Tenorshare), App Store "photo recovery" apps and Apple Community threads with no answer; none names what each vault app documents, separates offloaded from deleted, or warns that restoring a backup erases the iPhone.
- Result: "New guide: Photo vault recovery: get deleted vault photos back (iOS 27)"
- Follow-ups: the hide-photos-from-shared-library row is now `done` (#16). forgot-photo-vault-password and move-photo-vault-to-new-iphone now link to it (body and `related`; no fact changed, so `updated` is unchanged). "Is a photo vault app safe" gains today's autocomplete and is the top candidate for the next new page. VERIFIED-FACTS gains "Missing, offloaded and deleted apps; iCloud Backup retention". Reviewer: Keepsafe's help center returns 403 to the fetcher, so its Trash wording comes from search snippets plus its App Store listing; open the two help links. On an iOS 27 device, check that the toggle at Settings › [your name] › iCloud › iCloud Backup reads "Back Up This iPhone", and that re-downloading an offloaded app brings its data back.

## 2026-12-11 · refresh
- Query: "hide photos from shared library iphone" → /guides/hide-photos-from-shared-library/ (new sections: leave the Shared Library or close it; Shared Albums are a different feature)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. Search Console (94 impressions, 52 queries) lists only AES-256 crack-time queries without a page of their own, and /learn/aes-256-encryption/ already answers them with worked numbers (refreshed in #11), so another pass there would be fake freshness. Today's autocomplete seeds "hide photos shared library" and "icloud shared library hide" return about 40 phrasings the page didn't answer: leaving ("leave shared library iphone", "can't leave", "stuck", "turn off shared library") and Shared Albums ("shared library vs shared album", "hide shared album", "remove photos from a shared album"). The pages ranking for these are Apple Community threads, an AppleInsider comparison and a thin explainer; none covers iOS 27's new Shared Albums (Delete From All Devices, Anyone with the Link, Make Album Temporary) or the 7-day copy rule as a privacy issue.
- Result: "Refresh: hide-photos-from-shared-library (adds: leave the Shared Library, and Shared Albums vs Shared Library)"
- Follow-ups: the AES row is now `done` (#11). The decoy-vault row gains autocomplete evidence. VERIFIED-FACTS gains "Leaving or deleting a Shared Library" and "Shared Albums (iOS 27)". Skipped the Search Console query "can a user see who i locked their iphones" (3 impr., pos 5): ambiguous, and the likely reading is about someone else's iPhone, which the Never list rules out. Reviewer: on an iOS 27 device, check that the album's More button shows Leave Shared Album for an invited participant.

## 2026-12-10 · refresh
- Query: "has aes 256 been cracked" / "can aes 256 be cracked" → /learn/aes-256-encryption/ (new section: Has AES-256 been cracked?)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. This is the first run with Search Console data: 54 impressions, and the only queries with no page of their own are three AES-256 cracking questions, two of which Google already answers with this page at position 10–11. The page answered them in one FAQ line. The pages ranking now are 2009–2017 news stories with "cracked" headlines, a 2011 1Password post and vendor blogs; none puts all the published attacks side by side with what each needs.
- Result: "Refresh: aes-256-encryption (adds: has AES-256 been cracked? Every published attack and what it needs)"
- Follow-ups: the is-the-hidden-album-safe row is now `done` (#10). The "how to lock apps on iphone" row gains about 50 autocomplete phrasings. VERIFIED-FACTS gains "AES cryptanalysis". The engine can't edit `src/pages/`, so the suggested link from /tools/encryption-crack-time/ to the new section is in the PR body for a person to add. Reviewer: IACR ePrint and Springer block the fetcher, so the biclique and related-key figures are cross-checked from search abstracts, 1Password, Schneier and Microsoft Research instead; open the two ePrint links to confirm.

## 2026-12-09 · refresh (second run)
- Query: "is the hidden album on iphone safe" → /learn/is-the-hidden-album-safe/ (new section: can the Hidden album be hacked or leaked?)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. Search Console: 9 impressions, 7 queries, none listed. Autocomplete returns about ten "hacked / leaked" and "can apps see hidden photos" phrasings, which the page never answered head-on (the backlog row flagged it). The pages ranking now are forum threads, a VPN blog and App Store listings, with no sources, nothing on full-access apps and nothing on how the 2014 iCloud leak happened.
- Result: "Refresh: is-the-hidden-album-safe (adds: can the Hidden album be hacked or leaked, and can apps see hidden photos?)"
- Follow-ups: the "hidden album missing" and "how to hide photos on iphone" rows are now `done` (#9). VERIFIED-FACTS gains "How hidden photos can leak" (includeHiddenAssets, limited library, compromised-account signs, the 2014 advisory, Lockdown Mode). Reviewer: if possible, check on an iOS 27 device whether an app with full photo access receives hidden photos.

## 2026-12-09 · refresh
- Query: "how to hide photos on iphone" → /guides/hide-photos-on-iphone/ (new section: find your hidden photos again, including album missing and without Face ID)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. Search Console shows 9 impressions over 7 queries, none listed in the report. Autocomplete returns about 25 find/view/missing phrasings of the hidden-photos seeds ("how to find", "where are hidden photos on iphone", "hidden album not showing", "cant find hidden album", "disappeared", "without face id"), which the page answered in one step. The top result (How-To Geek, updated January 2025) gives iOS 18 steps and skips iCloud, Mac, Recently Deleted and Recovered. This also folds in the backlog row "hidden album missing on iphone" instead of a near-duplicate page.
- Result: "Refresh: hide-photos-on-iphone (adds: find your hidden photos again, album missing, without Face ID)"
- Follow-ups: the forgot-photo-vault-password row is now `done` (#8). The backlog gains "show someone one photo without them swiping", and more evidence for "can you lock photos on iphone" (top new-page candidate with photo vault recovery) and for a "hacked" answer on is-the-hidden-album-safe. VERIFIED-FACTS gains finding hidden photos, the Recovered collection and iCloud Photos setup. Reviewer: on an iOS 27 device, check that a failed Face ID on the Hidden album offers the passcode.

## 2026-12-08 · refresh
- Query: "forgot photo vault password" → /guides/forgot-photo-vault-password/ (adds calculator vaults, "don't delete the app to reset it", and a dated table of each app's documented reset)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. No Search Console or Bing data yet. Autocomplete returns ten-plus calculator-vault phrasings of this intent ("calculator vault forgot password", "forgot calculator password iphone", "calculator forgot password code", "… reset without losing data") and "keepsafe forgot pin", none answered. The pages ranking now are forum threads, recovery-tool sellers and an unsourced rival guide.
- Result: "Refresh: forgot-photo-vault-password (adds calculator vaults, "don't delete the app", and each app's documented reset)"
- Follow-ups: the "is a photo vault app safe" row has new autocomplete evidence. VERIFIED-FACTS gains Apple's iOS 27 delete-app wording. The two `doing` rows merged in #5 and #7 are now `done`. Reviewer: open Keepsafe's help article and confirm the emailed-code reset, because the fetcher gets a 403 there.

## 2026-12-07 · refresh
- Query: "move photo vault to new iphone" → /guides/move-photo-vault-to-new-iphone/ (answers "will my photo vault transfer?" up front; adds calculator vaults)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. No Search Console or Bing data yet. Autocomplete returns seven "will/does photo vault transfer to new phone" phrasings, including private photo vault and calculator photo vault, which the page didn't answer head-on. The pages ranking now give no Apple-sourced reason why a vault app arrives but won't open.
- Result: "Refresh: move-photo-vault-to-new-iphone (answers "will my photo vault transfer?", adds calculator vaults)"
- Follow-ups: backlog row added for "photo vault transfer to computer"; the "photo vault recovery" row has new autocomplete evidence and is the top new-page candidate when the cap allows. Keepsafe's help center returns 403 to the fetcher. Reviewer: optionally confirm on a device that the Hidden album arrives after a direct Quick Start transfer with iCloud Photos off.

## 2026-12-06 · refresh (second run)
- Query: "is the hidden album on iphone safe" → /learn/is-the-hidden-album-safe/ (new section: can the Hidden album have its own passcode?)
- Why: weekly cap reached (11 new pages in 7 days, cap 7), so a refresh. No Search Console or Bing data yet. Autocomplete for "hidden album passcode" returns "different passcode", "change … passcode", "how to set … passcode" and "password": an intent the page touched in one sentence. Its only answer for "someone knows my passcode" was a paid vault; it now gives the two free options first. Folds in the backlog row "can the hidden album have its own passcode" instead of a near-duplicate page.
- Result: "Refresh: is-the-hidden-album-safe (adds: can the Hidden album have its own passcode?)"
- Follow-ups: "calculator photo vault not working" noted on the "vault app not opening" row. Reviewer: on an iOS 27 device with Stolen Device Protection set to Always and Photos locked, check that Photos won't open with the passcode at home, and whether the Hidden album prompt inside Photos still accepts the passcode.

## 2026-12-06 · refresh
- Query: "how to hide photos on iphone" → /guides/hide-photos-on-iphone/ (new section: locked note with a custom password)
- Why: weekly cap reached (11 new pages in 7 days, cap 4), so a refresh. No Search Console or Bing data yet. The hub skipped the only free, built-in way to put photos behind a password the iPhone doesn't share, and sent "someone knows my passcode" straight to a vault app, against the free-first rule. Pages ranking for the query (How-To Geek, groovyPost, PetaPixel and others) cover the locked-note method. Autocomplete also shows "hidden album iphone passcode/password/face id only".
- Result: "Refresh: hide-photos-on-iphone (adds the free locked-note method, iOS 27)"
- Follow-ups: backlog row added for "hide photos in messages on iphone"; the "hidden album own passcode" row now notes the overlap. Reviewer: try the Notes steps on an iOS 27 device, especially the Attachments button's library option, which Apple's page doesn't name.

## 2026-12-05 · setup
- The first 11 articles were written and fact-checked by hand during the site build, before the engine existed. They are listed as `done` in BACKLOG.md.
- Discovery has no Search Console or Bing data until the site is live and those accounts are connected (docs/OWNER-TASKS.md). Until then the engine works from BACKLOG.md and autocomplete.
