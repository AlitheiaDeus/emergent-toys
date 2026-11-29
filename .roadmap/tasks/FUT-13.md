# FUT-13: Ising Model (Spin Magnetization & Domain Coarsening)

## What It Is
2D lattice of `±1` magnetic spins updated via Metropolis-Hastings / Wolff cluster flips. Sweep temperature $T$ across the Curie critical point $T_c \approx 2.269$ to watch domains freeze, coarsen, or melt into fractal critical fluctuations.

## Target Architecture
- File: `ising_model.html`
- Engine: `Int8Array` spin grid with checkerboard / Wolff cluster updates in `Uint32Array` pixel buffer
- Controls: Temperature $T$ slider (with $T_c$ marker), external field $H$, quench/heat presets
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
