# Phase 11 · SEO and production quality

## Objective and context

Verify localized discovery, security, accessibility, rendering and resource budgets on production builds. Phase 10 passed on GitHub. The fixture edition provides stable content for reproducible QA.

## Milestones

- [x] Add canonical URLs, hreflang, localized summaries, sitemap, robots and accurate structured data.
- [x] Configure security headers and assess dependency advisories.
- [x] Run deterministic browser visual, keyboard and axe checks and review 320–1920px layouts.
- [x] Measure simulated mobile Lighthouse and resource budgets. Record conditions, limitations and real-user metrics still pending.
- [x] Run verification, build, E2E and performance checks. Push and verify the checkpoint.

## Recovery and decisions

Use pnpm verify, pnpm build, pnpm test:e2e and pnpm perf. Inspect reports before changing a threshold or a screenshot. Preserve the Phase 10 checkpoint if a change fails. Production configuration and editorial approvals remain external.

Local visual review covered 320 and 1920 pixel compositions and both full hero references. The dependency audit is clean. A loopback HTTP/2 harness matches the target deployment protocol and keeps the original performance thresholds. [QA evidence](../qa/phase-11.md)

## Outcome

Local checks passed for formatting, lint, types, 16 Vitest cases, one Studio schema compilation, production build and 28 Playwright cases across Chromium, Firefox and WebKit. Median mobile Lighthouse scores were 99 performance, 100 accessibility and 100 SEO over HTTP/2 with 2.25 s LCP. The HTTP/1.1 comparison missed the LCP target. Field INP awaits traffic. See docs/qa/phase-11.md for conditions, transfer sizes and viewport evidence.

The first CI run passed 27 of 28 browser cases. The Linux 390px comparison differed around glyph rasterization and system-font control dimensions. The actual, expected and diff images were inspected side by side. The reviewed Linux mobile reference is selected on Linux. The existing desktop reference passed on both systems. The pixel tolerance is unchanged.

Phase 11 passed on the remote development branch at `7cd92c7dba9dbd85631008042c74543cc9689aa3`. GitHub Actions passed the cross-browser, visual, production build and performance checks. [Passing CI](https://github.com/Meiir-Orazalin/Premium-Brand-Experience/actions/runs/46625310889)
