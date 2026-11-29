# FUT-14: Wave Function Collapse (Animated Tile Propagation)

## What It Is
Step-by-step constraint propagation on a 2D tile grid where lowest-entropy cells collapse and propagate adjacency rules outward in visible ripples, turning blank grids into seamless circuits, pipes, or islands.

## Target Architecture
- File: `wfc_tiles.html`
- Engine: Bitmask superposition `Uint32Array` + entropy heap + animated wave propagation & backtrack-on-contradiction
- Tilesets: Circuit board, Truchet/pipes, terrain/coastline
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
