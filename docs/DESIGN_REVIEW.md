# RAIVAN Global design review

Reviewed 9 December 2026. This is an implementation and visual review of the local homepage, not an award score, accessibility certification or conversion experiment.

## Outcome

The existing identity is appropriate: a direct advisory proposition, restrained typography, original brand scenes and a schematic explaining independence. The main weaknesses were pacing, insufficient explanation in the methodology, low-contrast animation states and a consultation action that carried the same visual weight as secondary links.

The refinement retains the approved narrative and imagery while giving the page a more deliberate rhythm: photographic opening, explanatory assurance sequence, light assessment folio, alternating client stories, firm and discreet invitation.

## Findings addressed

| Before | After | Why |
| --- | --- | --- |
| The assurance panel could pin on a phone for 85% of the viewport height | Phones/tablets stay unpinned; a fitting desktop panel pauses for 42% of the viewport, capped at 400px | Explain the relationship without imposing a long scroll pause |
| The RAIVAN sentence started at 18% opacity; the existing-security sentence later dimmed to 48% | Both sentences stay at full opacity throughout | The main explanation remains readable at every stage |
| SVG annotations used 12-unit type, shrinking to a few pixels on a phone | 14-unit desktop labels and a 12px native HTML assessment key on phones | Preserve the explanation at its actual reading size |
| Six methodology stage names without descriptions | Six numbered stages with the descriptions already present in the detail panel | Make the process intelligible without opening another panel |
| The task-entry qualifier was detached from the figure | The unchanged qualifier sits beside the count and caption | Avoid presenting catalogue size as a result or a universal engagement scope |
| A largely uniform dark page | One light methodology folio, drawing on the assessment-paper material already in the artwork | Introduce contrast with a reason rather than adding decoration |
| Many literal colour values | Shared semantic colour tokens across page, diagram, links and panels | Keep the visual system consistent and maintainable |
| Consultation looked like another secondary text link | A distinct 60px-high primary action, with immediate press feedback | Clarify the next step while preserving its wording and preview behaviour |
| Non-interactive client photographs zoomed on hover | Static photography | Avoid suggesting that an image opens or acts as a control |
| 400ms drawer entrance and generic transition timing | 280ms drawer entrance, 180ms control transitions and 120ms press feedback | Apply Emil's timing and purpose guidance to the actual interactions |
| Some short final lines and unbalanced subheadings | Pretty paragraph wrapping and balanced subheadings | Improve composition without rewriting approved copy |
| Production HTML was an empty root | Build-time React rendering with hydration and verified image references | Deliver readable homepage content before JavaScript runs |
| No automatic approved-copy check | Independent brief-to-content comparison before every build | Prevent future design changes from silently changing the working approved copy |

## Technical assessment

| Dimension | Internal score | Evidence / limit |
| --- | --- | --- |
| Accessibility | 3/4 | Semantic sections, heading hierarchy, explicit control names, focus visibility, modal trap/return and reduced-motion review. No full assistive-technology certification. |
| Performance | 3/4 | Local font/assets, responsive hero/firm sources, lazy lower-page images, static HTML and transform/opacity scroll animation. Field Core Web Vitals and device frame timing were not measured. |
| Theming | 4/4 | A coherent, tokenised single-theme system with explicit text colours on the light folio. A theme switch is not part of the brief. |
| Responsive design | 3/4 | Eight emulated widths without horizontal overflow, native scrolling and mobile-menu checks. Physical touch hardware was not available. |
| Implementation integrity | 4/4 | All approved passages, existing assets, anchors and detail-panel paths retained; no invented proof or data collection. |
| Total | 17/20 | Internal technical judgment with the limits above; not an external quality or award result. |

## Verification evidence

