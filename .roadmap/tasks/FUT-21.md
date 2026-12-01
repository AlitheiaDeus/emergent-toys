# FUT-21: Barnsley Fern (Affine IFS Fractal)

## What It Is
Iterated Function System (IFS) chaos-game simulator applying 4 weighted 2D affine transforms (`x' = ax + by + e`, `y' = cx + dy + f`) to accumulate self-similar botanical fractals at 60 fps.

## Target Architecture
- File: `barnsley_fern.html` (hub category: `"stochastic"`, accent: `"emerald"`)
- Compute & Rendering:
  - Chaos-game sampler running 20k–100k iterations per frame (throttled via `ToysRuntime.createSafetyController(...)`) into a `Uint32Array` hit-density buffer
  - Log-density / palette mapping into an `ImageData` (`Uint32Array`) framebuffer for crisp high-contrast fronds
  - Deterministic PRNG via `ToysRuntime.cyrb128` + `ToysRuntime.mulberry32`, plus `ToysRuntime.createCamera(...)` pan/zoom
- Presets & Controls:
  - Presets: Classic Barnsley Fern, Cyclosorus Fern, Culcita Fern, Maple Leaf, Sierpiński / Tree
  - Editable transform weights & matrix parameter sliders, iteration speed, and clear/re-accumulate controls
- Integration: Link `./shared/theme.css`, `./shared/runtime.js` (`Theme.initButton`, `createSafetyController`, `createCamera`), back-link to `./index.html`, register in `manifest.json` and sync `FALLBACK_MANIFEST` in `index.html`
- Verify: `python serve.py --no-open` (check hub category/search, theme switching, presets, Play/Pause, 0 console errors)
