# RAIVAN — Redesign V4

Branch `claude/keen-gates-ijs1tr`. Supersedes V3 (see `REDESIGN_V3.md` for the earlier direction). All 26 approved passages unchanged.

## Feedback addressed
- **Typography read as AI-generated.** The serif with italic emphasis is gone. One family throughout: **Archivo**, a grotesk with a width axis. Headings use a slightly expanded light cut, which echoes the wide RAIVAN wordmark. Body text is set at normal width. No tracked-out labels, no italic tricks.
- **Images must look real.** Back to the original photographs (private residence, industrial interior, hand on the drawing), with no regrading. The badge-bearing images are not used anywhere.
- **Hero as a film.** `assets/film/hero-film.*` is built by `scripts/build-hero-film.sh` from three shots: the curved Special Forces shoulder title, the aerial estate (map), then a real survey plan registering over the same estate. It has slow camera moves, film grain, vignette and irregular low-level flicker, a 16s loop, and a pause control. Reduced motion shows the still poster. MP4 and WebM versions, with a lighter 720p cut for phones.
- **Maroon, rarely.** Beyond the shoulder title in the film, maroon appears only as the small mark beside RAIVAN in Fig. 1, the consultation button hover and text selection.

## System
- A 12-column report grid. Each section opens with a hairline and a margin running head (number and section name), with content from column 4, like a printed advisory report.
- Fig. 1 is a technical drawing: You → RAIVAN → Your existing security. Connections are dashed (unexamined) below RAIVAN and solid above it.
- Methodology is set like a specification sheet: 4,174 at display size over a measured scale divided into the six stages.

## Before launch
- Replace concept imagery with authorised photography, especially the shoulder title.
- The plan drawing is a US Historic American Buildings Survey sheet (public domain). Swap it for an in-house drawing if you prefer.

## V4.1 (feedback round)
- Hero film shortened to 10.4s (about 35% quicker); the shot markers and pause control are removed. Headline now sits under the masthead.
- Masthead: logo and Contact only.
- Section numbers and labels removed; each section composed from the left margin (heading left, supporting text right, aligned to a shared baseline).
- "The RAIVAN difference" is now a pinned before/after: a site plan with the client's existing security (cameras and fields of view, guard posts, patrol route, control room, perimeter sensors). Scrolling sweeps a divider across it, revealing the same estate under RAIVAN's review: an unobserved stretch of wall (Coverage), the gatehouse to control room link (Coordination) and the response route to the service gate (Readiness). Reduced motion shows the reviewed state without pinning.

## V4.2 — Hero film from supplied stills

The hero film is rebuilt from ten stills supplied by the client (`assets/film/stills`), eight of which are used:
shoulder title → hands on a site plan → the estate from above → closer, with the security layout drawn over it
(`assets/film/overlay/estate-layout.svg`) and one finding in maroon (`estate-finding.svg`) → camera on the
boundary wall → main gate and gatehouse → control room → industrial gate. About 15.6 s, quick dips through black
between shots, the same flicker, grain and vignette as before. Rebuild with `scripts/build-hero-film.sh`.
Unused alternates: `shoulder-a.jpg`, `shoulder-b.jpg`.

## V4.3 — Sharper film, layout fixes

- Film rendered at 1440×1800 (phones get 1080×1350), lanczos scaling, light sharpening and a finer, static grain,
  encoded at higher quality with a bitrate cap: about 4.9 MB MP4 / 3.5 MB WebM on desktop, 3.2 / 2.0 MB on phones.
- Phones: the estate plan is drawn upright (a quarter turn) so it fills the screen; the two statements swap in place.
- Tablets (≤1100 px): plan full width, statements side by side, caption below.
- Client cards: heading above paragraph instead of two narrow columns.
- One step of space between the methodology band and the clients section.

## V4.4 — Finish pass

- Fixed: the detail panel's entrance animation referenced an undefined easing token and never ran; stage numbers in the
  methodology panel referenced an undefined colour; the whole dialog stylesheet was duplicated.
- Fine print (`--quiet`) lifted to about 5:1 contrast for legibility.
- Consultation button: taller, more generous, arrow moves on hover and focus; maroon hover retained as one of the rare accents.
- Text links brighten on hover; header Contact gets the same drawn underline; scrolled header uses a soft blur.
- Client and firm photographs graded down slightly so they sit with the film.
- Link-preview tags and `public/og-image.jpg` (1200×630). Make `og:image` absolute once the domain is known.

## V4.5 — Assurance, not guarding

The film now shows RAIVAN's work rather than the security it examines: the estate at dusk → its layout traced, with
one unobserved stretch of wall in maroon → a wall camera with its field of view traced and the wall behind it marked →
a hand tracing a plan in raking light (`assets/planning-light.jpg`) → hands over a site plan → the Special Forces
shoulder title last, as the signature. About 14.5 s. The gate, gatehouse, control-room and industrial-gate stills are
no longer in the film (kept in `assets/film/stills` as alternates).

## V4.6 Hero film: drawing in place of the hand shots

- The film is now three beats with slow 1s dissolves (14.8s): the estate at dusk; the
  close aerial with its layout drawing itself and the gap appearing in maroon, after
  which the photograph falls away and the analysis continues as linework on black
  (coverage sweeps, survey ticks, grid, a dimensioned and hatched finding); then the
  Special Forces shoulder title as the signature.
- The two hand shots, the wall-camera shot and the dips to black are gone. The
  brightness flicker is removed; a light vignette and fine static grain remain.
- Beat 2 is drawn, not photographed: `scripts/film/estate-drawing.html` holds the
  drawing and its timeline (`window.setT(t)`), and `scripts/film/render-drawing.cjs`
  renders it frame by frame with Playwright into ffmpeg. `scripts/build-hero-film.sh`
  calls it, so the build now needs Node with Playwright as well as ffmpeg.

