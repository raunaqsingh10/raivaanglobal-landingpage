# RAIVAN Global

React, TypeScript and Vite homepage for RAIVAN's independent security advisory and assurance practice.

## Local review

```sh
npm install
npm run dev
```

`npm run build` checks TypeScript and builds `dist/`. `npm run preview` serves the production bundle. The supplied HTML remains in `reference.html`, outside the production bundle.

## Current direction

The split desktop hero pairs the exact approved proposition with bespoke generated photographic artwork: recognisable maroon Special Forces badging, a contemporary estate plan and an Indian residential environment blend into one dark composition. Neutral medium Indian skin tones, restrained light and real material detail guide the artwork. The firm now uses a separate wide folio-closing scene with discreet heritage badging. Both images were made with the built-in image_gen tool at the user's explicit request. [IMAGE_DIRECTION.md](IMAGE_DIRECTION.md) records final files and provenance; [ARTWORK_PROMPTS_V4.md](ARTWORK_PROMPTS_V4.md) records every prompt. These are brand scenes, not documentary photographs of RAIVAN personnel or client engagements.

The native SVG assurance diagram now follows the visitor's scroll. Existing arrangements appear first; the independent assessment then reveals coverage, coordination and readiness in the same environment. The explanation forms one paragraph: existing security delivers protection, while RAIVAN independently evaluates its effectiveness. There are no vertical text rules, invented scores or simulated findings.

GSAP ScrollTrigger scrubs and reverses the sequence without React render updates or a custom scroll listener. A panel that fits the viewport pauses briefly below the masthead; short viewports use an unpinned pass-through. Match-media cleanup removes old animations and pin spacers when conditions change. Reduced-motion users receive the complete static diagram without pinning. The final diagram and all explanatory content are present in the markup before animation enhancement.

Instrument Sans, the restrained palette, alternating client compositions, dark contact section and existing detail panels remain. All 26 approved homepage copy items remain verbatim from `BRIEF.md`; only the diagram's explanatory labels have changed.

Fonts and images are local. The consultation retains the supplied demo behaviour and collects no information. Original and superseded assets remain available for comparison; only current imports enter the production bundle. The reference-led badge detail is visible in both new images. The hero preserves its portrait framing on tablet and phone, while the firm uses a deliberate crop favouring the badge and folio. Responsive derivatives reduce image transfer sizes.

## Verification

The production build and TypeScript checks pass. Browser review confirmed the scroll sequence forward and in reverse, mobile navigation through the sequence, all four images loaded, all 26 approved copy items present, and no console warnings or errors. Geometry checks at 320, 375, 390, 768, 1024, 1440 and 1920 pixels found no horizontal overflow. A separate 320 × 568 review confirmed an animated, unpinned sequence and the smaller responsive photograph sources. The static reduced-motion branch was code-reviewed; browser media emulation was not available. The original private-client and enterprise images, claims, framework count, credentials and eventual enquiry channel still follow the publication requirements in `BRIEF.md`.
