# Hero spacing and minimal masthead

The desktop artwork felt too close to the copy because its shoulder frame had an extra 8% right inset. The vertically centred copy also acquired a larger top gap as viewport height increased.

The artwork now occupies 68% of the desktop hero instead of 72%, shifting its left edge to the right while retaining the same outside gutter. The shoulder frame has no additional right inset. The header, artwork and shoulder frame share a right edge. The copy uses a 48–76px viewport-responsive top inset inside the hero instead of vertical centring. Tablet and phone artwork composition and copy spacing are unchanged.

At the native 1280 × 720 desktop review, the headline moved from y=212.875 to y=174.391: approximately 38.5px higher. The drawing moved approximately 46px right and the shoulder frame's left edge approximately 93px right. The header and artwork retain equal 64px outside gutters.

The recommended header is logo plus Contact. The direct contact route remains visible at all widths; the section menu and its unused state, breakpoint listener and CSS were removed. Existing footer links and the hero's approach link remain. The logo asset, typography, approved copy and all sections below the hero are unchanged.

Verification:

- `npm run build` passes, including TypeScript, all 26 approved copy passages and pre-rendered HTML/local-asset checks.
- 320, 390, 768, 1024, 1440 and 1920px: no horizontal overflow, all three hero images loaded, headline aligned with the masthead's left edge, artwork and shoulder aligned with its right edge.
- At a 1000px viewport height, the header-to-headline gap is 98px on 1024/1440px desktops and 108px on the 1920px layout. Phone and tablet gaps remain 43px and 58px respectively.
- Both header links have 44px-high targets at every checked width. The smallest phone has a 152px logo and an approximately 52px Contact target within its 276px content width.
- Native mobile interaction: Contact reaches `#contact` with its heading visible below the sticky masthead, and the logo returns to `#top`.
- Browser console warnings/errors were empty. `git diff --check` passes.
- Source hashes confirm only `Header.tsx` and `styles.css` changed in this pass. All CSS outside header and hero selectors, the approved copy, imagery, section 2 geometry and restored text timing remain unchanged.

Measurements: [v8 layout record](v8-layouts.json).

Review screenshots are `hero-desktop.jpg` and `hero-mobile.jpg` in `/Users/raunaqsingh10/.codex/visualizations/2026/12/09/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/raivan/v8/`.

No deployment or push is included.
