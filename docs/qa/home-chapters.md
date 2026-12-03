# Homepage chapters

The updated homepage was reviewed in desktop Chromium at 1440 × 900 and in mobile WebKit with an iPhone 13 profile at 390 × 664 CSS pixels. The main transition carries the dark first screen into the philosophy chapter, with movement isolated to the photographic backdrop. The brand chapter, product collection, preparation sequence, café, journal and footer use a shared framing and typography system.

| Evidence                                               | Desktop                                          | Mobile                                         |
| ------------------------------------------------------ | ------------------------------------------------ | ---------------------------------------------- |
| First scroll from the hero into the philosophy chapter | [Desktop handoff](chapters-desktop-handoff.webp) | [Mobile handoff](chapters-mobile-handoff.webp) |
| Six chapters below the hero                            | [Desktop chapters](chapters-desktop.webp)        | [Mobile chapters](chapters-mobile.webp)        |

The local preview was offline at the start of the session. The rebuilt preview returned HTTP 200 for the homepage, the initial portrait and the optimized brand image. A browser test scrolls to the chapter media and checks that each image decodes. Another blocks the mobile hero portrait and confirms that its landscape source displays. The transition test also verifies the static reduced-motion state.

A separate check blocks the landscape, then resizes the viewport. The portrait recovers without a reload.
