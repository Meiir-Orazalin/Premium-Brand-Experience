# Phase 11 quality evidence

## Mobile lab

Local production build, RU fixture homepage, macOS ARM64, Chrome 158, Lighthouse 13.6.0. Three cold navigations on a loopback TLS HTTP/2 proxy. Lighthouse used simulated mobile throttling with 150 ms RTT, 1,638.4 Kbps throughput and 4× CPU slowdown. The deployment domain remains unavailable. Field INP and other real-user vitals await traffic.

| Median of three runs |   Result |     Target |
| -------------------- | -------: | ---------: |
| Performance          |       99 |        ≥90 |
| Accessibility        |      100 |        ≥95 |
| SEO                  |      100 |        ≥95 |
| LCP                  | 2,253 ms |  ≤2,500 ms |
| CLS                  |   0.0013 |       ≤0.1 |
| Total blocking time  |     3 ms | Diagnostic |

Each run transferred 167,174 bytes of JavaScript, 93,639 bytes of fonts and 33,543 bytes for the first hero image. Total transfer stayed below 500,000 bytes. The first HTTP/1.1 measurement was 3.06 s LCP. The final layout includes an optimized portrait crop, a high-priority mobile preload and inline critical styles. The CI report contains the results observed on its own runner.

## Accessible and responsive behavior

The Chromium quality suite checked eight representative routes at 320, 768 and 1920 CSS pixels. It also ran axe on all eight at 320px with reduced motion. Menu and navigation journeys exercise keyboard focus, category controls, browser history and Escape. An independent keyboard walkthrough at 320 and 1920 opened the navigation with Enter, tabbed to a localized link, closed with Escape and restored focus to the disclosure. Full hero references at 390 and 1440 pixels are checked with Playwright. Inspection at 320px revealed that the centered crop cut off the cup. The portrait crop now includes the espresso stream and cup. The mobile reference was updated after inspecting that change. Final review covered the full compositions including the masthead and scene controls. [Wide view](phase-11-wide.webp) · [Narrow view](phase-11-narrow.webp)

## Security and release boundaries

The dependency review traced nine production advisories to Sanity CLI transitive dependencies. Pinned resolutions address js-yaml, smol-toml and minimatch. A development dependency also required the patched cross-spawn 7.x release. The lockfile audit reported zero outstanding advisories after these changes. The public CSP, Studio policy, preview robots header and production canonical origin checks are implemented. [CSP decision](../adr/0004-static-content-security-policy.md)

Authenticated Studio, live publishing, production configuration and approved business information remain release checks. Automated accessibility findings and keyboard samples cover specific journeys. A full conformance audit and real-user performance data require additional evidence.

A local production server with a temporary random webhook secret accepted a correctly signed fixture notification with HTTP 200. Reusing its signature after changing the payload returned HTTP 401. Live notification delivery remains a separate release check.

The local production run passed 28 Playwright cases across Chromium, Firefox and WebKit. Chromium ran the full suite. Firefox and WebKit exercised the catalog, journal, localization, history and missing-page journeys.

The first Linux CI comparison showed 5,074 differing pixels at 390px. Side-by-side inspection located differences in glyph rendering and system-font control sizes. Photography, frame, structure and interaction targets aligned. Linux uses its inspected mobile reference. Both platforms use the reviewed desktop reference and the original comparison tolerance.
