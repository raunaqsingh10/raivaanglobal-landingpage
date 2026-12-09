# RAIVAN logo assets

Source: `~/Downloads/RAIVAN_Logo_Pack`, W04 — The Humanist, v1.0,
09 December 2026. The pack contains 52 supplied files, excluding `.DS_Store`.
It includes the master wordmark, transparent raster exports, RGB and CMYK
PDFs, EPS files, background applications, references and usage guidance.

## Website selection

- `assets/raivan-wordmark-chalk.svg` is an unchanged copy of
  `01_SVG/RAIVAN_Chalk.svg`. The transparent Chalk master suits the existing
  dark header, footer and detail panels without a rectangular backing.
- The shared `Wordmark` component preserves the original 872:111 aspect ratio.
  The header uses 176px on desktop and 152px on phones; the footer uses 160px;
  detail panels use 144px. All exceed the pack's provisional 120px minimum.
  Surrounding layout provides at least half a letter height of clear space.
- `public/favicon.svg` uses the exact `R1` path from the master, centred on a
  Carbon field in Chalk. This browser-size adaptation replaces the previous
  unrelated R drawing and accent; it is not a separate supplied logo.

The four colourways and padded/background versions share the same master
geometry. PNG exports duplicate the artwork at different raster sizes; print
PDF/EPS files are intended for print workflows. The archived original HTML
trace is reference-only and is not used. The pack's proposed artwork is used
here under the user's instruction to select and apply these supplied logos.

## Verification

Production build and pre-render passed; all 26 approved copy passages match
`BRIEF.md`. Browser checks at 320, 390, 768 and 1440px confirmed loaded logos,
correct aspect ratios, no page or panel overflow, functioning logo home links,
mobile menu dismissal and panel dismissal, and no console or request errors.
Header, footer and panel screenshots were visually inspected. The mechanical
design scan reported only the existing Instrument Sans warning; `DESIGN.md`
explicitly retains that established font.
