# FUT-16: Galton Board (Animated Physics Quincunx)

## What It Is
Animated physical Galton board where balls fall through staggered peg rows with adjustable left/right bias $p$ and bounce physics, clinking into bins to organically build a Binomial / Normal distribution.

## Target Architecture
- File: `galton_board.html`
- Focus: Tactile ball-and-peg animation (not just a static bar chart) with smooth sub-stepped collisions and optional soft peg clicks
- Controls: Bias $p$, peg rows, drop rate / burst
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
