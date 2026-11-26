/**
 * Shared runtime primitives for Emergent Toys Hub:
 * - Deterministic PRNG (cyrb128 + mulberry32)
 * - Exact 6-face Cube Net manifold coordinate & vector transforms
 * - Frame-budget governor & visibility auto-pause (CPU/GPU safety)
 */
(function (global) {
  'use strict';

  function cyrb128(str) {
    let h1 = 1779033703, h2 = 3144134277, h3 = 1013904242, h4 = 2773480762;
    for (let i = 0, k; i < str.length; i++) {
      k = str.charCodeAt(i);
      h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
      h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
      h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
      h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
    }
    h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
    h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
    h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
    h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
    return [(h1 ^ h2 ^ h3 ^ h4) >>> 0, (h2 ^ h1) >>> 0, (h3 ^ h1) >>> 0, (h4 ^ h1) >>> 0];
  }

  function mulberry32(a) {
    return function () {
      let t = (a += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateRandomAlphaSeed() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'LAB-';
    for (let i = 0; i < 6; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function packRGBA(r, g, b, a = 255) {
    return ((a & 0xff) << 24) | ((b & 0xff) << 16) | ((g & 0xff) << 8) | (r & 0xff);
  }

  function hslToRgb(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
  }

  // 4x3 Horizontal Cross Cube Net: 0=Top, 1=Left, 2=Front, 3=Right, 4=Back, 5=Bottom
  const CUBE_NET_CELLS = [
    { face: 0, gx: 1, gy: 0, label: 'TOP' },
    { face: 1, gx: 0, gy: 1, label: 'LEFT' },
    { face: 2, gx: 1, gy: 1, label: 'FRONT' },
    { face: 3, gx: 2, gy: 1, label: 'RIGHT' },
    { face: 4, gx: 3, gy: 1, label: 'BACK' },
    { face: 5, gx: 1, gy: 2, label: 'BOTTOM' }
  ];

  // Adjacency table: [face][exitEdge 0=N, 1=E, 2=S, 3=W] -> { face, entry, flip }
  // entry = edge on target face that is entered; rot = ((entry + 2) - exitEdge + 4) % 4
  const CUBE_ADJ = [
    // 0: Top
    [
      { face: 4, entry: 0, flip: true },  // N -> Back N (180)
      { face: 3, entry: 0, flip: true },  // E -> Right N (CW 90)
      { face: 2, entry: 0, flip: false }, // S -> Front N (0)
      { face: 1, entry: 0, flip: false }  // W -> Left N (CCW 90)
    ],
    // 1: Left
    [
      { face: 0, entry: 3, flip: false }, // N -> Top W (CW 90)
      { face: 2, entry: 3, flip: false }, // E -> Front W (0)
      { face: 5, entry: 3, flip: true },  // S -> Bottom W (CCW 90)
      { face: 4, entry: 1, flip: false }  // W -> Back E (0)
    ],
    // 2: Front
    [
      { face: 0, entry: 2, flip: false }, // N -> Top S (0)
      { face: 3, entry: 3, flip: false }, // E -> Right W (0)
      { face: 5, entry: 0, flip: false }, // S -> Bottom N (0)
      { face: 1, entry: 1, flip: false }  // W -> Left E (0)
    ],
    // 3: Right
    [
      { face: 0, entry: 1, flip: true },  // N -> Top E (CCW 90)
      { face: 4, entry: 3, flip: false }, // E -> Back W (0)
      { face: 5, entry: 1, flip: false }, // S -> Bottom E (CW 90)
      { face: 2, entry: 1, flip: false }  // W -> Front E (0)
    ],
    // 4: Back
    [
      { face: 0, entry: 0, flip: true },  // N -> Top N (180)
      { face: 1, entry: 3, flip: false }, // E -> Left W (0)
      { face: 5, entry: 2, flip: true },  // S -> Bottom S (180)
      { face: 3, entry: 1, flip: false }  // W -> Right E (0)
    ],
    // 5: Bottom
    [
      { face: 2, entry: 2, flip: false }, // N -> Front S (0)
      { face: 3, entry: 2, flip: false }, // E -> Right S (CCW 90)
      { face: 4, entry: 2, flip: true },  // S -> Back S (180)
      { face: 1, entry: 2, flip: true }   // W -> Left S (CW 90)
    ]
  ];

  function rotateVec(dx, dy, rot) {
    const r = ((rot % 4) + 4) % 4;
    if (r === 0) return [dx, dy];
    if (r === 1) return [-dy, dx];
    if (r === 2) return [-dx, -dy];
    return [dy, -dx];
  }

  /**
   * Map discrete integer cell (face, x, y) across cube edges at arbitrary depth < W.
   * When allowCornerFallback is false, true diagonal corners (xOut && yOut) return null
   * because a cube corner only has 3 adjacent faces.
   */
  function mapCubeCell(face, x, y, W, allowCornerFallback = false) {
    let f = face;
    let cx = x;
    let cy = y;
    let totalRot = 0;

    for (let iter = 0; iter < 3; iter++) {
      if (cx >= 0 && cx < W && cy >= 0 && cy < W) {
        return { face: f, x: cx, y: cy, rot: totalRot };
      }
      const xOut = cx < 0 || cx >= W;
      const yOut = cy < 0 || cy >= W;
      if (xOut && yOut && !allowCornerFallback) {
        return null;
      }

      // Pick dominant axis first if both are out of bounds (continuous sensor fallback)
      let edge = 0;
      let u = 0;
      let over = 0;
      const ox = cx < 0 ? -cx : cx >= W ? cx - W + 1 : 0;
      const oy = cy < 0 ? -cy : cy >= W ? cy - W + 1 : 0;

      if (oy >= ox) {
        edge = cy < 0 ? 0 : 2;
        over = oy;
        u = Math.max(0, Math.min(W - 1, cx));
      } else {
        edge = cx >= W ? 1 : 3;
        over = ox;
        u = Math.max(0, Math.min(W - 1, cy));
      }

      const adj = CUBE_ADJ[f][edge];
      const rot = (adj.entry + 2 - edge + 4) % 4;
      const u2 = adj.flip ? (W - 1 - u) : u;
      const remX = (edge === 1 || edge === 3) ? 0 : (cx < 0 ? cx : cx >= W ? cx - (W - 1) : 0);
      const remY = (edge === 0 || edge === 2) ? 0 : (cy < 0 ? cy : cy >= W ? cy - (W - 1) : 0);
      const [rx, ry] = rotateVec(remX, remY, rot);

      f = adj.face;
      totalRot = (totalRot + rot) % 4;
      const depth = Math.min(W - 1, over - 1);
      if (adj.entry === 0) {
        cx = Math.max(0, Math.min(W - 1, u2 + rx));
        cy = depth;
      } else if (adj.entry === 1) {
        cx = W - 1 - depth;
        cy = Math.max(0, Math.min(W - 1, u2 + ry));
      } else if (adj.entry === 2) {
        cx = Math.max(0, Math.min(W - 1, u2 + rx));
        cy = W - 1 - depth;
      } else {
        cx = depth;
        cy = Math.max(0, Math.min(W - 1, u2 + ry));
      }
      if (!xOut || !yOut) break;
    }

    return {
      face: f,
      x: Math.max(0, Math.min(W - 1, cx)),
      y: Math.max(0, Math.min(W - 1, cy)),
      rot: totalRot
    };
  }

  /**
   * Map continuous float position (face, x, y) and heading/velocity across cube seams.
   * Properly preserves sub-pixel along-edge coordinate (including flip) and overshoot depth.
   */
  function mapCubeFloat(face, x, y, W) {
    let f = face;
    let cx = x;
    let cy = y;
    let totalRot = 0;

    for (let iter = 0; iter < 3; iter++) {
      if (cx >= 0 && cx < W && cy >= 0 && cy < W) break;

      const ox = cx < 0 ? -cx : cx >= W ? cx - W : 0;
      const oy = cy < 0 ? -cy : cy >= W ? cy - W : 0;
      let edge, u, over, remAlong;

      if (oy >= ox) {
        edge = cy < 0 ? 0 : 2;
        over = oy;
        u = Math.max(0, Math.min(W - 1e-5, cx));
        remAlong = cx - u;
      } else {
        edge = cx >= W ? 1 : 3;
        over = ox;
        u = Math.max(0, Math.min(W - 1e-5, cy));
        remAlong = cy - u;
      }

      const adj = CUBE_ADJ[f][edge];
      const rot = (adj.entry + 2 - edge + 4) % 4;
      const u2 = adj.flip ? (W - u) : u;
      const clampedU2 = Math.max(0, Math.min(W - 1e-5, u2));
      const clampedOver = Math.min(W - 1e-5, over);

      // Carry remaining corner overshoot orthogonally if both axes exceeded bounds
      const [rx, ry] = rotateVec(
        (edge === 0 || edge === 2) ? remAlong : 0,
        (edge === 1 || edge === 3) ? remAlong : 0,
        rot
      );

      f = adj.face;
      totalRot = (totalRot + rot) % 4;

      if (adj.entry === 0) {
        cx = clampedU2 + rx;
        cy = clampedOver;
      } else if (adj.entry === 1) {
        cx = W - clampedOver;
        cy = clampedU2 + ry;
      } else if (adj.entry === 2) {
        cx = clampedU2 + rx;
        cy = W - clampedOver;
      } else {
        cx = clampedOver;
        cy = clampedU2 + ry;
      }
    }

    return {
      face: f,
      x: Math.max(0, Math.min(W - 1e-5, cx)),
      y: Math.max(0, Math.min(W - 1e-5, cy)),
      rot: totalRot
    };
  }

  /**
   * Resource & CPU/GPU Safety Governor:
   * - Tracks rolling frame compute time and throttles stepsPerFrame if exceeding maxStepMs
   * - Auto-pauses when browser tab is hidden and restores running state on return
   */
  function createSafetyController(options) {
    const maxStepMs = (options && options.maxStepMs) || 10.5;
    const onAutoPauseChange = options && options.onAutoPauseChange;
    let hiddenPaused = false;
    let throttleScale = 1.0;

    document.addEventListener('visibilitychange', () => {
      if (!options || !options.getRunning || !options.setRunning) return;
      if (document.visibilityState === 'hidden') {
        if (options.getRunning()) {
          hiddenPaused = true;
          options.setRunning(false, true);
        }
      } else if (hiddenPaused) {
        hiddenPaused = false;
        options.setRunning(true, true);
      }
      if (onAutoPauseChange) onAutoPauseChange(hiddenPaused);
    });

    function allowedSteps(requestedSteps) {
      return Math.max(1, Math.floor(requestedSteps * throttleScale));
    }

    function recordFrameCost(elapsedMs) {
      if (elapsedMs > maxStepMs) {
        throttleScale = Math.max(0.2, throttleScale * 0.75);
      } else if (elapsedMs < maxStepMs * 0.55 && throttleScale < 1.0) {
        throttleScale = Math.min(1.0, throttleScale + 0.08);
      }
    }

    function getStatus() {
      return {
        throttled: throttleScale < 0.99,
        throttleScale
      };
    }

    return { allowedSteps, recordFrameCost, getStatus };
  }

  const THEMES = [
    { id: 'chalk', label: 'Theme: Chalk' },
    { id: 'plum', label: 'Theme: Plum' },
    { id: 'slate', label: 'Theme: Slate' },
    { id: 'forge', label: 'Theme: Forge' },
    { id: 'ramapillar', label: 'Theme: Ramapillar' }
  ];

  function applyTheme(themeId) {
    const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-theme', found.id);
    }
    try { localStorage.setItem('toys_theme', found.id); } catch (_) {}
    return found;
  }

  function getThemeColors() {
    if (typeof document === 'undefined' || typeof getComputedStyle === 'undefined') {
      return { bgMain: '#0F1412', bgPanel: '#16211D', border: '#3A4D45', accent: '#00F5D4', secondary: '#B5FF4D', hot: '#FF4D80', warm: '#FFB800' };
    }
    const cs = getComputedStyle(document.documentElement);
    return {
      bgMain: cs.getPropertyValue('--bg-main').trim() || '#0F1412',
      bgPanel: cs.getPropertyValue('--bg-panel').trim() || '#16211D',
      border: cs.getPropertyValue('--border').trim() || '#3A4D45',
      accent: cs.getPropertyValue('--accent-primary').trim() || '#00F5D4',
      secondary: cs.getPropertyValue('--accent-secondary').trim() || '#B5FF4D',
      hot: cs.getPropertyValue('--accent-hot').trim() || '#FF4D80',
      warm: cs.getPropertyValue('--accent-warm').trim() || '#FFB800'
    };
  }

  function initThemeButton(btnEl) {
    let saved = 'chalk';
    try {
      const urlTheme = new URLSearchParams(window.location.search).get('theme');
      saved = urlTheme || localStorage.getItem('toys_theme') || 'chalk';
    } catch (_) {}
    let cur = applyTheme(saved);
    if (btnEl) {
      btnEl.textContent = cur.label;
      btnEl.addEventListener('click', () => {
        const idx = THEMES.findIndex((t) => t.id === cur.id);
        cur = applyTheme(THEMES[(idx + 1) % THEMES.length].id);
        btnEl.textContent = cur.label;
      });
    }
    return cur;
  }

  // Apply saved theme immediately on script load to avoid flash
  if (typeof document !== 'undefined') {
    let initial = 'chalk';
    try { initial = new URLSearchParams(window.location.search).get('theme') || localStorage.getItem('toys_theme') || 'chalk'; } catch (_) {}
    applyTheme(initial);
  }

  /**
   * 2D Orthographic Pan & Zoom Camera (wheel zoom + right/middle/Alt-drag pan)
   */
  function createCamera(canvas, onChange, getWrapBounds) {
    const cam = { x: 0, y: 0, zoom: 1.0, isPanning: false };
    let panStartX = 0, panStartY = 0, camStartX = 0, camStartY = 0;

    function wrapIfPeriodic() {
      if (!getWrapBounds) return;
      const b = getWrapBounds();
      if (!b || b.w <= 0 || b.h <= 0) return;
      cam.x = b.ox + ((((cam.x - b.ox) % b.w) + b.w) % b.w);
      cam.y = b.oy + ((((cam.y - b.oy) % b.h) + b.h) % b.h);
    }

    function screenToWorld(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      return {
        x: cam.x + (sx - canvas.width * 0.5) / cam.zoom,
        y: cam.y + (sy - canvas.height * 0.5) / cam.zoom
      };
    }

    function reset(cx = 0, cy = 0, zoom = 1.0) {
      cam.x = cx;
      cam.y = cy;
      cam.zoom = zoom;
      if (onChange) onChange();
    }

    function applyTransform(ctx) {
      ctx.translate(canvas.width * 0.5, canvas.height * 0.5);
      ctx.scale(cam.zoom, cam.zoom);
      ctx.translate(-cam.x, -cam.y);
    }

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const before = screenToWorld(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      cam.zoom = Math.max(0.2, Math.min(8.0, cam.zoom * factor));
      const after = screenToWorld(e.clientX, e.clientY);
      cam.x += before.x - after.x;
      cam.y += before.y - after.y;
      wrapIfPeriodic();
      if (onChange) onChange();
    }, { passive: false });

    canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 1 || e.button === 2 || e.altKey) {
        cam.isPanning = true;
        panStartX = e.clientX;
        panStartY = e.clientY;
        camStartX = cam.x;
        camStartY = cam.y;
        canvas.setPointerCapture(e.pointerId);
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!cam.isPanning) return;
      cam.x = camStartX - (e.clientX - panStartX) / cam.zoom;
      cam.y = camStartY - (e.clientY - panStartY) / cam.zoom;
      wrapIfPeriodic();
      if (onChange) onChange();
    });

    function endPan(e) {
      if (!cam.isPanning) return;
      cam.isPanning = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    }
    canvas.addEventListener('pointerup', endPan);
    canvas.addEventListener('pointercancel', endPan);

    cam.screenToWorld = screenToWorld;
    cam.reset = reset;
    cam.applyTransform = applyTransform;
    return cam;
  }

  global.ToysRuntime = {
    cyrb128,
    mulberry32,
    generateRandomAlphaSeed,
    packRGBA,
    hslToRgb,
    CubeNet: {
      CELLS: CUBE_NET_CELLS,
      ADJ: CUBE_ADJ,
      rotateVec,
      mapCell: mapCubeCell,
      mapFloat: mapCubeFloat
    },
    Theme: {
      THEMES,
      apply: applyTheme,
      colors: getThemeColors,
      initButton: initThemeButton
    },
    createCamera,
    createSafetyController
  };
})(window);
