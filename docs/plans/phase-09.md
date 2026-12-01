# Phase 09 · Motion and navigation refinement

## Objective and context

Refine the verified route-entry and storytelling architecture. Phase 08 passed at 41a1fec. Cold local Chrome, 390 × 844, pre-change homepage transferred 207416 encoded script bytes and 415203 total transfer bytes through network idle.

## Milestones and acceptance

- [x] Coordinate Lenis and GSAP, scope reveals and release all effects on navigation or preference changes.
- [x] Refine title masks and category layout transitions while preserving accessible names and immediate interactions.
- [x] Test interrupted navigation, history, reduced motion, cleanup and transfer comparison. Review browser output.
- [x] Publish and verify exact-commit CI.

## Decisions and recovery

Keep native links and Next route entry. Load optional effects only near the associated content. Desktop fine-pointer scrolling may use Lenis, with native touch, keyboard and reduced-motion fallbacks. Restore Phase 08 behavior by disabling optional enhancements independently. No measured visual requirement justifies Three.js.

## Outcome

Ten unit and thirteen production browser tests passed. Review caught a preference-change race and animation wrappers inheriting section padding. Both were corrected. Browser Back restored scroll position in an independent keyboard check. No optional WebGL effect was introduced.

The same cold local 390px Chrome sample before refinement transferred 207416 encoded script bytes and 415203 total bytes. After deferring the optional motion engine the sample transferred approximately 163 KB of scripts and 370 KB total. These are single laboratory transfer observations. Core Web Vitals remain a separate release measurement.

Phase 09 verified at `ba5584ea853ad386e19d787189ab9637a19cda3c` on development/m-coffee. [Passing CI](https://github.com/Meiir-Orazalin/Premium-Brand-Experience/actions/runs/46574667887).
