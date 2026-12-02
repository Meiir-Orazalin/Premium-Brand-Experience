# Homepage scene review

The three original %M% scenes use portrait, macro and architectural photography. The image mask follows the direction of navigation. The outgoing scene remains visible while the incoming portrait loads, the title follows the image, and a short change in exposure accompanies the cut. Reduced motion skips the animated cut.

| Evidence                   | Desktop                                            | Mobile                                            |
| -------------------------- | -------------------------------------------------- | ------------------------------------------------- |
| Brand, Coffee and Space    | [Chromium at 1440 × 900](trio-desktop.webp)        | [WebKit with iPhone 13 profile](trio-mobile.webp) |
| Return from Space to Brand | [Desktop transition](trio-desktop-transition.webp) | [Mobile transition](trio-mobile-transition.webp)  |

The mobile review verified that all three scenes load their portrait AVIF files. The desktop review verified the landscape sources. Photos and scene geometry were inspected in both browsers. The first portrait is preloaded in the fixture build and the transfer budget checks its response. The browser suite covers narrow localized copies, image failure, interrupted selection and reduced motion.

The 390px Linux reference comes from the GitHub runner. Review compared it with the macOS capture and confirmed the same portrait, framing and controls. The comparison tolerance remains 1.5%.
