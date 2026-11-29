# FUT-12: Abelian Sandpile (Self-Organized Criticality Mandalas)

## What It Is
Drop sand grains onto a 2D grid where any cell with `>= 4` grains topples 1 grain to each of its 4 neighbors—producing intricate, self-similar fractal mandalas and cascading avalanches.

## Target Architecture
- File: `abelian_sandpile.html`
- Engine: `Int32Array` grid with batched multi-step toppling per frame + color-mapped height (`0, 1, 2, 3, 4+`)
- Interactions: Continuous center pour, click-to-drop, preset seeds (massive center pile, diamond, multi-source)
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
