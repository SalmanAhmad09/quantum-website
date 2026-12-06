# The daily content engine

Twice a day, at 01:23 and 13:23 UTC, a GitHub Actions workflow ([`.github/workflows/content-engine.yml`](../../.github/workflows/content-engine.yml)) does this:

1. **Discovers.** [`scripts/engine/discover.mjs`](../../scripts/engine/discover.mjs) pulls the last 28 days of Search Console and Bing data (once connected) and expands a few seed phrases through Google autocomplete. It compares everything against the existing articles and writes `.engine/opportunities.md`:
   - searches with impressions but no page;
   - pages close to the top;
   - pages with low click-through;
   - pages due for an iOS re-check;
   - phrasings no page covers;
   - whether this week's cap of new pages is reached.
2. **Writes.** Claude Code runs on your Claude subscription with the instructions in [`.claude/skills/content-engine/SKILL.md`](../../.claude/skills/content-engine/SKILL.md).
   - It picks **one** job: a new page, or a real upgrade to an existing one.
   - It researches the search results and Apple's documentation, then writes the page to [CONTENT-STYLE.md](../CONTENT-STYLE.md) using only facts from [BRIEF.md](../BRIEF.md).
   - It runs `npm run verify` and leaves a hand-off for you: what it did, why, and a fact-check table with sources.
3. **Checks.** [`scripts/engine/gate.mjs`](../../scripts/engine/gate.mjs) confirms Claude changed only articles and engine notes, then the full build and SEO lint run again.
4. **Opens a pull request** labelled `content-engine`, with a checklist, and **merges it straight away** while `ENGINE_AUTOMERGE` is on (it has been since 2026-12-06, [DECISIONS D19](../DECISIONS.md)). With it off, you review and merge. The [Deploy workflow](../../.github/workflows/deploy.yml) puts the merge live, and [`indexnow.yml`](../../.github/workflows/indexnow.yml) tells Bing and other IndexNow engines the page changed.

On a run when nothing clears the bar, it opens no pull request and says why in the run summary. That's intended: one strong page beats three thin ones.

Engine pull requests show no **Check** run. GitHub doesn't start workflows from a pull request that a workflow opened, so the engine runs the same checks itself before opening one.

## Turn it on

This needs the repository on GitHub and a Claude subscription (Pro, Max, Team or Enterprise).

1. In a terminal on your Mac, run `claude setup-token` and sign in. It prints a long-lived token.
2. On GitHub, open the repository's **Settings › Secrets and variables › Actions** and choose **New repository secret**. Name it `CLAUDE_CODE_OAUTH_TOKEN` and paste the token. Never put it in a file.
3. Open **Actions › Content engine › Run workflow** to try it once now, or wait for tomorrow's run.

Until the secret exists, the daily run skips itself without failing.

**Add search data once the site is live** (docs/OWNER-TASKS.md walks through each):

| What | Where it goes | Name |
|---|---|---|
| Search Console service-account key (JSON) | Secret | `GSC_SERVICE_ACCOUNT_JSON` |
| Search Console property | Variable | `GSC_PROPERTY`, e.g. `sc-domain:quantumlock.app` |
| Bing Webmaster Tools API key | Secret | `BING_WEBMASTER_API_KEY` |

## Settings (repository variables, all optional)

| Variable | Default | What it does |
|---|---|---|
| `ENGINE_MODEL` | `claude-opus-5-5` | The Claude model. |
| `ENGINE_EFFORT` | `high` | Reasoning effort: `low`, `medium`, `high` or `xhigh`. |
| `ENGINE_MAX_TURNS` | `120` | Hard cap on steps per run. |
| `ENGINE_NEW_PER_WEEK` | `4` (set to `7`) | Most new pages in any 7 days, counting open engine pull requests. Above it, the engine refreshes pages instead. |
| `ENGINE_MAX_OPEN_PRS` | `3` | Skip the daily run while this many engine pull requests wait for review. |
| `ENGINE_AUTOMERGE` | off (set to `true`) | `true` publishes without review. Pages still pass the gate, the content guard, the build and the SEO lint first. |

To pause the engine, open **Actions › Content engine › ⋯ › Disable workflow**. To steer it, put a row at the top of [BACKLOG.md](BACKLOG.md), or run the workflow by hand with a `topic`.

## Run it on your Mac instead

In the project folder, run `claude` and type `/content-engine`. It's the same skill. Run `npm run engine:discover` first if you want a fresh opportunities report. Locally, Claude asks before anything outside its usual permissions, and nothing opens a pull request; you review the changes yourself.

## Safety model

The engine reads arbitrary web pages every day, so it runs with tight limits:

- **Permissions.** Claude runs in `dontAsk` mode with an allow-list ([`.github/engine/claude-settings.json`](../../.github/engine/claude-settings.json)):
  - it can edit only `src/content/**`, `docs/engine/**`, `docs/VERIFIED-FACTS.md` and `.engine/`;
  - it can run only the content guard, `npm run verify` and the autocomplete helper;
  - it can search and fetch the web.
  Everything else is denied: no git push, no `gh`, no `curl`, no installs, no edits to scripts, workflows or config.
- **No code in articles.** [`scripts/check-content.mjs`](../../scripts/check-content.mjs) runs before every build. It rejects `import`/`export`, JavaScript expressions, scripts, event handlers and unsafe links. MDX can run code at build time, so this keeps a poisoned web page from turning into running code.
- **Separate jobs, separate tokens.** The job that runs Claude has only a read-only GitHub token. The job that pushes and opens the pull request never sees the Claude token. It re-applies the checked patch and re-checks it statically.
- **A deterministic gate.** [`gate.mjs`](../../scripts/engine/gate.mjs) decides from git, not from what Claude says it did. It fails the run if any file outside the allowed paths changed, if a file was deleted or renamed, or if `reviewedBy` was set.
- **Publishing.** With `ENGINE_AUTOMERGE` on, a page that passes every check goes live without a person reading it, so spot-check the site's new pages weekly. Set the variable to `false` to go back to reviewing each pull request.

## Costs

- **Claude.** Runs count against your Claude plan's usage limits; there's no separate API bill. Expect a run to take 15–30 minutes. If it crowds out your own use, lower `ENGINE_EFFORT`, or pick a different model with `ENGINE_MODEL`.
- **GitHub Actions.** A private repository on GitHub Free gets 2,000 minutes a month. Two engine runs a day at roughly 20–40 minutes each, plus the deploy and IndexNow after each publish, can pass that. When minutes run out, every workflow stops until the month resets, deploys included. To avoid it: make the repository public (standard runners are then free), drop to one run a day (delete one `cron` line), or raise GitHub's Actions budget.
- **Data.** Search Console, Bing Webmaster Tools, IndexNow and autocomplete are free.

## Files

| Path | Purpose |
|---|---|
| `BACKLOG.md` | Queue of page ideas (status, query, type, cluster, score, notes) |
| `LOG.md` | One entry per run, newest first |
| `seeds.txt` | Seed phrases for autocomplete discovery |
| `.engine/` (git-ignored) | Each run's scratch output: opportunities, PR text, the patch |
