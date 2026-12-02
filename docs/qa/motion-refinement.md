# Cinematic motion refinement

The production fixture build was inspected at 1440 × 900 in Chromium and in WebKit with an iPhone 13 device profile. The latter used a 390 × 664 CSS pixel viewport. Desktop and mobile Playwright tests also exercise rapid scene selection, reversible scroll reveals, reduced motion and native navigation history. The initial hero keeps the same composition and uses an underlined editorial link with an arrow.

| Interaction                                         | Desktop                                | Mobile                              |
| --------------------------------------------------- | -------------------------------------- | ----------------------------------- |
| In-flight hero scene                                | [Chromium](motion-desktop-hero.webp)   | [WebKit](motion-mobile-hero.webp)   |
| Pinned preparation photo during the pour step       | [Chromium](motion-desktop-coffee.webp) | [WebKit](motion-mobile-coffee.webp) |
| Page fade and bronze sweep during locale navigation | [Chromium](motion-desktop-route.webp)  | [WebKit](motion-mobile-route.webp)  |

For a live review, switch from Brand to Coffee near the bottom of the hero. Scroll through The Art of Coffee and then back through its steps. Follow a page link or switch language to inspect the route transition. Page motion follows the committed URL. Reducing motion keeps the content and navigation available without the animated sweep or pinned photo.
