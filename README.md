# Emergent Toys Hub

A collection of self-contained HTML/Canvas simulations for cellular automata, *Physarum* slime mold networks, multi-species particle life, 2D flocking boids, and critical percolation — styled with a utilitarian multi-theme UI (`Chalk`, `Plum`, `Slate`, `Forge`, `Ramapillar`) and built-in CPU/GPU safety guards.

![Emergent Toys Hub](./assets/hub.png)

## Quick Launch

Run the included launcher (picks a random free port, prints `http://localhost:<port>/`, and opens your browser automatically):

```bash
python serve.py
```

Or pass a specific port (`python serve.py 8000`) / skip auto-open (`python serve.py --no-open`).

---

## Simulations

| Lab | Highlights | Topologies | Sample |
| :--- | :--- | :--- | :---: |
| **[Pixel Automata Lab](./labs/pixel_automata.html)** | Langton's Ant, Multi-Color / Forward Turmite (`R/L/F/U`), Conway's Game of Life (`B.../S...`) | Terrarium, Open World (`32×32` sparse chunks), 3x3 Infinite, Cube Net | ![Pixel Automata](./assets/pixel_automata.png) |
| **[Physarum Slime Mold](./labs/slime_mold.html)** | Continuous chemoattractant-sensing agents, disintegrating golden oats (`0..255` nutrient), exploratory empty-space wandering | Terrarium, Open World, 3x3 Infinite, 5-Tile Cross, Cube Net (`6×96` cap) | ![Slime Mold](./assets/slime_mold.png) |
| **[Particle Life](./labs/particle_life.html)** | Spatial-hash multi-species attraction/repulsion, interactive 3-layer `N×N` coupling matrix (`FORCES`, `MIN_RAD`, `MAX_RAD`), 6 presets | Torus 3x3, 5-Tile Cross, Cube Net, Open Plane | ![Particle Life](./assets/particle_life.png) |
| **[2D Boids Flocking](./labs/boids.html)** | Spatial-hash Reynolds flocking (Separation, Alignment, Cohesion), paintable obstacles, attract/predator probes, autonomous hawk | Terrarium, Toroidal Wrap, Cube Net | ![2D Boids](./assets/boids.png) |
| **[Percolation & Forest Fire](./labs/percolation_fire.html)** | Static Site Percolation (Union-Find spanning clusters near $p_c \approx 0.5927$) + Drossel-Schwabl Forest Fire | Terrarium, 3x3 Wrap, Cube Net | ![Percolation and Forest Fire](./assets/percolation_fire.png) |
| **[Schelling Segregation](./labs/schelling.html)** | Colored communities with scattered gaps, `n/8` neighbor tolerance, random vs. nearest-happy relocation, live settling sparkline, interactive brush | Terrarium, Toroidal Wrap | — |
| **[Pólya's Urn](./labs/polya_urn.html)** | Self-reinforcing Green/White urn, spotlight trial ratio convergence with `±Δ` step-weight decay, multi-trial histogram + exact Beta/Binomial PDF overlay | Stochastic Lab | — |
| **[Smith–Truchet Tiles](./labs/truchet_tiles.html)** | Randomized quarter-circle arc tilings, exact internal closed loops vs. external strands tracer, non-mixing 2-color alternating zone fills, click-to-flip | Interactive Plane | — |
| **[Branching Coins](./labs/branching_coins.html)** | Parallel Galton–Watson coin duplication (2–5 colors), live Heads probability $p$ knob morphing 50/50 spike &harr; wide dome &harr; Yule/Pólya Uniform, 3-color Ternary Triangle simplex | Stochastic Lab | — |
| **[BML Traffic Jam](./labs/bml_traffic.html)** | East/North local-step cars, live Flow Rate %, diagonal gridlock phase transition, paintable roadblocks | Terrarium, 3x3 Infinite, Cube Net | — |
| **[Termite Chip Piles](./labs/termite_clustering.html)** | Blind foraging termites picking up & dropping woodchips on contact to form emergent islands | Terrarium, 3x3 Infinite, Cube Net | — |
| **[Excitable Media](./labs/excitable_media.html)** | Greenberg–Hastings spiral waves with firing/refractory cooldowns, 4-Way/8-Way neighborhoods, spark & wall brushes | Terrarium, 3x3 Infinite, Cube Net | — |
| **[Wa-Tor Ocean](./labs/wator.html)** | Sharks & Fish local predation, breeding ages, starvation energy, and chasing population waves | Terrarium, 3x3 Infinite, Cube Net | — |
| **[RPS / Cyclic Grid](./labs/rps_grid.html)** | 3–8 species random-walking in empty space and converting prey on contact (`4-Way` / `8-Way`) | Terrarium, 3x3 Infinite, Cube Net | — |
| **[Dragon Curve Fractals](./labs/dragon_curve.html)** | Heighway, Twin, and Terdragon paper-folding fractal walkers with click-to-spawn | Terrarium, Open World, 3x3 Infinite, 5-Tile Cross, Cube Net | — |
| **[Plasmodium Colony](./labs/plasmodium.html)** | Continuous vascular slime mold graph: branching feathers, analytical oat scent, volume reallocation, path thickening, colony fusion, and dormancy/rescue | Terrarium, Open World, 3x3 Infinite, 5-Tile Cross, Cube Net | — |
| **[Chord Envelopes](./labs/chord_envelopes.html)** | Straight-line emergent curves: Times Table Circle ($n \to k \cdot n$), draggable-focus Ellipse/Hyperbola folding, Astroid & Parabolic stitching, Square/Polygon pursuit spirals, and Maurer Roses | Interactive Plane | — |
| **[Arctic Circle Theorem](./labs/arctic_circle.html)** | Aztec Diamond domino shuffling (Annihilate → Slide → Fill $2\times 2$) with four frozen brick-wall corners, liquid interior, tunable horizontal bias $p$ (Circle ↔ Ellipse), and deterministic seeds | Stochastic Lab | — |

---

## Architecture & Safety

- **Zero Build Step**: Pure HTML + Canvas2D + vanilla JS (`shared/runtime.js`, `shared/theme.css`).
- **6-Face Cube Net (`ToysRuntime.CubeNet`)**: Exact 3D edge-crossing coordinate and velocity/heading rotations across all 12 cube seams.
- **Resource Guards (`ToysRuntime.createSafetyController`)**: Auto-pauses when the browser tab is hidden (`visibilitychange`) and dynamically throttles sub-steps if frame compute exceeds `10.5 ms`.
- **Roadmap**: Future toy specs (Gray-Scott Reaction-Diffusion, Falling Sand, Curl-Noise Vector Field) are tracked in `.roadmap/`.
