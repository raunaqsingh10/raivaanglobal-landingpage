# RAIVAN — Redesign V3 ("The independent layer")

Branch: `claude/keen-gates-ijs1tr`. All 26 approved passages are unchanged (`npm run check:copy` passes).

## What changed

| Area | Before | After |
| --- | --- | --- |
| Typography | Instrument Sans throughout | Instrument Serif for display (with italic emphasis on one phrase per heading), Instrument Sans for body, tracked uppercase labels |
| Structure | Unlabelled sections | Numbered editorial labels from the brief (02 The RAIVAN difference … 05 Contact) |
| Hero | Three-layer collage (shoulder title, aerial, floor plan) | One full-bleed cinematic planning scene, oversized serif headline, surveyor crop marks, slow settle-in motion |
| Relationship diagram | Estate floor-plan with Coverage/Coordination/Readiness overlays | **Assurance layer**: You → RAIVAN → Your existing security. Lines from people, systems and providers are dashed (unverified) below RAIVAN and solid above it, with a pulse travelling up through the layer |
| Methodology | Light paper panel with the number and a six-column list | Dark panel with a precision ring: 4,174 counts up in the centre, six stages sit on the ring, a maroon arc sweeps the cycle |
| Clients | Bright, saturated photography | Graded to the palette; staggered editorial pair with I / II index marks; slow zoom on hover |
| Firm | Square planning photo beside text | Full-bleed folio photograph with the heading on it; confidentiality as a distinct card with a seal mark |
| Contact | Left-aligned heading, button to the right | Centred closing statement over a faint aerial texture and concentric rings |
| Navigation | Logo + Contact | Logo, four section links, Contact; header turns to frosted glass on scroll |
| Motion | GSAP scroll pin | GSAP removed; IntersectionObserver reveals + CSS; full static fallback under reduced motion |

Graded image derivatives live in `assets/v2/` (generated with ImageMagick from the existing concept images).

## Recommendations (not applied — copy and content decisions are yours)

1. **Insignia.** `raivan-shoulder-v5.jpg` (old hero) and the uncropped `raivan-firm-v4.jpg` show regimental insignia, one resembling a real regiment's badge. V3 avoids both (the firm image is cropped). Keep real insignia off the site unless authorised.
2. **Photography.** All images are AI concept art. Before launch, commission one cohesive shoot (hands, drawings, folios, estates at dusk, industrial interiors) graded to this palette.
3. **Hero eyebrow.** V3 reuses the footer line "Independent Security Advisory & Assurance" above the headline. Drop it if you'd rather it appear once.
4. **Optional copy idea.** A one-line "not a security agency" statement near the diagram would make the distinction instant; it would need your approval.
5. **Real enquiry path.** The consultation panel is still a design preview.
