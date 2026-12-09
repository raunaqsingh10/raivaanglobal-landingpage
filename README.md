# RAIVAN Global

React, TypeScript and Vite homepage for RAIVAN's independent security advisory and assurance practice.

## Local review

```sh
npm install
npm run dev
```

`npm run build` checks TypeScript and builds `dist/`. `npm run preview` serves the production bundle. The supplied HTML remains in `reference.html`, outside the production bundle.

## Current direction

The hero combines a curved maroon SPECIAL FORCES shoulder title on the right, with a quiet Indian residential aerial and fine measured architectural drawing fragment on the left. This is the user's requested swapped variation; photographs retain their original orientation. Native CSS masks, selective exposure and screen blending join them into one near-black field. There are no aerial perimeter/access annotations. The desktop hero and masthead use a wider fluid canvas; below 1024px the three subjects form a separate composition beneath the text. No Balidaan or additional military decoration is used.

The approved square planning photograph remains in the firm section. On tablets it sits beside its explanation under a full-width heading; phones keep heading, image, explanation, confidentiality order. Mobile client stories now use heading, photograph, body/CTA order, while desktop alternation remains. Small-phone methodology insets and footer navigation have been refined for reading and touch.

[IMAGE_DIRECTION.md](IMAGE_DIRECTION.md) records local assets and provenance, including the Library of Congress / HABS measured drawing. The existing shoulder and aerial masters were made with built-in image_gen at the user's request. [ARTWORK_PROMPTS_V6.md](ARTWORK_PROMPTS_V6.md) records the intermediate pencil photograph, retained for comparison but omitted from the final build.

The native SVG assurance diagram now follows the visitor's scroll. Existing arrangements appear first; the independent assessment then reveals coverage, coordination and readiness in the same environment. The explanation forms one paragraph: existing security delivers protection, while RAIVAN independently evaluates its effectiveness. There are no vertical text rules, invented scores or simulated findings.

GSAP ScrollTrigger scrubs and reverses the sequence without React render updates or a custom scroll listener. A desktop panel that fits the viewport pauses briefly below the masthead, for at most 400px of scrolling. Phone, tablet and short viewports use an unpinned pass-through. Match-media cleanup removes old animations and pin spacers when conditions change. Reduced-motion users receive the complete static diagram without pinning. The explanation stays fully legible throughout the animation. Small-screen annotation labels are rendered as native HTML instead of microscopic SVG text.

Instrument Sans, the restrained palette, alternating client compositions, dark contact section and existing detail panels remain. A light methodology folio explains all six stages using the descriptions already in the detail panel. The framework qualifier now sits beside the count. Shared semantic colour tokens, improved text wrapping, a stronger consultation action and larger interaction targets complete the refinement. All 26 approved homepage copy items remain verbatim from `BRIEF.md`.

The production build pre-renders the same React homepage into static HTML, verifies its image references and hydrates the existing interactions in the browser. All 26 approved passages are in the HTML before JavaScript runs. Detail panels and the mobile disclosure menu require JavaScript. There is no server to deploy and no additional application dependency. `npm run check:copy` compares the content object with the independent approved brief; it also runs before every build.

Fonts and images are local. The consultation retains the supplied demo behaviour and collects no information. Original and superseded assets remain available for comparison; only current imports enter the production bundle. Responsive image derivatives and explicit dimensions reduce transfer sizes and reserve the image frames.

## Verification

The v6 full-page layout audit and verification record is in [docs/qa/refinement-v6.md](docs/qa/refinement-v6.md). The audit preserves the approved copy, firm photograph and assurance sequence, while correcting the hero visibility and responsive hierarchy.

The v7 variation moves the shoulder title to the right and restores scroll-linked text emphasis in section 2. Both sentences stay readable; the RAIVAN sentence brightens with the assessment layer while the existing-security sentence becomes quieter. Pinning, diagram geometry and the rest of the sequence are preserved. See [variation and timing verification](docs/qa/variation-v7.md).

The current v8 masthead uses the logo and Contact link at every width. Desktop artwork is shifted farther right, with the shoulder frame aligned to the outside gutter. The headline has a deliberate top inset instead of vertical centring; tablet and phone copy spacing is preserved. See [spacing and masthead verification](docs/qa/spacing-v8.md).

The v5 image pass additionally checks 320, 390, 768, 1024, 1440 and 1920px. All four hero subjects load at each width, with no horizontal overflow. The firm uses the same square planning image and the requested mobile reading order. All 13 protected source files, all 43 assurance CSS rules and the complete approved-copy block are unchanged by this pass. See [image-pass verification and screenshots](docs/qa/images-v5.md). No deployment is included.

The production build, TypeScript and 26/26 copy checks pass. The earlier full-page browser review covered eight widths from 320 to 1920px, the former mobile menu, all detail panels, Escape, focus trapping/return and the non-collecting consultation preview. The v8 masthead replaces that menu with a direct Contact link, checked on mobile. All current images loaded and all approved passages were present. The production page hydrated without console warnings or errors. Reduced-motion screenshots were captured with the installed Taste tool and inspected; the complete diagram remains visible. These are browser-emulated layouts, not physical-device or assistive-technology certification.

The original private-client and enterprise images, claims, framework count, credentials and eventual enquiry channel still follow the publication requirements in `BRIEF.md`.

See [the skill plan](docs/DESIGN_PLAN.md), [installation revisions](docs/skill-installation.json) and [the design review](docs/DESIGN_REVIEW.md). Work is isolated on `codex/raivan-design-refinement`; `codex/raivan-before-design` preserves the starting files. No remote is configured and no code has been pushed.
