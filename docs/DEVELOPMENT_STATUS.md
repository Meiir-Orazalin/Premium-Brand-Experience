# Development handoff

Phase 11 passed on `development/m-coffee` at `7cd92c7dba9dbd85631008042c74543cc9689aa3`. [Passing CI](https://github.com/Meiir-Orazalin/Premium-Brand-Experience/actions/runs/46625310889)

## Current milestone

Phase 12 is **BLOCKED** on live release inputs. The RU, KK and EN site is ready for local fixture preview. The deployment, editorial verification, rollback and maintenance instructions are in the [release runbook](RELEASE.md). The [Phase 12 plan](plans/phase-12.md) tracks outstanding acceptance checks.

The fixture preview includes three new homepage scenes with original demo imagery, portrait crops and directional cuts, plus the scroll-driven coffee chapter and animated route changes. The redesigned chapters continue the hero into the brand story on scroll. The same editorial design now extends to the brand story, menu, location directory, branch pages, journal, articles and contact. The production build, 35 browser tests and mobile performance checks passed locally. [Desktop and mobile evidence](qa/interior-pages.md)

The brand-to-menu design pass adds a three-shot brand story, a diagonal based on the percent sign, matched fixture menu imagery and a featured catalog entry. [Desktop and mobile captures](qa/brand-to-menu.md)

The branch detail pass pairs a wide photograph with localized interior details and places available visit information under the lead photograph. The local fixture has no verified address, hours or coordinates. [Desktop and mobile review](qa/branch-detail.md)

The location directory now animates the selected card photo into the branch opening. The fixture collection includes five drinks. [Desktop and mobile review](qa/branch-reveal.md)

The branch-to-directory return restores the selected card position, search and map panel. [Desktop and mobile recordings](qa/branch-return.md)

The catalog expands a drink’s photo and localized description in a dialog, then folds the photo back into its card. [Desktop and mobile recordings](qa/drink-reveal.md)

Journal photographs transition between their cards and article covers. Returning restores the journal filter and scroll position. [Desktop and mobile recordings](qa/journal-photo.md)

Homepage journal previews open into article covers and return to their original position. [Desktop and mobile recordings](qa/home-journal-photo.md)

The homepage cover, philosophy and preparation chapters form a continuous sequence leading to the collection. [Desktop and mobile recordings](qa/signature-home.md)

Menu cards now reveal a drink-specific close-up and return to the catalog. [Desktop and mobile recordings](qa/drink-closeup.md)

## Resume here

Fetch origin and verify the latest handover checkpoint against GitHub Actions. When the approved Vercel preview and Sanity development dataset are configured, verify the hosted candidate, sign in to Studio and test publishing, signed revalidation and preview from the actual review origin. Obtain approval for production copy, brand photography and verified business details, including map pins and directions. Complete the release gate with the approved production domain and production authorization.

## Verified evidence

The Phase 11 build passed local and remote verification with Chromium, Firefox and WebKit. Local mobile Lighthouse medians were 99 performance, 100 accessibility and 100 SEO using the HTTP/2 production harness. Median LCP was 2.25 seconds. The HTTP/1.1 comparison exceeded the LCP budget. Hosted performance and field INP remain to be measured. [Quality evidence](qa/phase-11.md)
