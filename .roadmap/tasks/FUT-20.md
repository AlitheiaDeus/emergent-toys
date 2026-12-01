# FUT-20: Diffusion-Limited Aggregation (DLA)

## What It Is
Brownian random-walk particles spawn around an expanding perimeter and freeze permanently on contact with the growing aggregate cluster, forming branching fractal dendrites.

## Target Architecture
- File: `dla.html` (hub category: `"particle"`, accent: `"sky"`)
- Compute & Optimization:
  - Occupancy & age/order typed array (`Uint32Array` / `Uint8Array`) rendered via `ImageData` or fast Canvas2D plot
  - Dynamic spawn circle at `R_max + spawnMargin` and kill/respawn circle at `2 * R_max` to avoid wasted walks in empty space
  - Batched random-walk steps per frame (hundreds/thousands of steps per frame) governed by `ToysRuntime.createSafetyController(...)`
  - Seeded deterministic runs via `ToysRuntime.cyrb128` + `ToysRuntime.mulberry32`
- Presets & Controls:
  - Seed geometries: Center point, horizontal line, ring, multi-seed, plus paintable custom seeds
  - Stickiness probability slider (`0.05–1.0`), walker count, neighborhood (4-way / 8-way), color-by-arrival-order palette
- Integration: Link `./shared/theme.css`, `./shared/runtime.js` (`Theme.initButton`, `createSafetyController`, `createCamera`), back-link to `./index.html`, register in `manifest.json` and sync `FALLBACK_MANIFEST` in `index.html`
- Verify: `python serve.py --no-open` (check hub category/search, theme switching, Play/Pause, seed presets, 0 console errors)
