# FUT-18: Phyllotaxis Spiral (Golden Angle 137.508°)

## What It Is
Interactive sunflower spiral generator placing successive florets along `r = c * sqrt(n)` and `theta = n * divergenceAngle`, revealing emergent Fibonacci parastichy spirals at the golden angle (`137.508°`).

## Target Architecture
- File: `phyllotaxis.html` (hub category: `"continuous"`, accent: `"amber"`)
- Algorithm: Polar-to-Cartesian placement `r = c * Math.sqrt(n)`, `theta = n * (angleDeg * Math.PI / 180)` with continuous growth animation and instant full-render mode
- Controls & Presets:
  - Divergence angle slider (`0°–360°`, fine-tuning around `137.508°`) with quick presets: Golden Angle (`137.507764°`), `137.3°`, `137.6°`, Lucas Angle (`99.5°`), Rational spokes
  - Seed count slider, spacing `c`, dot size scaling, and Fibonacci parastichy spiral highlighting (toggleable `F_k` spiral arms)
  - `ToysRuntime.createCamera(...)` pan/zoom + Canvas2D rendering
- Integration: Link `./shared/theme.css`, `./shared/runtime.js` (`Theme.initButton`, `createSafetyController`, `createCamera`), back-link to `./index.html`, register in `manifest.json` and sync `FALLBACK_MANIFEST` in `index.html`
- Verify: `python serve.py --no-open` (check hub category/search, theme switching, angle presets, Play/Pause, 0 console errors)
