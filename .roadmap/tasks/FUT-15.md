# FUT-15: Voronoi & Lloyd's Relaxation Foam

## What It Is
Drop or scatter seed points and watch Voronoi cells morph in real time; toggle Lloyd's relaxation to watch chaotic irregular polygons smoothly crystalize into organic hexagonal soap foam.

## Target Architecture
- File: `voronoi_lloyd.html`
- Engine: Jump Flooding Algorithm (WebGL2/Canvas) or Delaunay/clipping for smooth 60fps Voronoi + centroid relaxation
- Interactions: Click/drag to add/move seeds, toggle relaxation, weighted/colorized cell modes
- Integration: Link `./shared/theme.css`, `./shared/runtime.js`, register in `manifest.json` and `index.html` `FALLBACK_MANIFEST`
