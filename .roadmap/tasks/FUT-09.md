# FUT-09: Euclidean Polyrhythm & Bouncing-Ball Sequencer

## What It Is
Tactile kinetic music toy: bouncing balls inside concentric rings, polygons, or a circular Euclidean rhythm wheel (`E(k, n)` via Bjorklund's algorithm) that trigger soft Web Audio marimba/bell tones and ripple flashes on every impact.

## Target Architecture
- File: `euclidean_chimes.html`
- Modes: Bouncing-Ball Rings / Polygons & Circular Euclidean Polyrhythm Wheel
- Audio: Web Audio API pentatonic/major/minor scale chime synth with velocity-mapped gain
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
