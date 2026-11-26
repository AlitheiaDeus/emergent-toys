# FUT-01: Gray-Scott Reaction-Diffusion (WebGL2 Turing Patterns)

## What It Is
Two diffusing chemicals ($U, V$) reacting on a 2D surface ($U + 2V \to 3V$) with feed rate $f$ and kill rate $k$. Produces lifelike coral, spots, stripes, worms, and self-replicating mitosis spots (Turing morphogenesis).

## Target Architecture
- File: `playground/toys/reaction_diffusion.html`
- Compute: WebGL2 ping-pong floating-point FBO (`RGBA16F` / `RGBA32F` with `EXT_color_buffer_float` fallback to CPU `Float32Array`)
- Presets: Coral (`f=0.0545, k=0.062`), Mitosis (`f=0.0367, k=0.0649`), Worms (`f=0.078, k=0.061`), Solitons (`f=0.03, k=0.062`)
- Topologies: Terrarium, 3x3 Infinite, Cube Net (via `ToysRuntime.CubeNet`)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json`
