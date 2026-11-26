# FUT-02: Falling Sand / Cellular Powder Elements Lab

## What It Is
Classic cellular automata sandbox with gravity, density displacement, and local chemical reactions (Sand, Water, Fire, Smoke, Wood, Acid, Stone, Gunpowder).

## Target Architecture
- File: `playground/toys/falling_sand.html`
- Engine: Alternating horizontal scan direction per row (`Uint8Array` element + velocity/lifetime planes) to avoid directional bias
- Topologies: Terrarium (sealed box) & Open-Bottom Drain
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json`
