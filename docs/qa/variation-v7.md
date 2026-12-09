# Hero variation and assurance text timing

The user's requested variation places the Special Forces shoulder title on the right and the aerial/drawing study on the left. The images are repositioned without mirroring their pixels. Existing assets, exposure, masks, artwork dimensions, headline and other homepage layouts are preserved. The fabric layer now sits above the drawing so linework cannot cross the badge lettering. The previous arrangement remains visible in the v6 screenshots.

The section 2 audit confirmed that three opacity tweens had been removed from the earlier implementation: the RAIVAN sentence, the existing-security sentence and the “With RAIVAN” label. Their removal left both sentences at full emphasis throughout the animated diagram.

Restored the progression with a readable minimum opacity of 0.65, rather than the earlier RAIVAN sentence's 0.18. The RAIVAN sentence brightens to full opacity alongside the review-focus layer; the existing-security sentence softens to 0.65. The “With RAIVAN” label brightens with the assessment layer. This reuses the existing GSAP timeline, linear scrub and durations. No layout, diagram geometry, scroll distances, pin rules, other animations or copy change is included. Reduced motion retains the existing complete static state at full text opacity.

Verification:

- Production build, TypeScript, pre-rendered local assets and all 26 approved copy passages pass. `git diff --check` passes.
- Hero positions checked at 320, 390, 768, 1024, 1440 and 1920px: all three subjects load; badge is to the right of both other subjects; no image transforms or horizontal overflow.
- Desktop 1440 × 1000: initial text opacities 1 / 0.65; intermediate 0.9093 / 0.7407 with review layer at 0.5073; completed 0.65 / 1 with review layer at 1. Reverse scrolling restores the initial state.
- Phone 390 × 1000: no pin spacer; intermediate and completed emphasis verified through native scrolling. Returning to the top restores the initial text and diagram state. Desktop pinning is retained when the panel fits.
- Minimum calculated contrast at opacity 0.65 is 6.82:1 for warm-white text and 5.57:1 for the accented RAIVAN word against the existing panel colour.
- Console warnings/errors were empty. All CSS outside the hero scene selectors, hero markup, approved copy, estate SVG geometry and assurance markup are byte-identical to the start-of-pass snapshot.

Evidence: [hero layouts](v7-layouts.json), [desktop scroll states](v7-motion-states.json), [phone scroll states](v7-mobile-motion-states.json).

Screenshots are in `/Users/raunaqsingh10/.codex/visualizations/2026/12/09/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/raivan/v7/`: `hero-desktop.jpg`, `hero-mobile.jpg`, `assurance-existing.jpg`, `assurance-raivan.jpg` and `assurance-mobile.jpg`.

No deployment or repository push was performed.
