# Engine log

One entry per run, newest first. The engine appends here; people can too. Keep each entry short:

```
## YYYY-MM-DD · new | refresh | skip
- Query: "…" → page (or the page refreshed)
- Why: the data that picked it (Search Console numbers, autocomplete, backlog score, SERP gaps)
- Result: pull request title, or why the run was skipped
- Follow-ups: ideas added to the backlog, things the reviewer should check
```

## 2026-12-16 · refresh (third run)
- Query: "can you tell if someone tried to unlock your iphone" → /guides/see-who-tried-to-unlock-iphone/ (refresh)
- Why: the weekly cap is reached (7 of 7), so the run had to be a refresh. The AES-256 and shared-album pages were refreshed in the last two days, so touching them again would be fake freshness. Search Console shows "can a user see who i locked their iphones" (8 impressions, position 4.9, 0 clicks) on this page. Earlier runs skipped it as ambiguous, but today's autocomplete has the owner's version of the question in several wordings: "can you tell / see if someone tried to unlock your iphone", "how to know if someone tried to open my iphone". The page said only that there's no log. The ranking pages (Apple Community threads; Certo, October 2026; Clario, January 2026, both selling anti-spy apps) never mention the iPhone Unavailable waits or Face ID asking for the passcode.
- Result: "Refresh: see-who-tried-to-unlock-iphone (signs someone tried: iPhone Unavailable, Face ID, Pickups)"
- Follow-ups: the "Passcode attempts" section of VERIFIED-FACTS gains the iPhone Unavailable screen (105090), when Face ID needs the passcode (102381), Screen Time Pickups (iOS 27 guide) and the sign-in request (102606). The reverse reading ("will someone know you tried to unlock their iphone") stays out under the Never list. Reviewer checks:
  - On an iOS 27.2 device: do 4 wrong passcodes show "iPhone Unavailable" with a 1-minute wait?
  - Is the Pickups path Settings › Screen Time › **Daily Average**?
  - Confirm on the Platform Security page that "restarting doesn't reset an active delay"; the fetcher paraphrased it.

