# FUT-11: Chladni Plate Nodal Patterns

## What It Is
Vibrate a square or circular metal plate at resonant `(m, n)` mode frequencies and watch thousands of virtual sand grains bounce off antinodes and settle into crisp geometric Chladni nodal lines.

## Target Architecture
- File: `chladni_plate.html`
- Math: Standing-wave amplitude $|\cos(n\pi x)\cos(m\pi y) - \cos(m\pi x)\cos(n\pi y)|$ driving stochastic grain jitter
- Controls: `m`, `n` sliders, continuous frequency sweep, square/circular plate toggle, optional subtle harmonic drone
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
