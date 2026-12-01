# FUT-19: True State Turmite Mode + Golden Ratio Turmite Preset (Pixel Automata)

## What It Is
Upgrade the existing Pixel Automata lab with a true finite-state Turmite transition table (`(state, color) -> (writeColor, turn, nextState)`) and ship the 2-state, 2-color Golden Ratio Turmite as a built-in preset.

## Target Architecture
- File: `pixel_automata.html` (extend the existing lab rather than creating a standalone `.html` file)
- Engine: True multi-state Turmite step function indexing `(currentState, cellColor)` to `{ write, turn (L/R/F/U), nextState }` on the existing grid (`Uint8Array`)
- Golden Ratio Turmite Preset (2-state `A`/`B`, 2-color `0` empty / `1` marked):
  - State `A` on empty (`0`): turn left (`L`), write (`1`), switch to `B`
  - State `A` on marked (`1`): turn left (`L`), keep (`1`), switch to `B`
  - State `B` on empty (`0`): turn right (`R`), write (`1`), stay `B`
  - State `B` on marked (`1`): go straight (`F`), erase (`0`), switch to `A`
- UI & Topologies:
  - Interactive state-transition table viewer/editor + additional classic 2-state Turmite presets (e.g., Spiral Growth, Chaotic Highway)
  - Works seamlessly across Terrarium, Open World, 3x3 Infinite, and `ToysRuntime.CubeNet`
- Integration: Keep `./shared/theme.css` and `./shared/runtime.js` (`createSafetyController`, `Theme.initButton`, `CubeNet`); update `manifest.json` and `index.html` `FALLBACK_MANIFEST` metadata if needed
- Verify: `python serve.py --no-open` (launch `pixel_automata.html`, run Golden Ratio Turmite preset across Terrarium & Cube Net, test Play/Pause and theme switching, 0 console errors)