## 2026-12-16 · refresh (second run)
- Query: "if i hide the pictures in the shared album will it disappear" and "can i hide a shared album" → /guides/hide-photos-from-shared-library/ (refresh)
- Why: the weekly cap is reached (7 of 7), so the run had to be a refresh. Search Console (293 impressions, 106 queries) is again mostly AES-256 crack-time queries; learn/aes-256-encryption was refreshed yesterday (#32), so another pass would be fake freshness. The next-largest uncovered set is the shared-album one: "if i hide the pictures in the shared album will it dissapear?" (5 impressions, position 10.2) and "can i hide a shared album" (4, 9.8), both shown with this page. Today's autocomplete adds "can i hide photos in a shared album", "can you hide a shared album", "hide shared album iphone", "can you make a shared album private on iphone" and "can you delete photos from camera roll but keep in shared album". Apple republished its Shared Albums article (108314) and limits page (148868) on 2026-12-14 for iOS 27, and the iOS 27 user guide shows the page had Access Requests wrong. The ranking answers are Apple Community threads saying a shared album holds a separate copy, which Apple now documents only for iOS 26 and earlier.
- Result: "Refresh: hide-photos-from-shared-library (can you hide a shared album? + iOS 27 shared albums)"
- Follow-ups: VERIFIED-FACTS "Shared Albums (iOS 27)" gains the correction, the iOS 27 storage and full-resolution facts, and an updated not-documented list. Reviewer checks:
  - On an iOS 27 device: does a photo opened inside a shared album offer **Hide** in its More menu? Does hiding or deleting the original in your library change the album? The page says Apple doesn't document either.
  - Check that **Anyone with the Link** really admits people without approval, and that **Access Requests** appears only under **People You Choose**.
  - Check whether Photos › Collections › Reorder (iOS 26, 121870) lets you deselect Shared Albums on iOS 27. If it does, it answers "hide shared album section on iphone".
- "can a user see who i locked their iphones" (8 impressions, position 4.9) is still unclear and wasn't acted on.

## 2026-12-16 · refresh
- Query: "can you lock photos on iphone" (and "show someone one photo without them swiping") → /guides/hide-photos-on-iphone/ (refresh)
- Why: the weekly cap is reached (7 of 7), so the run had to be a refresh. Search Console (293 impressions, 106 queries) is again mostly AES-256 crack-time queries; learn/aes-256-encryption was refreshed yesterday (#32), so another pass would be fake freshness. The shared-album queries (9 impressions) are answered by hide-photos-from-shared-library. The highest-scored `todo` row, "can you lock photos on iphone" (score 60), says itself that it belongs on hide-photos-on-iphone, and the Guided Access row says the same. Today's autocomplete adds "can you lock certain / all / hidden photos", "… photos folder", "… google photos", "lock iphone photos album". The pages ranking now (MakeUseOf, February 2025; iPhone Life, June 2024, iOS 16/17) give Screen Time or Shortcuts workarounds or just repeat the Hidden album; none says plainly that iOS has no per-photo or per-album lock, and none covers Guided Access for showing one photo.
- Result: "Refresh: hide-photos-on-iphone (can you lock individual photos? + Guided Access for one photo)"
- Follow-ups: the hide-photos-in-messages and aes-256 rows are now `done` (#31, #32). VERIFIED-FACTS gains "Locking photos and albums (iOS 27)" and a Guided Access re-check. Search Console shows "can a user see who i locked their iphones" (8 impressions, position 4.9) on see-who-tried-to-unlock-iphone; the wording is unclear and may be about someone else's phone, so it wasn't acted on. Reviewer checks:
  - On an iOS 27 device: is the Guided Access menu called **Options** or **Session Settings**? Apple's page gives both, and so does the guide.
  - The seoTitle drops "(and Find)" to fit 60 characters with the suffix; the H1 and description still say "find".

## 2026-12-15 · refresh
- Query: "how long would it take a quantum computer to crack aes-256" → /learn/aes-256-encryption/ (refresh)
- Why: the weekly cap is reached (7 of 7), so the run had to be a refresh. Search Console (257 impressions, 99 queries) shows quantum crack-time queries with 0 clicks: "quantum computer password cracking time" (6 impressions, position 9.3), "how long would it take a quantum computer to crack aes-256" (5, 8.2) and "… 256 bit encryption" (4, 12.8). Neither the page nor the tool turned Grover's 2¹²⁸ steps into a time. Today's autocomplete adds "how fast can a quantum computer crack aes 256", "… 128-bit encryption" and "… my password". The shared-album queries are already answered by hide-photos-from-shared-library (its 2026-12-11 refresh).
- Result: "Refresh: aes-256-encryption (how long a quantum computer would take to crack AES-256)"
- Follow-ups:
  - The tool's `later` row (title and description) is still open, and it's a hand edit.
  - Reviewer checks:
    - NIST's 2²⁹⁸ / 2¹⁷⁰ ÷ MAXDEPTH figures: the fetcher lost the superscripts.
    - The AES-128 "about 7 months with a million machines" cell, which is honest under the stated assumptions but striking.
    - Gidney's Google Quantum AI affiliation.
  - Two sources couldn't be read: NIST's "On the practical cost of Grover" PDF (no PDF reader in CI) and IACR ePrint, which returned 403.

## 2026-12-15 · new
- Query: "how to hide photos in messages on iphone" → /guides/hide-photos-in-messages-on-iphone/ (new guide)
- Why: the cap allows a new page (6 of 7). Search Console (257 impressions, 99 queries) again lists mostly AES-256 crack-time and "has it been cracked" queries, which /learn/aes-256-encryption/ (refreshed 2026-12-10 for exactly this) and the crack-time tool answer; a further pass would be fake freshness. A later backlog row now tracks a possible title fix for the tool. The higher-scored `todo` rows still overlap existing pages or need a larger fact pass. "Hide photos in messages on iphone" is a `todo` row in the hiding cluster, with eight autocomplete phrasings today, and no page covers it: hide-photos-on-iphone is about the library, lock-apps-on-iphone about the app lock. The pages ranking now (PopSci, April 2024; TechRadar; OSXDaily) are about hiding text conversations or contact photos, and none mentions Shared with You putting texted photos in the Photos library, or Messages' own Recently Deleted.
- Result: "New guide: How to hide photos in Messages on iPhone (iOS 27), and keep them out of Photos"
- Follow-ups: the are-iphone-photos-encrypted row is now `done` (#30). hide-photos-on-iphone and lock-apps-on-iphone now link to the new guide (body and `related`; no fact changed, so `updated` is unchanged). VERIFIED-FACTS gains "Photos in Messages". Reviewer checks:
  - On an iOS 27 device, check the per-person switch name (**Show in Shared with You** per 102197; the user guide says "Shared with You") and how to empty Messages' Recently Deleted (the page says to check the on-screen options).
  - Check whether Undo Send works on a photo (Apple's page doesn't say; the guide says so).
  - Apple's user-guide pages were read through the fetcher past the navigation; they don't print a version, but their links use `/27/ios/27`.

## 2026-12-14 · new (second run)
- Query: "are iphone photos encrypted" → /learn/are-iphone-photos-encrypted/ (new explainer)
- Why: the cap allows a new page (5 of 7). Search Console (219 impressions, 91 queries) again lists only AES-256 crack-time queries, which /learn/aes-256-encryption/ and the crack-time tool answer, plus navigational ones. The higher-scored `todo` rows overlap existing pages (passport storage, "can you lock photos") or need a larger fact pass (the two compare rows). "Are iphone photos encrypted" is an uncovered `todo` row in the encryption cluster with today's second-largest autocomplete set (about 15 phrasings: "are iphone photos encrypted / secure / end to end encrypted", "are iphone hidden photos encrypted", "can you encrypt photos on iphone", "are icloud photos encrypted", "are iphones encrypted"). Existing pages answer pieces of it (ADP in the passport guide and the Hidden album explainer) but none answers it head-on. The pages ranking now are the EFF's iPhone guide (reviewed February 2025), an app-promoting blog, a 2014 news story and Proton marketing. None covers Messages (iMessage, RCS encryption from iOS 26.5, SMS), Shared Albums, the ADP metadata exception or the UK.
- Result: "New explainer: Are iPhone photos encrypted? On your phone, in iCloud and in Messages"
- Follow-ups: the lock-apps row is now `done` (#29). is-the-hidden-album-safe and aes-256-encryption now link to the new page (body and `related`; no fact changed, so `updated` is unchanged). VERIFIED-FACTS gains "Where iPhone photos are encrypted". Reviewer checks:
  - Open Apple's Data Protection overview and confirm the A14 / A9–A13 AES-256 vs AES-128 XTS line and "Photos use Data Protection by default". The fetcher returned a summary with quotes.
  - Check that Apple's UK notice (122234) is still current.
  - On a device, check the Advanced Data Protection path under Settings › [your name] › iCloud on iOS 27.2.

## 2026-12-14 · new
- Query: "how to lock apps on iphone" → /guides/lock-apps-on-iphone/ (new guide, covering lock and hide as one intent)
- Why: the cap allows a new page (4 of 7). Search Console (219 impressions, 91 queries) again lists only AES-256 crack-time queries, which /learn/aes-256-encryption/ and the crack-time tool answer, plus navigational ones. The higher-scored `todo` rows overlap existing pages (passport storage, "can you lock photos") or need a larger fact pass (the two compare rows). "How to lock apps on iphone" is a STRATEGY hub page and has today's largest uncovered autocomplete set (about 50 lock/hide/hidden-apps phrasings). The pages ranking now are Apple's Personal Safety page and 2024 third-party guides. None says there's no per-app passcode or what to do instead, and none lists where a hidden app still shows up.
- Result: "New guide: How to lock and hide apps on iPhone (iOS 27), and find them again"
- Follow-ups: decoy-vault row is now `done` (#20). hide-photos-on-iphone and calculator-vault-apps now link to the new guide (body and `related`; no fact changed, so `updated` is unchanged). VERIFIED-FACTS gains "Locking and hiding apps: details and limits (iOS 27)". Reviewer checks:
  - Open Apple's iOS 27 lock/hide page and confirm the default-browser and EU-marketplace limits. The fetcher returned only a summary.
  - The can't-lock list and the "where a hidden app still shows" list come from the October 2025 Personal Safety guide.
  - On a device, check whether a locked Messages app hides message text on the Lock Screen.
  - If Apple's iOS 27 Time Allowances page turns up, consider a short section on it.

## 2026-12-13 · new (second run)
- Query: "decoy vault" → /learn/decoy-vault-explained/ (new explainer)
- Why: the cap allows a new page (3 of 7 this week). Search Console (171 impressions, 71 queries) again lists only AES-256 crack-time queries, which /learn/aes-256-encryption/ and the crack-time tool answer, plus navigational ones; nothing there needs a page. The higher-scored `todo` rows overlap existing pages (passport storage, "can you lock photos", per earlier notes), and the two compare rows need a larger fact pass. "Decoy vault and decoy password explained" (50) is a listed good target in CONTENT-STYLE §2, and no page covers it: /features/decoy-vault/ sells Quantum's decoy but doesn't explain decoys in general or their limits. Autocomplete: "decoy vault meaning / apps", "keepsafe decoy vault", "photo vault decoy", "decoy password meaning", "duress password iphone". The pages ranking now are App Store listings and a parent-monitoring blog; none explains how a decoy can be discovered, separates decoy from duress, or says the iPhone has neither.
- Result: "New explainer: What is a decoy vault? How decoy passwords work, and what gives one away"
- Follow-ups: photo-vault-app-not-working is now `done` (#19). calculator-vault-apps and how-to-choose-a-photo-vault-app now link to it (body and `related`; no fact changed, so `updated` is unchanged). VERIFIED-FACTS gains "Passcode attempts, Erase Data, and decoy or duress codes". Reviewer: Keepsafe's help center returns 403 again, so "Decoy Vault is a Premium feature" and its setup steps come from search snippets; open both help links. On a device, open Quantum with the decoy passcode and check that nothing in its Settings reveals a decoy, since the page tells readers to check this in any app.

## 2026-12-13 · new
- Query: "photo vault app not working" → /guides/photo-vault-app-not-working/ (new guide)
- Why: the cap allows a new page (2 of 7 this week). Search Console (171 impressions, 71 queries) again lists only AES-256 crack-time queries, which /learn/aes-256-encryption/ (refreshed in #11) and the crack-time tool answer, plus navigational ones; no page change would be more than fake freshness. Of the `todo` rows, the highest-scored ones overlap existing pages: "can you store your passport on iphone" (64) is mostly the Digital ID section of hide-passport-and-id-photos-on-iphone, and "can you lock photos on iphone" (60) would repeat hide-photos-on-iphone's lock methods (noted on its row). So "photo vault app not opening" (60, vault problems, a listed good target). Autocomplete: "photo vault not working / not opening", "calculator / private / keepsafe photo vault not working", "photo vault keeps crashing", "why is my photo vault app not working". The pages ranking now are Apple Community threads with no answer, App Store listings and a crash-report aggregator. None warns that the usual fix, which Apple's own page lists as step 4 (delete and redownload), erases a vault.
- Result: "New guide: Photo vault app not working or won't open? Safe fixes (iOS 27)"
- Follow-ups: forgot-photo-vault-password and photo-vault-recovery now link to it (body and `related`; no fact changed, so `updated` is unchanged). VERIFIED-FACTS gains "When an app won't open (iOS 27)". The "can you lock photos" row now notes the overlap with hide-photos-on-iphone and suggests a refresh instead. Reviewer: Apple Community and PiunikaWeb block the fetcher, so the Calculator+ 2021 case isn't cited; the history example uses Apple's 2017 QA1971 instead. On a device, check the force-restart wording if you want to name its button sequence (the page only links to it).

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
