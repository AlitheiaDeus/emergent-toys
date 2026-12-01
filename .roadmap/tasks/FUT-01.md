# FUT-01: Gray-Scott Reaction-Diffusion (Canvas2D Turing Patterns)

## What It Is
Two diffusing chemicals ($U, V$) reacting on a 2D surface ($U + 2V \to 3V$) with feed rate $f$ and kill rate $k$. Produces lifelike coral, spots, stripes, worms, and self-replicating mitosis spots (Turing morphogenesis).

## Target Architecture
- File: `reaction_diffusion.html` (hub category: `"continuous"`, accent: `"cyan"` or `"emerald"`)
- Compute: Pure Canvas2D `Float32Array` ping-pong buffers (`U`, `V`, `U_next`, `V_next`) with 9-point Laplacian and `Uint32Array` `ImageData` rendering (matching the other labs; defer WebGL2 until a batch upgrade across all labs)
- Frame Safety: Multiple PDE substeps per animation frame governed by `ToysRuntime.createSafetyController(...)`
- Presets: Coral (`f=0.0545, k=0.062`), Mitosis (`f=0.0367, k=0.0649`), Worms (`f=0.078, k=0.061`), Solitons (`f=0.03, k=0.062`), Maze, Fingerprint
- Topologies: Terrarium, 3x3 Infinite, Cube Net (via `ToysRuntime.CubeNet`)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js` (`Theme.initButton`, `createSafetyController`, `createCamera`), back-link to `./index.html`, register in `manifest.json` and sync `FALLBACK_MANIFEST` in `index.html`
- Verify: `python serve.py --no-open` (check hub filter/search, theme switching, Play/Pause, presets, and 0 console errors)
