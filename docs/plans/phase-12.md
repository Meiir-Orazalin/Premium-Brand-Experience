# Phase 12 · Release readiness

## Objective and context

Prepare the operational handover and verify the live release candidate. Phase 11 passed at `7cd92c7dba9dbd85631008042c74543cc9689aa3`. [Passing CI](https://github.com/Meiir-Orazalin/Premium-Brand-Experience/actions/runs/46625310889)

## Milestones and acceptance

- [x] Confirm the prior phase's exact commit, remote branch and required CI.
- [x] Check available deployment configuration without reading secret values.
- [x] Document environments, editorial checks, promotion, rollback and maintenance.
- [ ] Verify the handover checkpoint's exact CI.
- [ ] Verify a hosted candidate, authenticated Sanity, publishing, signed delivery, approved branch data and map, and video if enabled.
- [ ] Secure approved production assets and trilingual content, complete the live review and obtain deployment authorization.

## Blockers and recovery

The local workspace has no configured project, dataset, credentials or production origin. GitHub reported no deployments, and the repository has no local Vercel link. Approved business data and licensed brand photography are outstanding. The owner supplied Delta Cafés as a live art-direction reference. The site uses original illustrative imagery with demo labels.

## Outcome

The fixture build is ready for local preview. Production release is **BLOCKED**. The handover is an intermediate documentation checkpoint. Resume with the approved Vercel preview environment and Sanity development project, then follow the live verification sequence. Run `pnpm verify`, `pnpm build`, `pnpm test:e2e` and `pnpm perf` for any implementation changes. [Deployment and maintenance](../RELEASE.md)

The first handover checks passed the build, browser suite and performance gate. The dependency registry reported new advisories for `tar`, `ws` and `minimatch` in the Sanity CLI dependency tree. The corrective checkpoint pins patched versions. The local archive round trip checked the create and extract APIs used by the Sanity tools.

The fixture candidate now includes the requested cinematic motion refinement. The existing release gates still apply to the updated checkpoint. [Motion evidence](../qa/motion-refinement.md)

The revised fixture candidate includes three art-directed photographic scenes with separate portrait crops. [Homepage scene review](../qa/hero-trio.md)

The branch detail pages have an optional localized photo gallery and a visit panel beside the opening story, directly under the lead photo. Local browser checks cover the fixture and a synthetic populated state. The live acceptance check still requires verified branch records and photography. [Branch page review](../qa/branch-detail.md)

The local fixture candidate adds the directory-to-branch photo transition and expands the coffee collection to five illustrated drinks. The new items require approved product data before live publication. [Transition and catalog review](../qa/branch-reveal.md)

The directory-to-branch photo transition now reverses on return while preserving the directory position and search. [Return recordings and checks](../qa/branch-return.md)

The menu catalog adds reversible drink details. [Desktop and mobile recordings](../qa/drink-reveal.md)

Journal cards now open into article covers and fold back into the original filtered list position. [Desktop and mobile recordings](../qa/journal-photo.md)

The homepage journal previews share the article-cover transition and restore their position on return. [Desktop and mobile recordings](../qa/home-journal-photo.md)

The fixture homepage adds the signature diagonal and places the preparation chapter before the collection. [Desktop and mobile recordings](../qa/signature-home.md)

The catalogue uses texture close-ups with a reversible move back into the original product card. [Desktop and mobile recordings](../qa/drink-closeup.md)
