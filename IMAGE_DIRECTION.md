# RAIVAN imagery — current v8 composition

The hero follows the user's dark layered reference. In the current requested variation, the curved SPECIAL FORCES shoulder title sits on the right, separated from the headline. Residential grounds and fine architectural linework occupy the left of the artwork. The photographs retain their original orientation, and the fabric sits above the drawing to keep the lettering clear. The v6 masters, dark tonal treatment and master dimensions remain unchanged. The redundant residence photograph and the aerial perimeter/access annotations remain absent. Superseded masters and the previous composition's screenshots remain for comparison.

The v8 spacing pass moves the desktop composition farther right: its frame occupies 68% of the hero and the shoulder has no additional right inset. Artwork, shoulder and masthead now share a right edge. Tablet and phone artwork composition is unchanged.

A local radial mask softens the shoulder photograph's pale upper-right background into the hero black. It intersects the existing horizontal and vertical edge fades; the badge region, lower-right blend, exposure and layout remain intact. This is native CSS compositing, with no raster asset edits.

The drawing comes from the [Library of Congress / HABS measured first- and second-floor plan, sheet 2 of survey NY-6334-G](https://www.loc.gov/resource/hhh.ny2350.sheet/?sp=2). Its [collection record](https://www.loc.gov/resource/hhh.ny2350.sheet?st=gallery) gives the rights advisory: no known restrictions on images made by the US government; copied images may be restricted. The sheet identifies the National Park Service / Historic American Buildings Survey and drawing authors Lauren E. Ortega and Lorena Perez. This is an architectural study of the Marcel Breuer Exhibition House, not a RAIVAN client property or security assessment. The generated residential aerial is a separate scene.

Local drawing derivatives are `assets/raivan-drawing-v6.jpg` (2800 × 1866) and `assets/raivan-drawing-v6-small.jpg` (1400 × 933). They were mechanically resized and JPEG encoded with macOS sips from the [LOC TIFF master](https://tile.loc.gov/storage-services/master/pnp/habshaer/ny/ny2300/ny2350/sheet/00002a.tif). Native CSS crops to a coherent ground-floor fragment, excluding the sheet border, separate upper-floor diagram, title block and explanatory notes. Inversion, screen blending and edge masks turn the dark ink into pale lines over the near-black photographic field. No invented security markings, coordinates, targeting graphics or captions are added.

The three layers remain separate local images. Each has its own crop and exposure; the fabric and lettering retain substance while the aerial recedes. The drawing has a height-related desktop size cap so its important detail survives at 1920px. Desktop artwork fades beneath the copy; tablet and phone compositions sit beneath it. No new animation, slideshow or video is used.

An intermediate pencil-on-drawing photograph was generated and reviewed during this pass, then superseded by the reference-led linework treatment. Its assets remain `assets/raivan-planning-hero-v6.jpg` and `assets/raivan-planning-hero-v6-small.jpg`; neither is imported in the final build. [ARTWORK_PROMPTS_V6.md](ARTWORK_PROMPTS_V6.md) records that generation.

The firm continues to use the unchanged `assets/raivan-planning-v5.jpg` and its responsive derivative. Its approved desktop and phone treatment is preserved; tablets now place the square photo beside the explanation beneath a full-width heading, avoiding a 680–935px-tall image separating related content.

Other layout refinements: client headings precede images on phones while the alternating desktop rows remain; the smallest-phone methodology inset is wider for reading; footer navigation uses an intentional two-column arrangement at 320px with 44px targets. All 26 approved passages are unchanged. Section 2 retains the readable scroll-linked text emphasis restored in v7.

---

## Archived v5 implementation (superseded hero)

Four independently generated photographic masters replace the v4 hero and firm artwork. The built-in image_gen tool was used with the imagegen skill, following the user's approved direction. These are brand photographs, not documentary evidence of RAIVAN personnel or client engagements. The public page has no captions or assessment labels.

## Current assets

| Master | Full local asset | Dimensions | Responsive derivative |
| --- | --- | --- | --- |
| Curved shoulder title | `assets/raivan-shoulder-v5.jpg` | 1122 × 1402 | `assets/raivan-shoulder-v5-small.jpg`, 600 × 749 |
| Indian residential architecture | `assets/raivan-architecture-v5.jpg` | 1254 × 1254 | `assets/raivan-architecture-v5-small.jpg`, 600 × 600 |
| Aerial residential context | `assets/raivan-aerial-v5.jpg` | 1254 × 1254 | `assets/raivan-aerial-v5-small.jpg`, 600 × 600 |
| Planning study | `assets/raivan-planning-v5.jpg` | 1254 × 1254 | `assets/raivan-planning-v5-small.jpg`, 800 × 800 |

The hero occupies approximately the right two-thirds of the desktop composition, fading beneath the copy. Each study has its own crop and a narrow edge mask; subject centres remain opaque. The hero uses a near-black field, a clearly lit but restrained maroon shoulder title, much quieter aerial and architectural detail, and subdued paper highlights. Each subject has its own exposure rather than giving all four photographs equal visual weight. At 1440px and above the hero and masthead share a fluid 91% canvas, avoiding the former 1312px cap and excessive outer margins on wide displays. The remaining content grid is unchanged. Below 1024px, all four studies move beneath the copy in a deliberately recomposed image field. There is no new animation or video.

The same planning master is used as a close, square photograph to the left of the firm copy. Confidentiality follows the explanatory paragraphs below a quiet rule. Mobile reading order is heading, photograph, paragraphs, confidentiality. Explicit image dimensions and reserved artwork frames prevent image-loading shifts.

## Accuracy and generation record

The curved lettering title on the right upper sleeve is distinct from Balidaan. No dagger, wings, chest badge, PARA metal title or other military decoration is present. [Shoulder-title photograph](https://www.ssbcrack.com/wp-content/uploads/2023/03/para-sf-shoulder-title-572x385.webp) informed shape, lettering and placement; the final image is newly generated. The reference's metal PARA title was explicitly excluded.

The planning study used [Thirdman's real drawing photograph](https://www.pexels.com/photo/finger-pointing-the-floor-plan-8470847/) as a structural reference for paper, linework, light and perspective. The user-supplied references 1 and 4 informed composition and intimacy respectively. All four masters were checked separately for shoulder text, anatomy, drawing fragment, paper and natural material detail.

Complete prompts: [ARTWORK_PROMPTS_V5.md](ARTWORK_PROMPTS_V5.md).

Source PNGs, in `/Users/raunaqsingh10/.codex/generated_images/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/`:

- Shoulder: `exec-422433e5-9d85-487f-9c6d-c41d0f97d089.png`
- Architecture: `exec-49744c1e-f509-42e2-bfb0-93728a3c2841.png`
- Aerial: `exec-07987cd3-c411-4721-a806-aec8714f9032.png`
- Planning: `exec-e72211ce-4468-4fb6-a2e0-a13716cf33e7.png`

The approved copy, assurance section, navigation, typography and other homepage sections are preserved. Superseded assets remain for comparison; only current imports enter the production build.

---

## Archived v4 direction (superseded)

The hero and firm images are bespoke generated photographic artwork, created with the built-in image_gen tool using the imagegen skill, at the user's explicit request. They replace the v3 stock photographs. They are brand imagery, not records of real RAIVAN personnel, client properties or engagements. No production captions have been added to the public page.

## Final project assets

- `assets/raivan-hero-v4.jpg` — 1122 × 1402. One integrated portrait composition: a maroon Special Forces badge on charcoal fabric, a contemporary estate site-plan assessment with neutral medium Indian skin tones, and a quiet Indian residential setting at dusk. `assets/raivan-hero-v4-small.jpg` is the 800 × 1000 responsive derivative.
- `assets/raivan-firm-v4.jpg` — 1983 × 793. A single wide scene of an anonymous adviser closing an assessment folio, with restrained Special Forces badging, natural medium Indian skin tones and neutral window light. `assets/raivan-firm-v4-small.jpg` is the 1000 × 400 responsive derivative.

The hero is one image; the previous native CSS blend of two planning photographs has been removed. No extra filters or masks are applied to the new artwork. Tablet and phone hero frames preserve the portrait composition. The phone crop of the firm photograph favours the badge, hand and folio.

## Generation record

[ARTWORK_PROMPTS_V4.md](ARTWORK_PROMPTS_V4.md) contains the complete final prompt set, including the hero's one focused paper refinement.

Hero initial PNG: `/Users/raunaqsingh10/.codex/generated_images/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/exec-10da4ecf-3109-4f03-a47e-00df2c4fdfb7.png`.

Hero final PNG: `/Users/raunaqsingh10/.codex/generated_images/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/exec-23f6b8f1-689f-47d8-8975-80ff0b70547a.png`.

Firm final PNG: `/Users/raunaqsingh10/.codex/generated_images/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/exec-8a6f27bf-00dc-4011-86ef-37e1b4084620.png`.

Accuracy references were the right-hand Balidaan emblem in the US Army research photograph listed below and the HABS measured site plan linked below. They informed badge proportions and coherent drafting detail. The hero's aged paper was then replaced with contemporary clean ivory drafting paper while retaining the composition. JPEG encoding and responsive resizing used macOS sips; no manual raster compositing or retouching was used.

The approved assurance sequence, its CSS and all homepage copy were preserved. Original private-client and enterprise images remain unchanged.

---

## Archived v3 direction (superseded)


The hero and firm now use licensed source photographs. No generated photograph is used in either section. The original supplied private-client and enterprise images remain unchanged and still need authentic replacements before publication, as set out in BRIEF.md.

## Current image sources

| Local asset                    | Photographer and source                                                                                                          | Use                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `assets/planning-light.jpg`    | Thirdman, [Finger pointing the floor plan, Pexels 8470847](https://www.pexels.com/photo/finger-pointing-the-floor-plan-8470847/) | Main hero: actual hand, architectural drawing and natural diagonal light.   |
| `assets/planning-overhead.jpg` | Thirdman, [Hands holding a floor plan, Pexels 8482829](https://www.pexels.com/photo/hands-holding-a-floor-plan-8482829/)         | Lower hero: shared study of a marked drawing.                               |
| `assets/planning-table.jpg`    | Tima Miroshnichenko, [Planning table, Pexels 6615095](https://www.pexels.com/photo/person-people-building-construction-6615095/) | Wide firm photograph: hands, drawings and residential reference photograph. |

[Pexels license](https://www.pexels.com/license/): website use and modification permitted, attribution not required, endorsement must not be implied. These are source photographs used for visual context; they do not document RAIVAN personnel, properties or engagements. Alt text describes only what is visible.

Original downloads are retained in the local Downloads folder. Web derivatives were resized and JPEG encoded with macOS sips. Hero photographs remain separate files and blend through native CSS masks into a dark field. There is no generated composite, synthetic detail, artificial annotation or in-image text added. The secondary hero photograph receives modest brightness/saturation treatment; the main source retains its natural light.

## Heritage research

Google Images research covered Indian Army Para Special Forces and the Balidaan badge. The authentic visual vocabulary is a maroon beret and a small silver winged downward dagger badge on a red/maroon field, rather than a generic shoulder-wing symbol.

A [US Army Special Operations history publication](https://arsof-history.org/articles/v14n2_vajra_prahar_page_1.html) and a [DVIDS joint-exercise photograph](https://www.dvidshub.net/image/5962340/special-forces-communities-build-skills-friendships-during-vajra-prahar) provided primary references. Available badge-on-fabric crops were too small for the intended composition. The [DVIDS rights terms](https://www.dvidshub.net/about/copyright) also distinguish image copyright from endorsement, publicity and emblem rights. No official badge photograph or reconstructed emblem is used on the homepage. A founder-owned close photograph would be the preferred source for a future subtle heritage layer.

A genuine [Library of Congress / HABS estate site plan](https://www.loc.gov/pictures/item/ny2350.sheet.00001a/) was also investigated, but is not used: adding a third drawing was less useful than retaining the two natural photographic scales.

---

## Archived v2 artwork (not used by current components)

Mode: built-in image generation, using the imagegen skill. Both assets are newly generated original scenes, compressed to JPEG for this implementation. They are brand artwork, not records of real client engagements or verified personnel. No identity, client property or real military unit is represented as documentary proof.

## Hero

Final asset: `assets/raivan-planning-hero.jpg` (1122 × 1402).

Source: `/Users/raunaqsingh10/.codex/generated_images/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/exec-fdb1ac6c-5d39-42b3-9aa7-f624e4653a74.png`.

Final prompt:

> Use case: photorealistic-natural. Asset: original cinematic hero artwork for RAIVAN Global, a discreet independent security ADVISORY firm led by Special Forces officers. Generate one exceptionally refined portrait 4:5 photographic composition, high resolution. This image occupies the RIGHT HALF of a dark website; no text will overlay it. It must feel like one coherent, believable film still, not a collage or an ad mockup. Scene: a quiet private study at dusk overlooking a mature, modern private residence through deeply shadowed glass. Tight view from behind the left shoulder of an anonymous security adviser seated at a dark planning table: the near foreground shoulder is in charcoal cotton with a small deep maroon embroidered heritage patch, partly cropped and softly lit, a discreet abstract winged motif with NO real military unit emblem or official insignia. No visible face. The central focus is the person's natural hands, a pencil, detailed but unlabelled architectural site drawings of a house and perimeter spread on the table; a second adviser's hand quietly indicates a point on the drawings. Beyond, the garden and residence are barely discernible in deep blue dusk, an unobtrusive distant figure on a calm inspection walk, not combat. Heritage, intelligence, preparation, private environment all in one single natural scene. Art direction: ultra-premium British editorial photography / restrained 35mm cinema, tactile materials, nuanced warm sidelight only on hands and paper, deep ink and muted olive-charcoal shadows, very restrained maroon. Sophisticated exposure with detail preserved, NOT crushed black, NOT orange-teal grading. Immaculate realistic anatomy, physically coherent plan, genuine optical depth, subtle grain, restrained chiaroscuro, visually legible at small website size. Composition: shoulder occupies left third, planning table lower two thirds, calm architecture background upper right. Favour practical planning over military display. No weapons, helmets, tactical spectacle, flags, screens, neon, HUD graphics, target reticles, badges of authority, lettering, logos, watermarks, grids of separate photos, diagonal panels, flames, smoke, distress, or in-image captions.

## The firm

Final asset: `assets/raivan-planning-session.jpg` (1672 × 941).

Source: `/Users/raunaqsingh10/.codex/generated_images/01a25abf-d3bd-7043-b7c6-85f1eb4ef2b4/exec-f6e60512-46de-42bf-878c-4b394cd79ca1.png`.

Final prompt:

> Use case: photorealistic-natural. Asset: a cinematic wide landscape 16:9 photograph for the 'The firm' section of RAIVAN Global, a discreet independent security advisory practice. One coherent image, no collage. Subject: close, oblique overhead view of a serious planning session in a dim private study. Only two anonymous adult advisers' forearms and natural hands are visible, wearing understated charcoal and soft black civilian long sleeve shirts, absolutely no faces or identifying portraits. Their hands rest naturally on a wide dark oak table; one holds a graphite pencil above a technically plausible unlabelled estate site plan with gate, gardens, main residence and service approach; the other turns a page of a slim bound maroon notebook with neat tiny nonlegible pencil marks. A folded dark charcoal jacket at far edge, no badges or insignia. A small sober architectural model or clean metal ruler may be on the far side, but keep objects sparse. The space is quiet, ordered and meticulous, expressing analytical rigour and experience rather than force. Art direction: highest-end commissioned editorial photography, restrained 35mm cinema, near monochrome charcoal with natural aged paper and barely a trace of deep oxblood notebook, warm late-afternoon light rakes from upper left across paper and knuckles, rich soft shadows with detail, natural skin tones, lived-in paper texture, minimal grain. Composition: long horizontal table plane, papers and real hands in the middle, foreground softly shadowed; generous calm dark space around the perimeter for cinematic cropping, no overlay text in final website. It must be a believable photograph, not a stock meeting image, not a perfectly arranged flatlay. No laptop dashboards, glowing screens, chess pieces, pens posed decoratively, coffee cups, weapons, flags, camouflage, uniforms, badges, fake credentials, readable text, logos, watermarks or captions. Perfect human anatomy, believable contact between hands, pencil, paper and table.
