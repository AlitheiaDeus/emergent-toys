# FUT-22: Dual-Radius Cellular Automaton (Inner Help / Outer Crowd)

## What It Is
Larger-than-Life style cellular automaton where cells evaluate two concentric neighborhoods: an inner help radius (`R_in`) that supports birth/survival and an outer crowd radius (`R_out`) that triggers overpopulation death.

## Target Architecture
- File: `dual_radius_ca.html` (hub category: `"discrete"`, accent: `"violet"`)
- Compute & Performance:
  - Binary/aged cell grid in `Uint8Array` rendered via `Uint32Array` `ImageData`
  - 2D summed-area table (integral image in `Int32Array`) so inner and outer neighborhood sums execute in `O(W * H)` per generation regardless of radius size
  - Frame loop governed by `ToysRuntime.createSafetyController(...)`
- Topologies, Presets & Controls:
  - Topologies: Terrarium, 3x3 Torus Wrap, and `ToysRuntime.CubeNet` (note: integral image applies cleanly on flat/wrapped planes; Cube Net can use face-aware neighborhood/halo padding)
  - Sliders for `R_in`, `R_out`, birth/survival min/max thresholds, and crowd limit
  - Presets for organic colonies, maze labyrinths, and oscillating blobs; paintable brush & seeded PRNG (`cyrb128` + `mulberry32`)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, back-link to `./index.html`, register in `manifest.json` and sync `FALLBACK_MANIFEST` in `index.html`
- Verify: `python serve.py --no-open` (check hub category/search, theme switching, presets, Play/Pause, 0 console errors)
