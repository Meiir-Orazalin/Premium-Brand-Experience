# Performance acceptance

For production builds, record URL, commit, browser/Lighthouse versions, mobile CPU/network emulation, cache state and repeated-run median. Target mobile Lighthouse performance ≥90, accessibility and SEO ≥95, LCP ≤2.5 s and CLS ≤0.1. Assess field INP ≤200 ms when sufficient real visits exist.

Provisional homepage transfer limits: 250 KiB compressed initial JavaScript, 300 KiB mobile poster, 1 MiB critical transfer and 200 KiB initial fonts. Establish the framework baseline in Phase 01. Report budget changes in an ADR. Load the LCP photograph eagerly and defer optional maps, video and heavier motion. Review main-thread long tasks during scrolling.

Run `pnpm build` followed by `pnpm perf` with Node 24, Chrome and OpenSSL available. The harness starts the production Next server and a loopback-only HTTP/2 TLS proxy on ports 3022 and 3021. Its disposable certificate is accepted only on localhost. Production Vercel serves multiplexed connections. Lighthouse CI runs three cold simulated mobile visits and applies the median score and timing thresholds. The transfer check enforces each resource limit on every run. Reports are local under `.lighthouseci/` and retained briefly as CI artifacts.

Protocol matters for reproducibility. An initial HTTP/1.1 Next server sample exceeded the LCP budget at 3.06 seconds. Follow-up runs there remained above budget including after CSS and media changes. Use HTTP/2 for the deployment-representative gate and repeat measurements against the actual preview origin when available. A host serving HTTP/1.1 needs its own validation. No threshold was changed. [Phase 11 measurements](qa/phase-11.md)
