# RAIVAN Global

React, TypeScript and Vite homepage for RAIVAN's independent security advisory and assurance practice.

## Local review

```sh
npm install
npm run dev
```

`npm run build` checks TypeScript and builds `dist/`. `npm run preview` serves the production bundle. The supplied HTML remains in `reference.html`, outside the production bundle.

## Redesign V4

See [docs/REDESIGN_V4.md](docs/REDESIGN_V4.md); screenshots in `docs/qa/redesign-v4/`. Rebuild the hero film with `scripts/build-hero-film.sh` (needs ffmpeg).

## Redesign V3

See [docs/REDESIGN_V3.md](docs/REDESIGN_V3.md) for the redesign on `claude/keen-gates-ijs1tr`, with screenshots in `docs/qa/redesign-v3/`.

## Previous design refinement

The completed page is preserved on `main` at `f9df24b`. The new work is isolated on `codex/raivan-design-v2` in the sibling `Raivan Global Design V2` worktree. The retired refinement branches were removed after their working files were archived outside the repository in `../RAIVAN Design Archives/`. No remote is configured; no merge or deployment is included.

This pass keeps the approved hero artwork, wordmark, colour palette and all 26 approved homepage passages. It gives private and enterprise advisory equal photographic weight in a paired layout, simplifies methodology into a six-stage index with details in its panel, shortens the desktop assurance pause to at most 180px, and stacks the diagram with readable HTML labels on tablets. Long panels keep Close visible and preserve keyboard focus and page scroll position.

Run `npm run build` for the approved-copy check, TypeScript, Vite production build and static pre-render. The static HTML includes the homepage before JavaScript runs; the same React tree hydrates the interactions. The consultation remains a clearly labelled design preview and collects no information.

Review evidence and limitations are in [docs/DESIGN_V2_REVIEW.md](docs/DESIGN_V2_REVIEW.md). Screenshots and responsive measurements are in `docs/qa/design-v2/`. Earlier image decisions and provenance remain in [IMAGE_DIRECTION.md](IMAGE_DIRECTION.md); earlier QA files document historical versions.
