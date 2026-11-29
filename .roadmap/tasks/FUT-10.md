# FUT-10: Double Pendulum Chaos Array

## What It Is
Spawn 50–200 double pendulums separated by `0.0001 rad` in initial angle and watch them swing in eerie unison for a few seconds before sensitivity to initial conditions explodes into a rainbow fan of chaos.

## Target Architecture
- File: `double_pendulum.html`
- Physics: RK4 integration of Lagrangian double-pendulum equations in `Float64Array` / `Float32Array`
- Visuals: Rainbow HSL phase-spread arms + fading tip-trail buffer + click-to-reset/randomize angle
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
