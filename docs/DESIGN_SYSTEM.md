# Art direction

Use a temporary typographic %M% mark, editorial type, warm directional light, natural texture, asymmetric spreads and photography with deliberate negative space. Use the [Delta Cafés homepage](https://deltacafes.com/en) as an art-direction reference. Develop an independent mobile crop and reading order.

Base colors are obsidian #100D0B, espresso #241914, mocha #483024, bronze #B28D67 and cream #E8D5BD. Assign semantic tokens for surfaces, foreground, accents, focus, type, spacing, grid, breakpoints, borders, elevation, motion and layers. Test foreground/surface pairings. Tailwind owns routine layout utilities. SCSS Modules own feature composition, masks and art-directed responsive geometry.

Prototype before scaling. Verify real font glyphs for Ә Ғ Қ Ң Ө Ұ Ү Һ І and Russian Cyrillic. Inspect mobile and desktop captures, reflow, focus and control sizing.

The cover pairs two cuts of Cormorant Garamond at weight 500 with the system sans. Desktop places the title opposite the espresso stream. Mobile crops to the machine, then anchors the title over the lower shadows. Reuse Masthead and EditorialLink across public routes. The central mark stays geometrically centered as the side controls change width. Shared tokens live in src/styles/tokens.css. Switch the cover layout at 640px and stack editorial spreads at 720px.

## Homepage reference

Delta Cafés opens with three stories that move between the brand, a specific place and a person. The homepage then shifts from brand history into the stages of coffee. For %M%, keep the existing Brand, Coffee and Space scenes and give each a distinct subject and camera distance. Use a person or gesture for Brand, a close-up of preparation for Coffee and an inhabited interior for Space. Use original or approved %M% photography and keep illustrative scenes labeled during review. [Delta Cafés homepage](https://deltacafes.com/en)

Prototype the first screen and the opening of the next chapter together. Let the change in subject and scale drive each transition. Compose a separate portrait crop, check all three localized headlines and keep the scene controls legible over every frame.

The homepage prototype now opens on the barista portrait, then moves from a macro extraction to a wide shared table. The landscape crops reserve the left side for text. Portrait crops retain the barista's expression, the stream and the café guests above the CTA. The framed scene selector displays a three-image strip on desktop and compact text controls on mobile. [Browser evidence](qa/hero-trio.md)

Interior routes share the homepage's editorial grid. Use a dark opening with a serif title and optional framed photograph. Place paper surfaces behind the catalog and journal. Keep the location list and search on espresso tones, with the map in its own desktop column. The mobile opening orders the title, introduction and photograph vertically. [Desktop and mobile evidence](qa/interior-pages.md)

The brand story now reads as a portrait followed by a detail of the cup and a wide view of the room. A diagonal drawn from the percent sign repeats in the chapter rule, the story's links and the catalog feature label. The catalog's all-category view leads with a single featured photo and keeps other drinks in the standard grid. The catalog portrait studies use consistent framing and light.
