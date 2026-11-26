# FUT-03: Curl-Noise Vector Field & Fluid Tracer Lab

## What It Is
Divergence-free 2D curl-noise & interactive vortex/sink/source vector field with thousands of advected tracer particles and glowing velocity trails — natural sibling to `slime_mold.html` in the Continuous Fields category.

## Target Architecture
- File: `playground/toys/vector_field.html`
- Engine: Simplex/Perlin curl potential + user-placed dipoles/vortices + `Float32Array` tracer advection
- Topologies: Terrarium, 3x3 Infinite, Cube Net (using `ToysRuntime.CubeNet.mapFloat` + `rotateVec`)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json`
