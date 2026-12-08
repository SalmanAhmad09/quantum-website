# Content backlog

The engine's queue of page ideas. It reads this every run, marks what it ships, and adds ideas it finds (with the evidence). People can edit it too: put something at the top to have it written next.

- **Status:** `todo` (ready), `doing` (in an open pull request), `done` (live), `later` (needs something first), `skip` (decided against, with the reason).
- **Score** comes from the strategy report's 50-page plan (demand × install intent × winnability, 1–125) where one exists.
- One row per search intent. Variations of the same question belong in the same row, not new rows.

| Status | Query | Type | Cluster | Score | Notes |
|---|---|---|---|---|---|
| todo | photo vault recovery: what you can and can't get back | guide | vault problems | 64 | Recovery vendors and forums answer this today. Cover deleted app, lost passcode and lost phone, app by app where vendors document it (Keepsafe, Private Photo Vault). Different intent from forgot-photo-vault-password (passcode) and move-photo-vault-to-new-iphone. Autocomplete 2026-12-07: "photo vault recovery without backup", "… iphone", "… icloud", "… online", "how to recover photos from photo vault", "app lock photo vault recovery without backup". Strongest new-page candidate once the cap allows. |
| todo | can you lock photos on iphone | guide | hiding and locking | 60 | Yes/no phrasing dominates autocomplete ("can you lock photos on iphone", "lock individual photos"). Answer: not per photo; hide them, lock the Hidden album, lock the Photos app, or use a vault. Check overlap with guides/hide-photos-on-iphone and keep this one about locking. |
| todo | is a photo vault app safe | learn | choosing a vault | 60 | Eight checks a reader can do (privacy label, account, cloud, encryption claims, ads, recovery). App Store listings and a parent-safety review rank today. Different intent from compare/how-to-choose-a-photo-vault-app (buying guide). Autocomplete 2026-12-08: "is photo vault safe from hackers", "can photo vault be hacked", "is private photo vault safe", "is keepsafe secure / legit", "can keepsafe see my pictures": this intent; answer app-named variants with dated facts in a section, not separate pages. Strong new-page candidate when the cap allows. |
| done | can the hidden album have its own passcode | learn | hidden album | 60 | Answered as a section of learn/is-the-hidden-album-safe (refresh 2026-12-06, merged in #5), not a page of its own: one short "no", then the alternatives, which belong next to the album's other limits. Autocomplete 2026-12-06: "hidden album different passcode", "change hidden album passcode", "how to set hidden album passcode", "hidden album password". Revisit only if Search Console shows these queries landing elsewhere. |
| todo | hide photos in messages on iphone | guide | hiding and locking | — | Autocomplete 2026-12-06: "how to hide photos on iphone messages". Likely Shared with You photos appearing in Photos, and Messages previews. Verify iOS 27 settings first; check it's a separate intent from hide-photos-on-iphone. |
| todo | photo vault app not opening after update | guide | vault problems | 60 | Calculator+ users locked out after iOS 14.5 (PiunikaWeb, 2021). Neutral troubleshooting first; no blame. Autocomplete 2026-12-06 adds "calculator photo vault not working" and "vault app iphone not working": same intent, one page. |
| todo | decoy vault and decoy password explained | learn | decoy vaults | 50 | Explain how decoys work and their limits (plausible deniability, what a decoy can't hide). Link /features/decoy-vault/. |
| todo | are iphone photos encrypted | learn | encryption | — | "can you encrypt photos on iphone" appeared for 30 autocomplete inputs. Data Protection on device, iCloud standard vs Advanced Data Protection, what "encrypted" does and doesn't stop. |
| todo | private photo vault alternatives | compare | choosing a vault | 60 | Fair and sourced: say we make Quantum, give dated facts for every app, no self-awarded first place. AlternativeTo ranks today. |
| todo | keepsafe alternatives | compare | choosing a vault | 60 | Same rules as above. Keepsafe resets PINs by emailed code and moves only synced items (its help pages). |
| todo | hide photos on ipad | guide | hiding and locking | — | iPad-specific steps (iPadOS 27); family iPads are a common reason. |
| todo | hidden album missing on iphone | guide | hidden album | 30 | "Where did the Hidden album go" questions after iOS updates; Show Hidden Album setting. Hub that links the long tail. |
| todo | how to lock apps on iphone | guide | apps | 30 | Lock and hide apps (iOS 18 and later). Hub page; Apple holds the head term, so write the most complete version. |
| todo | can you store your passport on iphone | learn | documents | 64 | Wallet Digital ID vs a photo vs a vault. Check overlap with guides/hide-passport-and-id-photos-on-iphone; this one is about storing and using ID, not hiding photos. |
| todo | free vs paid photo vault apps | learn | choosing a vault | — | "free" appears in 124 suggestions. Honest: what ad-supported and freemium vaults trade away, and what a paid one does. State our price plainly. |
| later | best photo vault app for iphone | compare | choosing a vault | 50 | Needs hands-on testing evidence for every app and ownership disclosed in the text. Owner to decide when. |
| later | intruder selfie apps: what they capture | learn | break-in photos | 60 | Check overlap with guides/see-who-tried-to-unlock-iphone first. |
| later | iOS 27 Identity Documents album | guide | documents | 40 | Partly covered by guides/hide-passport-and-id-photos-on-iphone; refresh that page instead unless the intent proves separate. |
| skip | how to find a hidden vault app on someone's phone | — | detection | — | Never list: helps someone get into another person's phone. |
| skip | hide photos from parents | — | — | — | Never list: framed around minors hiding from parents. |
| skip | hide videos on iphone | guide | hiding and locking | — | Same intent as hide photos on iPhone (the Hidden album covers videos); improve that page instead. |
| done | how to hide photos on iphone | guide | hiding and locking | 30 | guides/hide-photos-on-iphone. Refresh 2026-12-06 (locked-note method) merged in #2. |
| done | calculator vault apps | learn | calculator vaults | 80 | learn/calculator-vault-apps |
| doing | forgot photo vault password | guide | vault problems | 60 | guides/forgot-photo-vault-password. Refresh 2026-12-08 (in review): calculator vaults, "don't delete the app to reset it" (Apple, iOS 27), and a dated table of each app's documented reset (Keepsafe, Private Photo Vault, Calculator#, Calculator Lock by ZipoApps). Autocomplete 2026-12-08: "calculator vault forgot password", "… reset password", "… password reset without losing data", "forgot calculator password iphone", "calculator forgot password code", "keepsafe forgot pin": all this intent. Back to `done` when merged. |
| done | move photo vault to new iphone | guide | vault problems | 60 | guides/move-photo-vault-to-new-iphone. Refresh 2026-12-07 (merged in #7): "will it transfer?" answered up front with a table by type of vault, Apple's Keychain "this device only" reason, and calculator vaults. Autocomplete 2026-12-07: "will/does photo vault transfer to new phone", "private photo vault transfer to new phone", "calculator photo vault transfer to new phone": all this intent. Back to `done` when merged. |
| todo | photo vault transfer to computer | guide | vault problems | — | Autocomplete 2026-12-07: "photo vault transfer to computer", "photo vault app transfer to computer", "photo vault usb transfer". Different intent from moving to a new iPhone: getting vault files onto a Mac or PC (export, then Finder, AirDrop or a cable). Verify Apple's file-transfer steps for iOS 27 first. |
| done | hide passport and id photos on iphone | guide | documents | 64 | guides/hide-passport-and-id-photos-on-iphone |
| done | hide photos from shared library | guide | hiding and locking | — | guides/hide-photos-from-shared-library |
| done | see who tried to unlock my iphone | guide | break-in photos | 60 | guides/see-who-tried-to-unlock-iphone |
| done | aes 256 encryption explained | learn | encryption | — | learn/aes-256-encryption |
| done | is the hidden album safe | learn | hidden album | — | learn/is-the-hidden-album-safe |
| done | quantum vs hidden album | compare | choosing a vault | — | compare/quantum-vs-hidden-album |
| done | how to choose a photo vault app | compare | choosing a vault | — | compare/how-to-choose-a-photo-vault-app |
