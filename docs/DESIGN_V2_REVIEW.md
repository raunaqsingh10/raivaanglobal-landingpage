# RAIVAN design refinement — review record

## Baseline and isolation

The user's completed working files were preserved without visual changes on `main` in commit `f9df24b`. Work continues from that exact snapshot on `codex/raivan-design-v2`, in the separate `Raivan Global Design V2` worktree. Both retired design branches were deleted after their files were archived in the sibling `RAIVAN Design Archives` directory. No old design branch was merged. No remote, push, merge or deployment is involved.

## Design decisions

The current three-part hero artwork, approved wordmark, Instrument Sans, warm charcoal/paper palette and all 26 approved passages remain. The useful change is a clearer reading journey rather than additional effects.

| Area | Change | Reason |
| --- | --- | --- |
| Client advisory | Private and enterprise stories form two matched editorial columns, with 3:2 photography, aligned headings and actions. Phones retain heading → image → copy → action order. | Readers can compare the two services without a long alternating sequence. |
| Methodology | A stronger section heading, a single ruled six-stage index and larger stage names. Descriptions remain in the detail panel. | Keeps the homepage statement compact and removes repeated small text. The qualifier stays beside 4,174. |
| Assurance | Desktop pause reduced from 400px to at most 180px; tablet diagram stacks above the explanation and uses native HTML assessment labels. | Reduces empty scroll distance and makes tablet annotations legible. Existing reversible animation and text emphasis remain. |
| Detail panels | Sticky masthead/Close; stable page scrollbar space; uninterrupted scroll lock during advisory → consultation transitions; focus uses preventScroll. | Long panels remain easy to dismiss without shifting the underlying page. |
| Styles | Shared hero-ground token; removed unused scene-arrival animation and superseded client-layout rules. | Keeps this refinement coherent with the existing visual system. |

## Skills used

Impeccable supplied the audit/polish workflow and craft review. Emil's design-engineering guidance informed panel/focus behaviour. Official GSAP ScrollTrigger, React and performance guidance informed the short, scoped, reversible scroll sequence and its cleanup. Hallmark was used as an additional pattern diagnostic. The previously installed skill inventory remains in `docs/skill-installation.json`.

Auteur, 3D, animation packs and brand generation were not forced into the page: the brief asks for quiet authority and the current material already establishes that world. Installing skills does not make every one appropriate for every surface.

## Independent reviews

A read-only baseline reviewer identified tablet annotation scale, repeated methodology details, client-story pacing and panel dismissal usability. These informed the change. That agent implemented only the small panel component update; the main agent implemented the visual refinement and CSS.

A second reviewer independently inspected the finished source diff and desktop, phone and tablet captures. They found no material design issue in desktop or phone views. They flagged missing lazy-loaded tablet photographs in the initial capture. A direct browser walk loaded all eight image elements successfully; the tablet capture was replaced. No further visual changes were justified by that review.

## Verification

- `npm run build`: approved copy 26/26, TypeScript, production bundling and static pre-render pass.
- An independent HTML-text check found all 26 approved passages in the generated production HTML before JavaScript.
- Browser widths: 320×568, 375×812, 390×844, 768×1024, 1024×768, 1280×800, 1440×900 and 1920×1080. No horizontal overflow; all six methodology stages remain; phone stories stack and tablet/desktop stories pair. Exact measurements: `qa/design-v2/layouts.json`.
- Tablet diagram uses one column and native HTML assessment labels; all current images loaded in the browser journey.
- Methodology, private, enterprise, consultation and privacy panels were opened. The private → consultation transition retains the original trigger on dismissal. Escape, Close, reverse Tab wrapping, focus return and scroll-lock release pass. The long methodology panel was scrolled to its end; Close remains at y=20px with a 44px target.
- The Skip to content link moves keyboard focus to `main`.
- Production hydration produced no console warnings or errors in the observed browser session.
- Normal-motion desktop/phone and tablet screenshots were reviewed. A dedicated reduced-motion desktop capture shows the complete static assessment layer without pinning: `qa/design-v2/reduced-desktop.png`.
- `git diff --check` passes. No application dependency or image asset was added or modified by this refinement.

## Diagnostic findings and limits

Impeccable's combined source/mobile scan reports two warnings: the established Instrument Sans family, and hero text aligned to the page shell rather than an extra inset inside its full-bleed background. Both preserve the approved design deliberately. See `qa/design-v2/impeccable.json`.

Hallmark's source diagnostic reports 5 FAIL, 72 REFLEX and 4 WARN. The FAILs are its required vendor stamp (not a product requirement) and four uses of black as an opacity mask (not display colours). Seventy-one reflexes concern the existing spacing scale, and one flags the absence of disabled-control styling; this page has no disabled controls or submission state. The warnings flag lazy images at the start of separate components, inherited hero text colour and a consultation label allowed to wrap on narrow screens. These do not justify altering the approved composition or copy. Its render tier could not run because Puppeteer Core is not installed in its search paths; rendered checks instead used Impeccable, Taste's reduced-motion capture and the native browser. This is not a claim of a clean Hallmark scan. See `qa/design-v2/hallmark.json`.

Checks use browser-emulated layouts. Physical-device, assistive-technology and field performance measurements were not performed. The existing concept-image provenance, count/credential verification and non-collecting consultation preview still follow `BRIEF.md`; this pass does not claim launch approval or conversion gains.
