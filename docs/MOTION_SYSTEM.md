# Motion system

Keep essential server-rendered content visible. Target 150–350 ms for microinteractions, 200–400 ms for hover and 600–1000 ms for text. Test route entry around 700–1200 ms without delaying navigation. Validate the prototype with native links, direct loads, rapid navigation, errors, keyboard, history and scroll restoration.

Scope useGSAP and responsive matchMedia to mounted features. Revert timelines, ScrollTriggers, timers and listeners. Share one ticker between Lenis and GSAP. Refresh triggers on meaningful geometry changes. Use SplitText with a single accessible reading order and Flip for category changes where justified. Suspend offscreen automatic playback. Provide pause and reduced-motion alternatives.

The initial primitives are a reduced-motion-aware route entry and an editorial link that responds to hover and visible keyboard focus. Links change foreground and background over the microinteraction duration. The type and photography require no animation to become readable.

Chapter motion loads on intersection. Desktop fine-pointer devices use one GSAP ticker for Lenis and ScrollTrigger. Navigation, document visibility and preference changes tear down or suspend work. SplitText supplies accessible heading names and restores the original DOM on cleanup. Flip animates category layout changes after selection. Route entry remains CSS-driven, so links, history and scroll restoration follow Next's normal behavior.