## V4.7 The shoulder title moves to the firm section

- The hero film no longer ends on the Special Forces shoulder: it is the estate and its
  drawn analysis only (12.8s), holding on the finished finding before fading out.
- The shoulder title now illustrates "Special Forces experience. A culture of
  discretion." (`assets/firm-shoulder.jpg`, 4:5), replacing the hand-on-drawing image.

## V4.8 Hero film: annotated plan and Section A

- The drawing beat is now 18.6s (film 21.6s). After the finding is dimensioned, the plan
  is annotated as an engineering sheet: camera tags, response rings from the gatehouse
  (30/60/90 s), a patrol tracer, the finding callout ("Unobserved stretch, 44 m"), scale
  bar, north point and a RAIVAN title block ("Sheet 1 of 4").
- A detail bubble marks the gap; the view pushes in and the plan gives way to Section A:
  the wall, the camera on its mast and the sightline over the wall, with the unseen zone
  hatched in maroon and dimensioned ("3 m out, anything below 1.9 m is not seen").
- The figures are illustrative and consistent with the drawing's own geometry. The
  film's annotation text is not page copy, so it is outside the BRIEF.md copy check.

## V4.9 Hero film: threat and response, estate and enterprise

- The film (27.2s) is now five scenes of real photographs with drawn linework, each
  showing a threat met by security that works, with every step timed:
  1. the estate and its approach road: an unregistered vehicle is flagged, the
     gatehouse alerted (00:00, 00:04);
  2. the close aerial: cameras swing to the approach, the gate is secured, the family
     moves to the safe room, a response reaches the gate; the vehicle is held outside
     (00:09–00:41);
  3. the corridor to the safe room: family secured (00:50);
  4. an enterprise campus: a breach on the east fence, site locked down, response
     dispatched (00:03–00:20);
  5. its service yard: dock doors locked, the intruder intercepted (01:10); the photo
     falls away to a RAIVAN title block, "Response assessment · Measured under live test".
- The timings read as measured results, which is what makes this assurance rather than
  guarding. They are illustrative.
- Scenes are pages in `scripts/film/` sharing `scene.js` (timeline conventions:
  `data-in`, `data-out`, `data-draw`, `data-move`, `data-pulse`, `data-dim`) and
  `scene.css`. `render-drawing.cjs <scene.html> <out> <seconds>` renders one scene.
- New stills: estate-road, campus-a, campus-a-yard, corridor (plus campus-c as an
  alternate), upscaled 2× from 1122×1402 originals. The old overlay PNGs and the
  estate-drawing page are removed.
- Encoding lowered for the longer film: 6.4 MB desktop MP4, 4.1 MB phone.

## V4.10 Final pass before production

- **Surface.** A fine static grain (`body::after`, SVG noise at 7.5%) over the whole page,
  matching the film's grain, so the dark fields read as a printed surface. No gradients,
  no vignettes.
- **Estate review, for clarity.** The plan is reduced to walls, gates and buildings (no
  trees, pool, staff quarters or interior lines; six place names instead of ten). Under
  review the existing security stays visible at half strength, cameras included, so the
  findings read in context: the blind spot visibly sits between camera fields. Findings
  are named in plain words (Blind spot, Broken link, Slow response) on the drawing, with
  a one-line explanation in a numbered list beside it (desktop).
- **Methodology.** The 120-tick ruler is replaced by the six stages as a sequence: a line
  drawn through six nodes, each stage with its one-line description. Phones run it
  vertically.
- **Fixes.** The slider's "With RAIVAN" tag no longer widens the page on phones; the
  Special Forces text is centred against the image instead of leaving a gap; the
  enterprise photograph is regraded into the page's evening palette.

## V4.11 Section 2 on a real residence

Partner review asked for a real house rather than the abstract plan. Section 2 now draws over a top-down photograph of a city residence (`assets/estate-review.webp`, 1122 × 1402, partner-generated), not the hero's estate. Before: cameras on the gate, front garden, courtyard and service passage, each feeding a recorder in the guard post. After, three findings chosen to feel consequential rather than technical:

1. Open roofline: neighbouring roofs step onto an unwatched terrace that leads to the bedrooms.
2. Unchecked access: staff and vendors use the service passage unlogged and out of camera view.
3. No one watching: the cameras record but nobody monitors them live.

Finding text is not BRIEF copy. On phones only the finding labels show on the drawing.

## V4.12 More depth for a forwarded page

Partners asked for more information, so the page can stand on its own when shared. Principle: light to scan, deep to read. New sections, all drawn from the Private Client Introduction V0.6 and Strategic Briefing V2, held as DRAFT copy in `src/extended.ts`:

1. Independence: who looks after the complete picture (providers below, RAIVAN above), plus no equipment sales, no guard force, no vendor commissions.
2. Situations: six private and six enterprise situations, each a short scene and one question, behind a Private / Enterprise tab.
3. Verify: performance, not presence (four test areas) and the Detect, Assess, Respond, Protect chain.
4. Methodology: 6 stages, 16 categories, 184 subcategories; one critical weakness line; indicative assessment timing.
5. Receive: report, plan and tracker, 90-day retest.
6. Engage: three models, what an annual partnership adds, 24/7 senior line.
7. Firm: four roles and specialist partners.

Left in the decks: the loss calculation, the full perspective pages, fees, phone number and insurance-claim language.

Before launch: partners approve the wording, then it joins BRIEF.md under the copy check. Reconcile 4,174 (site, private deck) with 4,181 (enterprise deck). Validate the Special Forces role descriptions with the operational team.
