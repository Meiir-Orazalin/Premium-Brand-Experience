# %M% Coffee

A Russian-first, trilingual editorial website for the %M% coffee chain. Development happens on `development/m-coffee`. Start with [development status](docs/DEVELOPMENT_STATUS.md) for the active checkpoint and available commands.

- [Product requirements](PROJECT_SPEC.md)
- [Ordered delivery gates](PROJECT_PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Contributor and recovery instructions](AGENTS.md)

## Local development

Use the Node version in .nvmrc and the pnpm version in package.json. Install with `pnpm install --frozen-lockfile`, then start `pnpm dev` and open /ru, /kk or /en. Optional environment settings are listed in .env.example.

Run `pnpm verify` for formatting, ESLint, strict types, Vitest and Studio schema compilation. Run `pnpm build`, install browsers with `pnpm exec playwright install chromium firefox webkit` and run `pnpm test:e2e`. The suite includes accessibility checks and reviewed Chromium visual references. For local Chromium-only testing with installed Google Chrome, use `PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e --project=chromium`.

Run `pnpm perf` against a production build to measure mobile Lighthouse scores and transfer sizes. Chrome and OpenSSL must be available. Open the [development handoff](docs/DEVELOPMENT_STATUS.md) to resume work, the [CMS guide](docs/CMS.md) for editorial setup and the [performance budget](docs/PERFORMANCE_BUDGET.md) for measurement conditions.

For deployment setup, release gates and rollback procedures, see [Deployment and maintenance](docs/RELEASE.md).
