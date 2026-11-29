# FUT-07: Lenia (Continuous Game of Life)

## What It Is
Continuous-space, continuous-time generalization of Conway's Game of Life using smooth ring kernels and Gaussian growth mappings. Produces lifelike, swimming, squishy artificial organisms (`Orbium`, `Hydrogeminium`, `Scutium`).

## Target Architecture
- File: `lenia.html`
- Compute: Precomputed 2D FFT / separable or WebGL2 fragment shader convolution (`Float32Array` fallback)
- Presets: `Orbium` glider, `Hydrogeminium` swimmer, `Scutium`, random primordial soup
- Topologies: Toroidal Wrap, Terrarium, optional Cube Net
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
