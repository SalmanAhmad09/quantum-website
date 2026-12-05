# Quantum website

The website for [Secret Photo Vault: Quantum](https://apps.apple.com/app/id6837414279), an encrypted iPhone photo vault that looks like a calculator. It exists to turn Google and AI-search traffic into App Store installs. It does that with guides that solve the reader's problem first, free privacy tools that run in the browser, and fast, honest product pages.

It goes live at **quantumlock.app** once the domain is connected ([docs/OWNER-TASKS.md](docs/OWNER-TASKS.md)).

## Run it

Needs Node 22.

```bash
npm ci
```

```bash
npm run dev
```

```bash
npm run verify
```

- `npm run dev` serves the site at http://localhost:4321.
- `npm run verify` runs the content guard, the build and the SEO lint, the same checks CI and Cloudflare run.

## How it works

- **Astro 7**, static output, with articles written in MDX. GitHub Actions deploys every push to `main` to Cloudflare Workers (`.github/workflows/deploy.yml`).
- **`src/config/site.ts`** holds every product fact, price and link, so a change there reaches every page.
- **A daily content engine** (Claude Code in GitHub Actions) finds the search the site most needs to answer, drafts or improves one page and opens a pull request for review. See [docs/engine/README.md](docs/engine/README.md).

## Docs

| Doc | What's in it |
|---|---|
| [PROGRESS](docs/PROGRESS.md) | Where things stand, what's next, the log |
| [OWNER-TASKS](docs/OWNER-TASKS.md) | Launch steps that need the owner's accounts |
| [STRATEGY](docs/STRATEGY.md) | The plan: content, AI search, tools, conversion, measurement, budget |
| [DECISIONS](docs/DECISIONS.md) | Settled choices and why |
| [BRIEF](docs/BRIEF.md) | Mission, product facts, non-negotiables |
| [CONTENT-STYLE](docs/CONTENT-STYLE.md) | How every page is written |
| [Research report](docs/reports/Quantum%20website%20SEO%20strategy.md) | The research behind the strategy, with sources |
