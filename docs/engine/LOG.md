# Engine log

One entry per run, newest first. The engine appends here; people can too. Keep each entry short:

```
## YYYY-MM-DD · new | refresh | skip
- Query: "…" → page (or the page refreshed)
- Why: the data that picked it (Search Console numbers, autocomplete, backlog score, SERP gaps)
- Result: pull request title, or why the run was skipped
- Follow-ups: ideas added to the backlog, things the reviewer should check
```

## 2026-12-06 · refresh
- Query: "how to hide photos on iphone" → /guides/hide-photos-on-iphone/ (new section: locked note with a custom password)
- Why: weekly cap reached (11 new pages in 7 days, cap 4), so a refresh. No Search Console or Bing data yet. The hub skipped the only free, built-in way to put photos behind a password the iPhone doesn't share, and sent "someone knows my passcode" straight to a vault app, against the free-first rule. Pages ranking for the query (How-To Geek, groovyPost, PetaPixel and others) cover the locked-note method. Autocomplete also shows "hidden album iphone passcode/password/face id only".
- Result: "Refresh: hide-photos-on-iphone (adds the free locked-note method, iOS 27)"
- Follow-ups: backlog row added for "hide photos in messages on iphone"; the "hidden album own passcode" row now notes the overlap. Reviewer: try the Notes steps on an iOS 27 device, especially the Attachments button's library option, which Apple's page doesn't name.

## 2026-12-05 · setup
- The first 11 articles were written and fact-checked by hand during the site build, before the engine existed. They are listed as `done` in BACKLOG.md.
- Discovery has no Search Console or Bing data until the site is live and those accounts are connected (docs/OWNER-TASKS.md). Until then the engine works from BACKLOG.md and autocomplete.