- `npm run build`: TypeScript, Vite client build and static pre-render passed. No additional application dependency was installed.
- `npm run check:copy`: **26/26** approved passages match the independent `BRIEF.md` source.
- Pre-rendered HTML parsing: **26/26** approved passages present before JavaScript; all referenced local images exist. The temporary server bundle is cleaned after building.
- Production browser: the pre-rendered page hydrated without console warnings or errors, and the methodology panel opened successfully after hydration.
- Browser geometry: **320×568, 375×812, 390×844, 768×1024, 1024×768, 1280×800, 1440×900 and 1920×1080**. No horizontal overflow in the document or inspected content. See `qa/layouts.json`.
- At phone/tablet widths there are no GSAP pin spacers. Desktop progression was inspected, including the complete assessment overlay. Match-media cleanup and reversible timeline configuration were reviewed.
- Methodology, private advisory, enterprise advisory, consultation and privacy panels opened. Escape closed the panels; reverse Tab remained inside the private panel; focus returned to the original private-advisory trigger after the consultation transition.
- Mobile menu expanded, Escape closed it and restored focus, and Contact navigation closed the menu and reached the contact section.
- All four homepage images loaded; all in-page anchors resolve to existing IDs.
- Reduced motion: the installed Taste screenshot tool emulated `prefers-reduced-motion: reduce`; its captured journey shows the full static diagram and readable explanation. The normal mobile journey reported zero console errors.
- Screenshots in `qa/` include desktop methodology, mobile assessment/methodology and the reduced-motion diagram. The reduced-motion capture preceded the final small SVG-font adjustment and static-HTML build; neither changes its motion branch.

## What the scanners said

The skills were used as specialist guidance and diagnostics, not as competing replacement design systems. This pass uses Impeccable's audit and polish playbooks; it does not claim to be its separately gated dual-agent critique workflow.

**Impeccable source scan:** one font warning for Instrument Sans. The existing local brand family is intentionally retained. The initial rendered phone scan flagged two 8px `GLOBAL` wordmark details and several wrapping advisories. Wordmark microtype remains intentional: the link has a complete accessible name and an adequate interactive target. Paragraph and subheading wrapping was subsequently improved. These diagnostics do not establish that the site is free of all accessibility defects.

**Hallmark source scan:** the recorded initial result was 2 FAIL, 89 REFLEX and 6 WARN across 15 files, with rendering off. Its FAILs demand removing an approved em dash from the page title and adding a Hallmark vendor stamp to the CSS. Neither is a user-facing defect, and both are intentionally left unchanged. Of the REFLEX findings, 88 enforce a four-pixel spacing grid; the other requests disabled styling even though this page has no disabled controls. Existing optical adjustments are retained. The review identified and removed decorative image zoom and added tabular figure settings. Component-local warnings about lazy-loading the first image refer to below-fold client/firm components; the actual hero has high fetch priority. The image-only hero figure has no overlaid text, and the consultation label was checked at 320px. Raw initial findings are retained in `qa/` and are not represented as a clean final linter pass.

Taste's new-build template quotas, Auteur's complete rebuild pipeline, automatic theme dealing, mandatory 3D and the orchestrator's multiple motion engines were not imposed on RAIVAN. Their relevant principles informed the written direction, material contrast and single explanatory motion budget. The complete installed packs remain available for projects where those techniques fit.

## Publication dependencies

The consultation is still the supplied explicit design preview, not a live enquiry system. The framework count, leadership credentials, controlled-exercise scope and confidentiality commitments still require operational confirmation. Current images and insignia remain illustrative brand artwork; the original private/enterprise concept images still require the authorised or licensed replacements specified in the brief. Public client identities and team portraits have not been added.

The static homepage is readable without JavaScript; interactive detail panels and the disclosure menu require JavaScript. Testing covered Chromium browser emulation, not physical devices, a full screen-reader pass or field performance measurements.

## Installation and branch record

**40 skill directories from 12 pinned repositories** were installed and their required front matter verified. This includes the 22-skill Emil pack, all eight official GSAP skills, Hallmark, Impeccable, frontend-design, current Taste, high-end-visual-design, brandkit, Auteur and all three named Awwwards approaches. The current Taste incorporates `redesign-existing-projects`. Tobi's unidentified method was skipped at the user's direction. See `skill-installation.json` for exact revisions.

The original working files are preserved on `codex/raivan-before-design` at `80d30839c6c90e068fc9e5b2dd727304a80a6d1c`. Refinements are on `codex/raivan-design-refinement`. No commit was added to main. No remote was configured, deployment created or code pushed.
