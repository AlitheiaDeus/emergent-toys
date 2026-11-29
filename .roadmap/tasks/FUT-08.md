# FUT-08: Pendulum Wave & Kuramoto Coupled Chimes

## What It Is
A row of oscillators with staggered frequencies (Pendulum Wave) or coupled phase synchronization (Kuramoto Model) that drift from unison into traveling waves, double helices, and synchronized pulses—with optional Web Audio pentatonic chimes on zero-crossing.

## Target Architecture
- File: `pendulum_chimes.html`
- Modes: Uncoupled Pendulum Wave (exact harmonic period ratios) & Kuramoto Coupled Oscillators (live coupling $K$ slider)
- Audio: Opt-in Web Audio API soft sine/bell synth (muted by default until user clicks Play/Audio toggle)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
