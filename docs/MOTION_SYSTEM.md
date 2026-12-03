# Motion system

Keep essential server-rendered content visible. Target 150–350 ms for microinteractions, 200–400 ms for hover and 600–1000 ms for text. Test route entry around 700–1200 ms without delaying navigation. Validate the prototype with native links, direct loads, rapid navigation, errors, keyboard, history and scroll restoration.

Scope useGSAP and responsive matchMedia to mounted features. Revert timelines, ScrollTriggers, timers and listeners. Share one ticker between Lenis and GSAP. Refresh triggers on meaningful geometry changes. Use SplitText with a single accessible reading order and Flip for category changes where justified. Suspend offscreen automatic playback. Provide pause and reduced-motion alternatives.

The initial primitives are a reduced-motion-aware route entry and an editorial link that responds to hover and visible keyboard focus. Links change foreground and background over the microinteraction duration. The type and photography require no animation to become readable.

Chapter motion loads on intersection. Desktop fine-pointer devices use one GSAP ticker for Lenis and ScrollTrigger. Navigation, document visibility and preference changes tear down or suspend work. SplitText supplies accessible heading names and restores the original DOM on cleanup. Flip animates category layout changes after selection. The committed page fades in beneath a brief bronze sweep. Both effects cancel on rapid navigation, unmount or reduced motion. Next retains control of links, history and scroll restoration. Direct loads and query-only filters keep their normal behavior.

Hero scenes retain the outgoing photograph while the next one loads. The new layer opens through a directional mask while the photographs move in opposing directions. A narrow reflection follows the edge. The title lines and action enter on separate timings. A slow image request retains the last loaded frame during a second manual selection. The initial photograph continues to render before hydration, and scene playback remains optional.

The preparation chapter uses a sticky photographic stage on desktop and portrait mobile. Three in-flow text steps drive reversible GSAP masks, crossfades and changes in image scale. A rail measures scroll progress through the chapter. Other editorial photographs reveal as their sections enter view. CSS handles the stage geometry. Reduced motion and failed enhancement leave the preparation steps readable in normal flow.

The first scroll moves the hero's decorative backdrop at a different rate from the controls and brings up a dark gradient at its lower edge. The philosophy chapter shares that dark surface. Its framed photograph opens through a scrubbed mask and settles in scale as the chapter enters the viewport. The title is in normal document flow. Reduced motion leaves both photographs and the story readable without scroll effects.
