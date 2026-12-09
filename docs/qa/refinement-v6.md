# RAIVAN — hero and responsive layout review, v6

Reviewed the full homepage and implemented the user's image and layout refinements. No deployment, routing, backend or public API change is included.

## Final design

The hero follows the user's layered dark reference. The maroon curved shoulder title is the principal photographic detail; the aerial recedes into texture; fine architectural lines emerge from the lower-right shadows. The redundant lower-left residence, bright paper photograph and arbitrary housing/access annotations are absent. There is no dagger, Balidaan, added military decoration, targeting graphic, coordinate or caption.

The drawing uses a coherent fragment of a real HABS measured sheet, joined with the separate photographs through native CSS crops, selective exposure, screen blending and edge masks. Its desktop size cap preserves the lower crop at 1920px. Below 1024px all three subjects sit beneath the copy. Local responsive derivatives, reserved frame dimensions and a composite accessible description are present. [Asset provenance](../../IMAGE_DIRECTION.md) records the drawing source and the generated photographic masters. Superseded assets remain available; only current imports enter the build.

## Whole-page layout decisions

- Kept the approved assurance diagram and scroll sequence. The desktop pin spacer is intentional animation space, rather than an accidental layout gap.
- Kept the methodology folio, alternating desktop client rows, approved firm photograph and restrained contact treatment.
- Reordered each phone client story to heading, image, explanation and action; desktop rows retain their alternating composition.
- At 768–1023px, the firm heading spans both columns and the square photograph sits beside its explanation. This replaces a 680–935px image separating the heading from the body. The photograph is now approximately 296px at 768px and 413px at 1023px.
- Preserved the approved desktop firm composition and phone order: heading, photograph, explanatory paragraphs, confidentiality.
- Reduced the methodology inset at 320px to improve the reading measure, and arranged the footer in two columns with 44px-high targets.

## Verification

`npm run build` passes, including TypeScript, the production build, all 26 approved copy passages and pre-rendered HTML with verified local assets. `git diff --check` passes.

Compared with the saved start-of-pass baseline, the complete approved-copy block is byte-identical, all 45 assurance CSS rules are unchanged, the approved firm photograph is byte-identical, and all source files except `Hero.tsx`, `Clients.tsx`, `content.ts` and `styles.css` are unchanged. Pre-existing workspace changes were retained.

Production-preview geometry and crop checks:

| Width | Hero composition | Three layers loaded | Horizontal overflow |
| --- | --- | --- | --- |
| 320 | Below copy | Pass | None |
| 390 | Below copy | Pass | None |
| 768 | Below copy | Pass | None |
| 1023 | Below copy | Pass | None |
| 1024 | Beside / behind copy | Pass | None |
| 1440 | Beside / behind copy | Pass | None |
| 1920 | Beside / behind copy, drawing capped | Pass | None |

[Recorded geometry](refinement-v6-layouts.json) also verifies phone client ordering, tablet firm grouping and footer target dimensions. A separate fresh 1280px desktop review confirmed the final visual hierarchy and all six page images loaded. The 390px complete-page capture likewise has all six images loaded. Browser console warnings and errors were empty. A rendered-text comparison found no missing approved passages. The removed hero annotation element count is zero.

Interaction checks: private advisory opens; its consultation action opens the existing preview enquiry; Escape restores focus and scrolling. Mobile menu navigation closes the menu and reaches the chosen section. Production enterprise advisory opens and Escape restores focus to its trigger. Methodology opens with all six stages and closes with Escape.

The final Impeccable source scan reported only its generic `overused-font` warning for Instrument Sans. This is an intentional exception: the established and approved typography is preserved. No additional source detector findings were returned. React accessibility and component checks were applied to the two edited components.

## Review captures

Artifacts are saved under:

`/Users/raunaqsingh10/.codex/visualizations/2026/12/09/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/raivan/v6/`

- `hero-desktop.jpg` — final hero, native 1280px desktop review.
- `hero-mobile.jpg` — final 390px phone hero.
- `firm-desktop.jpg` — approved photograph and final desktop firm grouping.
- `tablet-firm.png` — 768px firm layout refinement.
- `page-desktop.jpg` and `page-mobile.jpg` — complete pages captured from the top, after all local imagery loaded.
- `hero-320.jpg`, `hero-390.jpg`, `hero-768.jpg`, `hero-1023.jpg`, `hero-1024.jpg`, `hero-1440.jpg`, `hero-1920.jpg` — responsive crop checks.

Intermediate captures and the superseded pencil photograph are retained for comparison. Browser viewport override captures can be softer than native captures; the final desktop and phone hero captures were checked independently.
