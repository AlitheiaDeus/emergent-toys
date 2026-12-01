# FUT-23: Truchet Walks (Dynamic Tile-Rotating Walker)

## What It Is
One or more autonomous walkers traverse a grid of Smith–Truchet quarter-circle arc tiles and dynamically rotate/flip tiles according to traversal rules as they move, carving evolving loops and highways.

## Target Architecture
- File: `truchet_walks.html` (hub category: `"discrete"`, accent: `"violet"`)
- Compute & Rendering:
  - Tile orientation grid (`Uint8Array`, `0` = `/` arcs, `1` = `\` arcs) plus walker state (`x`, `y`, entry edge `N/E/S/W`, optional internal state)
  - Fast Canvas2D rendering (dirty-tile redraw or pre-rendered offscreen tile sprites) with optional path-trail/visit-count heat overlay
  - Frame loop and multi-step speed governed by `ToysRuntime.createSafetyController(...)`
- Rules, Topologies & Controls:
  - Tile rotation rules: Flip on exit, Flip on entry, Parity/visit-count flip, Multi-walker collision/shared-grid interactions
  - Topologies: Terrarium (bounce), 3x3 Infinite wrap, and `ToysRuntime.CubeNet` (seam edge/direction rotation via `CubeNet.mapCell` + `CubeNet.rotateVec`)
  - Click-to-flip tiles, walker count slider, initial grid patterns (uniform, checkerboard, random seeded via `cyrb128` + `mulberry32`)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js` (`Theme.initButton`, `createSafetyController`, `CubeNet`), back-link to `./index.html`, register in `manifest.json` and sync `FALLBACK_MANIFEST` in `index.html`
- Verify: `python serve.py --no-open` (check hub category/search, theme switching, topologies, Play/Pause, 0 console errors)
