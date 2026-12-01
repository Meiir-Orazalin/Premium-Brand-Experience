# Phase 07 · Location discovery

## Objective and context

Build an independently usable location list and detail page with an optional MapLibre map. Phase 06 passed at 85c8fca. OpenFreeMap publishes the Liberty vector style and OpenStreetMap attribution. Confirm rendering in a live browser.

## Milestones and acceptance

- [x] Filter the list and render verified location information when present. Keep demo spaces identifiable.
- [x] Synchronize selectable markers and list controls. Defer WebGL and retain usable links after map failure.
- [x] Test coordinate validation, directions, filtering, fallback and live provider rendering. Inspect production desktop and mobile.
- [x] Review, publish and verify exact-SHA CI.

## Decisions, blockers and recovery

No approved branch positions or hours exist. Keep public demo coordinates empty. Use isolated QA positions for marker verification. Disable the map with its close control when unavailable. Retain the list at all times. Production provider choice and approved branch records remain release gates.

## Outcome

Ten unit tests and nine production browser tests passed. Chrome rendered live OpenFreeMap tiles, controls and attribution. In a separate QA build, selecting the east test marker selected its card and selecting the west card activated its marker. QA coordinates are absent from public fixtures. Desktop and mobile screenshots showed zero overflow.

Live browser QA used system Chrome with software WebGL, two isolated QA records at [67,48] and [71,48], and the public Liberty provider. The live basemap capture and location-list screenshots are under docs/qa/phase-07-*.webp. The Playwright fallback test aborts provider requests and checks that the list remains usable.

Phase 07 verified at `a78928ecfdc510f23f3119cb7a0d6931cb960f28` on development/m-coffee. [Passing CI](https://github.com/Meiir-Orazalin/Premium-Brand-Experience/actions/runs/46396796219).
