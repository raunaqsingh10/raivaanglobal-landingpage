# RAIVAN imagery v5 — review record

Four photographic masters were generated independently with built-in image_gen, using the imagegen skill. Each was visually inspected before integration. The curved SPECIAL FORCES shoulder title has the correct lettering and no additional decoration. The planning study has a natural single hand, contemporary folded paper and a coherent architectural fragment. The architecture and aerial scenes use a believable Indian residential setting. Full prompts and asset paths are in [ARTWORK_PROMPTS_V5.md](../../ARTWORK_PROMPTS_V5.md) and [IMAGE_DIRECTION.md](../../IMAGE_DIRECTION.md).

The final hero responds to the reference's restrained exposure: a near-black field, muted maroon, selective shoulder detail, subdued paper and quieter surrounding context. Desktop widths of 1440px and above use a fluid 91% hero and masthead canvas. The other content grid and typography remain intact. The four native images blend through edge masks; there is no new motion, slideshow or video. The square planning master is reused in the firm section.

## Checks

- `npm run build`: passed, including the independent 26/26 brief-to-content comparison, TypeScript, Vite and the existing prerender check.
- Preservation baseline: all 13 protected source files and all 43 assurance-section CSS rules are byte-identical. The complete approved-copy object is byte-identical.
- Production browser: all 26 approved items are present in rendered text; no console warnings or errors.
- Widths: 320, 390, 768, 1024, 1440 and 1920px. No horizontal overflow; all four hero subjects load and have deliberate crops. Below 1024px the artwork follows the copy. See [recorded geometry](images-v5-geometry.json).
- Firm: square photograph left on desktop, heading and explanation right, confidentiality below a quiet rule. Mobile order: heading, image, explanation, confidentiality.
- Images: local full-size and responsive derivatives, native `srcset`, explicit dimensions, reserved frames, descriptive composite accessibility label and firm alternative text. Firm image is lazy-loaded.
- No deployment, routing, backend or enquiry changes are part of this image pass. Superseded assets are retained.

## Final review screenshots

Saved in `/Users/raunaqsingh10/.codex/visualizations/2026/12/09/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/raivan/v5/`:

- `desktop-hero.png` — 1440px hero, final dark treatment.
- `hero-1920.png` — wide desktop hero with corrected outer margins.
- `desktop-firm.png` — desktop image-beside-copy composition.
- `mobile-hero.png` — 390px hero, four subjects below copy.
- `mobile-firm.png` — 390px mobile reading order.

Earlier geometry-review captures at 320, 768 and 1024px are retained in the same folder. The main screenshots above show the final treatment.
