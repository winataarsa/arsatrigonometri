/* ==========================================================================
   Parametric Mathematical SVG Diagram Engine (7 Diagram Types)
   Produces crisp, textbook-grade, print-safe SVG figures for Trigonometry
   ========================================================================== */
(function () {
  'use strict';

  const PALETTE = {
    ink: '#1e293b',
    muted: '#64748b',
    grid: '#e2e8f0',
    axis: '#475569',
    indigo: '#4f46e5',
    indigoSoft: 'rgba(79, 70, 229, 0.11)',
    teal: '#0d9488',
    tealSoft: 'rgba(13, 148, 136, 0.12)',
    rose: '#e11d48',
    roseSoft: 'rgba(225, 29, 72, 0.11)',
    amber: '#d97706',
    amberSoft: 'rgba(217, 119, 6, 0.13)',
    slate: '#334155',
    slateSoft: 'rgba(51, 65, 85, 0.08)',
    sky: '#0284c7',
    skySoft: 'rgba(2, 132, 199, 0.10)',
    green: '#15803d',
    paper: '#ffffff'
  };

  function col(name, fallback) {
    return PALETTE[name] || fallback || PALETTE.indigo;
  }

  function colSoft(name) {
    const map = {
      indigo: PALETTE.indigoSoft,
      teal: PALETTE.tealSoft,
      rose: PALETTE.roseSoft,
      amber: PALETTE.amberSoft,
      slate: PALETTE.slateSoft
    };
    return map[name] || PALETTE.indigoSoft;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function r2(n) {
    return Math.round(n * 100) / 100;
  }

  function deg2rad(d) {
    return (d * Math.PI) / 180;
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function formatRadFromDeg(deg) {
    if (Math.abs(deg) < 1e-6) return '0';
    const sign = deg < 0 ? '−' : '';
    const absDeg = Math.abs(deg);
    const num = Math.round(absDeg);
    const den = 180;
    const g = gcd(num, den);
    const rn = num / g;
    const rd = den / g;
    if (rd === 1) {
      return sign + (rn === 1 ? 'π' : rn + 'π');
    }
    return sign + (rn === 1 ? 'π' : rn + 'π') + '/' + rd;
  }

  /** Draw a right-angle square at vertex V given two unit/non-unit direction vectors toward A and B (SVG coords) */
  function drawRightAngleSquare(vx, vy, ax, ay, bx, by, size) {
    const s = size || 12;
    const da = Math.hypot(ax - vx, ay - vy) || 1;
    const db = Math.hypot(bx - vx, by - vy) || 1;
    const uax = ((ax - vx) / da) * s;
    const uay = ((ay - vy) / da) * s;
    const ubx = ((bx - vx) / db) * s;
    const uby = ((by - vy) / db) * s;
    const p1x = vx + uax;
    const p1y = vy + uay;
    const p2x = vx + uax + ubx;
    const p2y = vy + uay + uby;
    const p3x = vx + ubx;
    const p3y = vy + uby;
    return (
      `<path d="M ${r2(p1x)} ${r2(p1y)} L ${r2(p2x)} ${r2(p2y)} L ${r2(p3x)} ${r2(p3y)}" ` +
      `fill="none" stroke="${PALETTE.indigo}" stroke-width="1.6"/>`
    );
  }

  /** Draw interior angle arc (smallest angle <= 180 deg) at V between rays V->A and V->B (SVG coords) */
  function drawInteriorAngleArc(vx, vy, ax, ay, bx, by, radius, label, colorName) {
    const R = radius || 24;
    const angA = Math.atan2(ay - vy, ax - vx);
    const angB = Math.atan2(by - vy, bx - vx);
    let diff = angB - angA;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;

    const sx = vx + R * Math.cos(angA);
    const sy = vy + R * Math.sin(angA);
    const ex = vx + R * Math.cos(angA + diff);
    const ey = vy + R * Math.sin(angA + diff);
    const sweep = diff >= 0 ? 1 : 0;
    const c = col(colorName || 'indigo');
    const cSoft = colSoft(colorName || 'indigo');

    const midAng = angA + diff / 2;
    const labelR = R + 15;
    const lx = vx + labelR * Math.cos(midAng);
    const ly = vy + labelR * Math.sin(midAng);

    let svg =
      `<path d="M ${r2(vx)} ${r2(vy)} L ${r2(sx)} ${r2(sy)} A ${r2(R)} ${r2(R)} 0 0 ${sweep} ${r2(ex)} ${r2(ey)} Z" fill="${cSoft}" stroke="none"/>` +
      `<path d="M ${r2(sx)} ${r2(sy)} A ${r2(R)} ${r2(R)} 0 0 ${sweep} ${r2(ex)} ${r2(ey)}" fill="none" stroke="${c}" stroke-width="1.7"/>`;
    if (label) {
      svg += `<text x="${r2(lx)}" y="${r2(ly + 4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${c}">${esc(label)}</text>`;
    }
    return svg;
  }

  /** Helper for outward label along a segment away from centroid */
  function outwardLabelPos(x1, y1, x2, y2, cx, cy, dist) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    let nx = -dy / len;
    let ny = dx / len;
    // Ensure normal points AWAY from centroid (cx, cy)
    if (nx * (mx - cx) + ny * (my - cy) < 0) {
      nx = -nx;
      ny = -ny;
    }
    return { x: mx + nx * dist, y: my + ny * dist };
  }

  /** Helper for vertex label pushed away from centroid */
  function vertexLabelPos(vx, vy, cx, cy, dist) {
    const dx = vx - cx;
    const dy = vy - cy;
    const len = Math.hypot(dx, dy) || 1;
    return { x: vx + (dx / len) * dist, y: vy + (dy / len) * dist };
  }

  function svgShell(width, height, content, caption) {
    return (
      `<figure class="trig-figure">` +
      `<svg class="trig-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(caption || 'Diagram trigonometri')}" xmlns="http://www.w3.org/2000/svg">` +
      `<style>.trig-svg text{paint-order:stroke fill;stroke:#ffffff;stroke-width:3px;stroke-linejoin:round;}</style>` +
      `<defs>` +
      `<marker id="arrow-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${PALETTE.axis}"/></marker>` +
      `<marker id="arrow-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${PALETTE.indigo}"/></marker>` +
      `<marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${PALETTE.teal}"/></marker>` +
      `<marker id="arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${PALETTE.rose}"/></marker>` +
      `</defs>` +
      content +
      `</svg>` +
      (caption ? `<figcaption class="trig-figcaption">${esc(caption)}</figcaption>` : '') +
      `</figure>`
    );
  }

  /* ========================================================================
     1. RIGHT TRIANGLE
     ======================================================================== */
  function renderRightTriangle(spec) {
    const W = 380;
    const H = 250;
    const padX = 68;
    const padY = 42;
    const maxW = W - 2 * padX;
    const maxH = H - 2 * padY;

    const rawB = Math.max(0.4, Number(spec.baseLength) || 4);
    const rawH = Math.max(0.4, Number(spec.heightLength) || 3);
    // Clamp extreme aspect ratios visually while keeping faithful sense of proportion
    const ratio = Math.max(0.35, Math.min(2.8, rawB / rawH));
    let bw, bh;
    if (ratio >= maxW / maxH) {
      bw = maxW;
      bh = bw / ratio;
    } else {
      bh = maxH;
      bw = bh * ratio;
    }
    const ox = (W - bw) / 2;
    const oy = (H - bh) / 2;

    let R, B, T; // Right-angle vertex, Base-end vertex, Top/vertical-end vertex
    switch (spec.rightAt || 'bottom-left') {
      case 'bottom-right':
        R = { x: ox + bw, y: oy + bh };
        B = { x: ox, y: oy + bh };
        T = { x: ox + bw, y: oy };
        break;
      case 'top-left':
        R = { x: ox, y: oy };
        B = { x: ox + bw, y: oy };
        T = { x: ox, y: oy + bh };
        break;
      case 'top-right':
        R = { x: ox + bw, y: oy };
        B = { x: ox, y: oy };
        T = { x: ox + bw, y: oy + bh };
        break;
      default: // bottom-left
        R = { x: ox, y: oy + bh };
        B = { x: ox + bw, y: oy + bh };
        T = { x: ox, y: oy };
    }

    const cx = (R.x + B.x + T.x) / 3;
    const cy = (R.y + B.y + T.y) / 3;
    const verts = spec.vertices || ['B', 'C', 'A'];
    const labels = spec.labels || {};
    const angles = spec.angles || {};

    let s = '';
    // Filled triangle
    s += `<polygon points="${r2(R.x)},${r2(R.y)} ${r2(B.x)},${r2(B.y)} ${r2(T.x)},${r2(T.y)}" fill="${PALETTE.indigoSoft}" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;

    // Right angle square
    s += drawRightAngleSquare(R.x, R.y, B.x, B.y, T.x, T.y, 13);

    // Acute angle arcs
    if (angles.atBaseEnd) {
      s += drawInteriorAngleArc(B.x, B.y, R.x, R.y, T.x, T.y, 28, angles.atBaseEnd, 'teal');
    }
    if (angles.atTop) {
      s += drawInteriorAngleArc(T.x, T.y, R.x, R.y, B.x, B.y, 28, angles.atTop, 'rose');
    }

    // Optional altitude from R perpendicular to hypotenuse BT
    if (spec.altitude) {
      const dx = T.x - B.x;
      const dy = T.y - B.y;
      const t = ((R.x - B.x) * dx + (R.y - B.y) * dy) / (dx * dx + dy * dy);
      const foot = { x: B.x + t * dx, y: B.y + t * dy };
      s += `<line x1="${r2(R.x)}" y1="${r2(R.y)}" x2="${r2(foot.x)}" y2="${r2(foot.y)}" stroke="${PALETTE.rose}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
      s += drawRightAngleSquare(foot.x, foot.y, R.x, R.y, B.x, B.y, 9);
      s += `<circle cx="${r2(foot.x)}" cy="${r2(foot.y)}" r="3" fill="${PALETTE.rose}"/>`;
      if (spec.altitude.footLabel) {
        const fp = outwardLabelPos(B.x, B.y, T.x, T.y, R.x, R.y, 16);
        const fdx = foot.x - R.x;
        const fdy = foot.y - R.y;
        const fl = Math.hypot(fdx, fdy) || 1;
        s += `<text x="${r2(foot.x + (fdx / fl) * 16)}" y="${r2(foot.y + (fdy / fl) * 16 + 4)}" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.rose}">${esc(spec.altitude.footLabel)}</text>`;
        void fp;
      }
      if (spec.altitude.lengthLabel) {
        const mx = (R.x + foot.x) / 2;
        const my = (R.y + foot.y) / 2;
        s += `<text x="${r2(mx + 12)}" y="${r2(my + 4)}" text-anchor="start" font-size="12" font-weight="600" fill="${PALETTE.rose}">${esc(spec.altitude.lengthLabel)}</text>`;
      }
    }

    // Side labels
    if (labels.base) {
      const p = outwardLabelPos(R.x, R.y, B.x, B.y, cx, cy, 19);
      s += `<text x="${r2(p.x)}" y="${r2(p.y + 4)}" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">${esc(labels.base)}</text>`;
    }
    if (labels.height) {
      const p = outwardLabelPos(R.x, R.y, T.x, T.y, cx, cy, 24);
      s += `<text x="${r2(p.x)}" y="${r2(p.y + 4)}" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">${esc(labels.height)}</text>`;
    }
    if (labels.hypotenuse) {
      const p = outwardLabelPos(B.x, B.y, T.x, T.y, cx, cy, 20);
      s += `<text x="${r2(p.x)}" y="${r2(p.y + 4)}" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">${esc(labels.hypotenuse)}</text>`;
    }

    // Vertex dots & labels
    [
      { pt: R, lbl: verts[0] },
      { pt: B, lbl: verts[1] },
      { pt: T, lbl: verts[2] }
    ].forEach(function (v) {
      const vp = vertexLabelPos(v.pt.x, v.pt.y, cx, cy, 18);
      s += `<circle cx="${r2(v.pt.x)}" cy="${r2(v.pt.y)}" r="3.2" fill="${PALETTE.ink}"/>`;
      s += `<text x="${r2(vp.x)}" y="${r2(vp.y + 4)}" text-anchor="middle" font-size="14" font-weight="700" fill="${PALETTE.ink}">${esc(v.lbl)}</text>`;
    });

    return svgShell(W, H, s, spec.caption);
  }

  /* ========================================================================
     2. GENERAL TRIANGLE (Law of Cosines exact geometry)
     ======================================================================== */
  function renderGeneralTriangle(spec) {
    const W = 400;
    const H = 265;
    const sides = spec.sidesRatio || [6, 5, 5];
    const c = Math.max(0.1, Number(sides[0])); // AB
    const a = Math.max(0.1, Number(sides[1])); // BC
    const b = Math.max(0.1, Number(sides[2])); // AC

    // Math coords (Y up): A=(0,0), B=(c,0), C=(xC, yC)
    const cosA = Math.max(-0.98, Math.min(0.98, (b * b + c * c - a * a) / (2 * b * c)));
    const xC = b * cosA;
    const yC = b * Math.sqrt(Math.max(0.02, 1 - cosA * cosA));

    let minX = Math.min(0, c, xC);
    let maxX = Math.max(0, c, xC);
    let minY = 0;
    let maxY = yC;

    // Circumcircle center & radius if needed
    let circ = null;
    if (spec.circumcircle) {
      const D = 2 * (c * yC);
      if (Math.abs(D) > 1e-6) {
        const ux = c / 2;
        const uy = (xC * xC + yC * yC - c * xC) / (2 * yC);
        const rad = Math.hypot(ux, uy);
        circ = { ux: ux, uy: uy, rad: rad };
        minX = Math.min(minX, ux - rad);
        maxX = Math.max(maxX, ux + rad);
        minY = Math.min(minY, uy - rad);
        maxY = Math.max(maxY, uy + rad);
      }
    }

    const pad = 52;
    const spanX = Math.max(1e-3, maxX - minX);
    const spanY = Math.max(1e-3, maxY - minY);
    const scale = Math.min((W - 2 * pad) / spanX, (H - 2 * pad) / spanY);
    const offX = (W - spanX * scale) / 2 - minX * scale;
    const offY = (H + spanY * scale) / 2 + minY * scale;

    function toSvg(x, y) {
      return { x: offX + x * scale, y: offY - y * scale };
    }

    const A = toSvg(0, 0);
    const B = toSvg(c, 0);
    const C = toSvg(xC, yC);
    const cx = (A.x + B.x + C.x) / 3;
    const cy = (A.y + B.y + C.y) / 3;

    const verts = spec.vertices || ['A', 'B', 'C'];
    const sLabels = spec.sideLabels || {};
    const aLabels = spec.angleLabels || {};

    let s = '';

    // Circumcircle
    if (circ) {
      const O = toSvg(circ.ux, circ.uy);
      const Rsvg = circ.rad * scale;
      s += `<circle cx="${r2(O.x)}" cy="${r2(O.y)}" r="${r2(Rsvg)}" fill="none" stroke="${PALETTE.teal}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
      s += `<circle cx="${r2(O.x)}" cy="${r2(O.y)}" r="2.8" fill="${PALETTE.teal}"/>`;
      if (spec.circumradiusLabel) {
        s += `<line x1="${r2(O.x)}" y1="${r2(O.y)}" x2="${r2(C.x)}" y2="${r2(C.y)}" stroke="${PALETTE.teal}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
        s += `<text x="${r2((O.x + C.x) / 2 + 12)}" y="${r2((O.y + C.y) / 2)}" font-size="12" font-weight="600" fill="${PALETTE.teal}">${esc(spec.circumradiusLabel)}</text>`;
      }
    }

    // Triangle polygon
    const fillCol = spec.fill === false ? 'none' : PALETTE.indigoSoft;
    s += `<polygon points="${r2(A.x)},${r2(A.y)} ${r2(B.x)},${r2(B.y)} ${r2(C.x)},${r2(C.y)}" fill="${fillCol}" stroke="${PALETTE.ink}" stroke-width="2.2" stroke-linejoin="round"/>`;

    // Optional altitude from C to line AB
    if (spec.altitudeFromC) {
      const D = toSvg(xC, 0);
      // If foot lies outside segment AB, draw dashed extension of base
      if (xC < 0) {
        s += `<line x1="${r2(D.x)}" y1="${r2(D.y)}" x2="${r2(A.x)}" y2="${r2(A.y)}" stroke="${PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
      } else if (xC > c) {
        s += `<line x1="${r2(B.x)}" y1="${r2(B.y)}" x2="${r2(D.x)}" y2="${r2(D.y)}" stroke="${PALETTE.muted}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
      }
      s += `<line x1="${r2(C.x)}" y1="${r2(C.y)}" x2="${r2(D.x)}" y2="${r2(D.y)}" stroke="${PALETTE.rose}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
      if (spec.altitudeFromC.showRightAngle !== false) {
        const refPt = xC > c / 2 ? A : B;
        s += drawRightAngleSquare(D.x, D.y, C.x, C.y, refPt.x, refPt.y, 10);
      }
      s += `<circle cx="${r2(D.x)}" cy="${r2(D.y)}" r="2.8" fill="${PALETTE.rose}"/>`;
      if (spec.altitudeFromC.footLabel) {
        s += `<text x="${r2(D.x)}" y="${r2(D.y + 18)}" text-anchor="middle" font-size="13" font-weight="700" fill="${PALETTE.rose}">${esc(spec.altitudeFromC.footLabel)}</text>`;
      }
      if (spec.altitudeFromC.lengthLabel) {
        s += `<text x="${r2(D.x + 10)}" y="${r2((C.y + D.y) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="600" fill="${PALETTE.rose}">${esc(spec.altitudeFromC.lengthLabel)}</text>`;
      }
    }

    // Angles or Right Angle
    if (spec.rightAngleAt === 'A') s += drawRightAngleSquare(A.x, A.y, B.x, B.y, C.x, C.y, 12);
    else if (aLabels.A) s += drawInteriorAngleArc(A.x, A.y, B.x, B.y, C.x, C.y, 26, aLabels.A, 'indigo');

    if (spec.rightAngleAt === 'B') s += drawRightAngleSquare(B.x, B.y, A.x, A.y, C.x, C.y, 12);
    else if (aLabels.B) s += drawInteriorAngleArc(B.x, B.y, A.x, A.y, C.x, C.y, 26, aLabels.B, 'teal');

    if (spec.rightAngleAt === 'C') s += drawRightAngleSquare(C.x, C.y, A.x, A.y, B.x, B.y, 12);
    else if (aLabels.C) s += drawInteriorAngleArc(C.x, C.y, A.x, A.y, B.x, B.y, 24, aLabels.C, 'rose');

    // Side labels
    if (sLabels.AB) {
      const p = outwardLabelPos(A.x, A.y, B.x, B.y, cx, cy, 20);
      s += `<text x="${r2(p.x)}" y="${r2(p.y + 4)}" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">${esc(sLabels.AB)}</text>`;
    }
    if (sLabels.BC) {
      const p = outwardLabelPos(B.x, B.y, C.x, C.y, cx, cy, 20);
      s += `<text x="${r2(p.x)}" y="${r2(p.y + 4)}" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">${esc(sLabels.BC)}</text>`;
    }
    if (sLabels.AC) {
      const p = outwardLabelPos(A.x, A.y, C.x, C.y, cx, cy, 20);
      s += `<text x="${r2(p.x)}" y="${r2(p.y + 4)}" text-anchor="middle" font-size="13" font-weight="600" fill="${PALETTE.ink}">${esc(sLabels.AC)}</text>`;
    }

    // Vertex dots & labels
    [
      { pt: A, lbl: verts[0] },
      { pt: B, lbl: verts[1] },
      { pt: C, lbl: verts[2] }
    ].forEach(function (v) {
      const vp = vertexLabelPos(v.pt.x, v.pt.y, cx, cy, 18);
      s += `<circle cx="${r2(v.pt.x)}" cy="${r2(v.pt.y)}" r="3.2" fill="${PALETTE.ink}"/>`;
      s += `<text x="${r2(vp.x)}" y="${r2(vp.y + 4)}" text-anchor="middle" font-size="14" font-weight="700" fill="${PALETTE.ink}">${esc(v.lbl)}</text>`;
    });

    return svgShell(W, H, s, spec.caption);
  }

  /* ========================================================================
     3. UNIT CIRCLE / QUADRANT ANGLE DIAGRAM
     ======================================================================== */
  function renderUnitCircle(spec) {
    const W = 360;
    const H = 290;
    const cx = W / 2;
    const cy = H / 2;
    const R = 95;

    let s = '';

    // Subtle quadrant labels
    if (spec.showQuadrants !== false) {
      s += `<text x="${cx + R + 22}" y="${cy - R + 6}" font-size="11" font-weight="600" fill="#94a3b8">I</text>`;
      s += `<text x="${cx - R - 26}" y="${cy - R + 6}" font-size="11" font-weight="600" fill="#94a3b8">II</text>`;
      s += `<text x="${cx - R - 28}" y="${cy + R + 4}" font-size="11" font-weight="600" fill="#94a3b8">III</text>`;
      s += `<text x="${cx + R + 20}" y="${cy + R + 4}" font-size="11" font-weight="600" fill="#94a3b8">IV</text>`;
    }

    // Axes
    s += `<line x1="${cx - R - 42}" y1="${cy}" x2="${cx + R + 42}" y2="${cy}" stroke="${PALETTE.axis}" stroke-width="1.5" marker-end="url(#arrow-slate)"/>`;
    s += `<line x1="${cx}" y1="${cy + R + 34}" x2="${cx}" y2="${cy - R - 34}" stroke="${PALETTE.axis}" stroke-width="1.5" marker-end="url(#arrow-slate)"/>`;
    s += `<text x="${cx + R + 48}" y="${cy + 4}" font-size="13" font-weight="700" font-style="italic" fill="${PALETTE.axis}">X</text>`;
    s += `<text x="${cx + 8}" y="${cy - R - 26}" font-size="13" font-weight="700" font-style="italic" fill="${PALETTE.axis}">Y</text>`;
    s += `<text x="${cx - 12}" y="${cy + 14}" font-size="11" font-weight="600" fill="${PALETTE.muted}">O</text>`;

    // Circle
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(248, 250, 252, 0.7)" stroke="#94a3b8" stroke-width="1.6"/>`;

    // Radius tick marks if unit circle
    const rLabel = spec.radiusLabel || '1';
    if (rLabel === '1') {
      s += `<text x="${cx + R + 6}" y="${cy + 15}" font-size="11" fill="${PALETTE.muted}">1</text>`;
      s += `<text x="${cx - R - 16}" y="${cy + 15}" font-size="11" fill="${PALETTE.muted}">−1</text>`;
      s += `<text x="${cx - 14}" y="${cy - R - 5}" font-size="11" fill="${PALETTE.muted}">1</text>`;
      s += `<text x="${cx - 20}" y="${cy + R + 14}" font-size="11" fill="${PALETTE.muted}">−1</text>`;
    }

    const angles = spec.angles || [];
    angles.forEach(function (ang, idx) {
      const deg = Number(ang.deg) || 0;
      const rad = deg2rad(deg);
      const px = cx + R * Math.cos(rad);
      const py = cy - R * Math.sin(rad);
      const cName = ang.color || (idx === 0 ? 'indigo' : idx === 1 ? 'teal' : 'rose');
      const c = col(cName);
      const cSoft = colSoft(cName);

      // Reference triangle shading
      if (ang.showRightTriangle) {
        s += `<polygon points="${cx},${cy} ${r2(px)},${cy} ${r2(px)},${r2(py)}" fill="${cSoft}" stroke="none"/>`;
        s += drawRightAngleSquare(px, cy, cx, cy, px, py, 9);
      }

      // Projections
      if (ang.showProjections || ang.showRightTriangle) {
        s += `<line x1="${r2(px)}" y1="${r2(py)}" x2="${r2(px)}" y2="${cy}" stroke="${c}" stroke-width="1.3" stroke-dasharray="4 3"/>`;
        s += `<line x1="${r2(px)}" y1="${r2(py)}" x2="${cx}" y2="${r2(py)}" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 4" opacity="0.65"/>`;
        if (ang.xProjLabel) {
          const yOff = py < cy ? 15 : -7;
          s += `<text x="${r2((cx + px) / 2)}" y="${r2(cy + yOff)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${c}">${esc(ang.xProjLabel)}</text>`;
        }
        if (ang.yProjLabel) {
          const xOff = px >= cx ? 12 : -12;
          const anchor = px >= cx ? 'start' : 'end';
          s += `<text x="${r2(px + xOff)}" y="${r2((cy + py) / 2 + 4)}" text-anchor="${anchor}" font-size="11.5" font-weight="600" fill="${c}">${esc(ang.yProjLabel)}</text>`;
        }
      }

      // Terminal ray
      s += `<line x1="${cx}" y1="${cy}" x2="${r2(px)}" y2="${r2(py)}" stroke="${c}" stroke-width="2.3"/>`;

      // Radius label along first ray if non-unit
      if (idx === 0 && spec.radiusLabel && spec.radiusLabel !== '1') {
        const mx = (cx + px) / 2;
        const my = (cy + py) / 2;
        const nx = Math.sin(rad) * 14;
        const ny = Math.cos(rad) * 14;
        s += `<text x="${r2(mx - nx)}" y="${r2(my - ny + 4)}" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.ink}">${esc(spec.radiusLabel)}</text>`;
      }

      // Angle arc from positive X axis
      const arcR = 26 + idx * 14;
      const clampedDeg = Math.abs(deg) > 350 ? (deg >= 0 ? 350 : -350) : deg;
      const clampedRad = deg2rad(clampedDeg);
      const axStart = cx + arcR;
      const ayStart = cy;
      const axEnd = cx + arcR * Math.cos(clampedRad);
      const ayEnd = cy - arcR * Math.sin(clampedRad);
      const largeArc = Math.abs(clampedDeg) > 180 ? 1 : 0;
      const sweep = clampedDeg >= 0 ? 0 : 1; // CCW in SVG is sweep=0

      if (Math.abs(clampedDeg) > 2) {
        s += `<path d="M ${r2(axStart)} ${r2(ayStart)} A ${arcR} ${arcR} 0 ${largeArc} ${sweep} ${r2(axEnd)} ${r2(ayEnd)}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
      }
      if (ang.label) {
        const midRad = deg2rad(clampedDeg / 2);
        const lR = arcR + 14;
        const lx = cx + lR * Math.cos(midRad);
        const ly = cy - lR * Math.sin(midRad);
        s += `<text x="${r2(lx)}" y="${r2(ly + 4)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${c}">${esc(ang.label)}</text>`;
      }

      // Terminal point & label
      s += `<circle cx="${r2(px)}" cy="${r2(py)}" r="4" fill="${c}" stroke="#ffffff" stroke-width="1.5"/>`;
      if (ang.pointLabel) {
        const lx = cx + (R + 24) * Math.cos(rad);
        const ly = cy - (R + 22) * Math.sin(rad);
        const anchor = Math.cos(rad) > 0.25 ? 'start' : Math.cos(rad) < -0.25 ? 'end' : 'middle';
        const dx = anchor === 'start' ? -6 : anchor === 'end' ? 6 : 0;
        s += `<text x="${r2(lx + dx)}" y="${r2(ly + 4)}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${PALETTE.ink}">${esc(ang.pointLabel)}</text>`;
      }
    });

    return svgShell(W, H, s, spec.caption);
  }

  /* ========================================================================
     4. TRIGONOMETRIC FUNCTION GRAPH
     ======================================================================== */
  function renderTrigGraph(spec) {
    const W = 460;
    const H = 265;
    const padL = 46;
    const padR = 30;
    const padT = 26;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xMin = Number(spec.xMin);
    const xMax = Number(spec.xMax);
    const xStep = Math.max(1, Number(spec.xStep) || 90);
    const yMin = Number(spec.yMin);
    const yMax = Number(spec.yMax);
    const yStep = Math.max(0.1, Number(spec.yStep) || 1);

    function sx(xDeg) {
      return padL + ((xDeg - xMin) / (xMax - xMin)) * plotW;
    }
    function sy(yVal) {
      return padT + ((yMax - yVal) / (yMax - yMin)) * plotH;
    }

    const clipId = 'clip-' + Math.random().toString(36).slice(2, 9);
    let s = `<defs><clipPath id="${clipId}"><rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}"/></clipPath></defs>`;

    // Plot background
    s += `<rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#fcfdff" stroke="${PALETTE.grid}" stroke-width="1"/>`;

    // Vertical gridlines & X ticks
    const firstX = Math.ceil(xMin / xStep) * xStep;
    const zeroYInPlot = Math.max(padT, Math.min(padT + plotH, sy(0)));
    for (let x = firstX; x <= xMax + 1e-6; x += xStep) {
      const px = sx(x);
      s += `<line x1="${r2(px)}" y1="${padT}" x2="${r2(px)}" y2="${padT + plotH}" stroke="${PALETTE.grid}" stroke-width="1"/>`;
      const lbl = spec.xUnit === 'rad' ? formatRadFromDeg(x) : Math.round(x) + '°';
      if (Math.abs(x) > 1e-6 || xMin > 0 || xMax < 0) {
        s += `<line x1="${r2(px)}" y1="${r2(zeroYInPlot - 3)}" x2="${r2(px)}" y2="${r2(zeroYInPlot + 3)}" stroke="${PALETTE.axis}" stroke-width="1.2"/>`;
        s += `<text x="${r2(px)}" y="${r2(padT + plotH + 17)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${PALETTE.muted}">${esc(lbl)}</text>`;
      }
    }

    // Horizontal gridlines & Y ticks
    const firstY = Math.ceil(yMin / yStep) * yStep;
    const zeroXInPlot = Math.max(padL, Math.min(padL + plotW, sx(0)));
    for (let y = firstY; y <= yMax + 1e-6; y += yStep) {
      const py = sy(y);
      s += `<line x1="${padL}" y1="${r2(py)}" x2="${padL + plotW}" y2="${r2(py)}" stroke="${PALETTE.grid}" stroke-width="1"/>`;
      const yTxt = Number.isInteger(Math.round(y * 100) / 100) ? String(Math.round(y)) : String(Math.round(y * 10) / 10).replace('.', ',');
      s += `<text x="${padL - 8}" y="${r2(py + 3.5)}" text-anchor="end" font-size="10.5" font-weight="600" fill="${PALETTE.muted}">${esc(yTxt.replace('-', '−'))}</text>`;
    }

    // Axes
    if (yMin <= 0 && yMax >= 0) {
      s += `<line x1="${padL}" y1="${r2(sy(0))}" x2="${padL + plotW + 10}" y2="${r2(sy(0))}" stroke="${PALETTE.axis}" stroke-width="1.6" marker-end="url(#arrow-slate)"/>`;
    }
    if (xMin <= 0 && xMax >= 0) {
      s += `<line x1="${r2(sx(0))}" y1="${padT + plotH}" x2="${r2(sx(0))}" y2="${padT - 10}" stroke="${PALETTE.axis}" stroke-width="1.6" marker-end="url(#arrow-slate)"/>`;
    }
    s += `<text x="${padL + plotW + 16}" y="${r2(zeroYInPlot + 4)}" font-size="12" font-weight="700" font-style="italic" fill="${PALETTE.axis}">${esc(spec.xAxisLabel || 'x')}</text>`;
    s += `<text x="${r2(zeroXInPlot + 7)}" y="${padT - 8}" font-size="12" font-weight="700" font-style="italic" fill="${PALETTE.axis}">${esc(spec.yAxisLabel || 'y')}</text>`;

    // Optional midline
    if (spec.midline != null && !isNaN(Number(spec.midline))) {
      const my = sy(Number(spec.midline));
      s += `<line x1="${padL}" y1="${r2(my)}" x2="${padL + plotW}" y2="${r2(my)}" stroke="${PALETTE.amber}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
    }

    // Curves (clipped to plot box)
    let curveGroup = '';
    const curves = spec.curves || [];
    const defaultColors = ['indigo', 'rose', 'teal', 'amber'];

    curves.forEach(function (cv, idx) {
      const cName = cv.color || defaultColors[idx % defaultColors.length];
      const stroke = col(cName);
      const dash = cv.dashed ? ' stroke-dasharray="6 4"' : '';
      const a = Number(cv.a);
      const b = Number(cv.b);
      const c = Number(cv.c) || 0;
      const d = Number(cv.d) || 0;

      if (cv.fn === 'line') {
        const y1 = a * xMin + d;
        const y2 = a * xMax + d;
        curveGroup += `<line x1="${r2(sx(xMin))}" y1="${r2(sy(y1))}" x2="${r2(sx(xMax))}" y2="${r2(sy(y2))}" stroke="${stroke}" stroke-width="2"${dash}/>`;
        return;
      }

      const samples = 260;
      const dx = (xMax - xMin) / samples;
      let pathD = '';
      let prevY = null;
      const ySpan = yMax - yMin;

      for (let i = 0; i <= samples; i++) {
        const x = xMin + i * dx;
        const argRad = deg2rad(b * (x - c));
        let yVal;
        if (cv.fn === 'sin') yVal = a * Math.sin(argRad) + d;
        else if (cv.fn === 'cos') yVal = a * Math.cos(argRad) + d;
        else if (cv.fn === 'tan') {
          const cosV = Math.cos(argRad);
          if (Math.abs(cosV) < 0.035) {
            prevY = null;
            continue;
          }
          yVal = a * Math.tan(argRad) + d;
        } else {
          continue;
        }

        if (!isFinite(yVal) || Math.abs(yVal) > ySpan * 6 + Math.abs(d)) {
          prevY = null;
          continue;
        }

        // Break path on huge jump (tan asymptote)
        if (prevY !== null && Math.abs(yVal - prevY) > ySpan * 1.4) {
          prevY = null;
        }

        const px = r2(sx(x));
        const py = r2(sy(yVal));
        pathD += (prevY === null ? 'M ' : 'L ') + px + ' ' + py + ' ';
        prevY = yVal;
      }

      // Draw dashed asymptotes for tan curves
      if (cv.fn === 'tan' && Math.abs(b) > 1e-6) {
        const period = 180 / Math.abs(b);
        const startK = Math.floor((b * (xMin - c) - 90) / 180);
        const endK = Math.ceil((b * (xMax - c) - 90) / 180);
        for (let k = startK; k <= endK; k++) {
          const xAsym = c + (90 + 180 * k) / b;
          if (xAsym > xMin + 1 && xAsym < xMax - 1) {
            const ax = r2(sx(xAsym));
            curveGroup += `<line x1="${ax}" y1="${padT}" x2="${ax}" y2="${padT + plotH}" stroke="${PALETTE.rose}" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>`;
          }
        }
        void period;
      }

      curveGroup += `<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
    });

    s += `<g clip-path="url(#${clipId})">${curveGroup}</g>`;

    // Highlights
    if (spec.highlights && spec.highlights.length) {
      spec.highlights.forEach(function (h) {
        const hx = sx(Number(h.xDeg));
        const hy = sy(Number(h.y));
        s += `<circle cx="${r2(hx)}" cy="${r2(hy)}" r="4.2" fill="${PALETTE.rose}" stroke="#ffffff" stroke-width="1.6"/>`;
        if (h.label) {
          let ox = 0, oy = -10, anchor = 'middle';
          switch (h.labelPos) {
            case 'bottom': oy = 17; break;
            case 'left': ox = -10; oy = 4; anchor = 'end'; break;
            case 'right': ox = 10; oy = 4; anchor = 'start'; break;
            case 'top-right': ox = 8; oy = -8; anchor = 'start'; break;
            case 'top-left': ox = -8; oy = -8; anchor = 'end'; break;
            case 'bottom-right': ox = 8; oy = 15; anchor = 'start'; break;
            case 'bottom-left': ox = -8; oy = 15; anchor = 'end'; break;
            default: oy = -10;
          }
          s += `<rect x="${r2(hx + ox - (anchor === 'middle' ? 28 : anchor === 'end' ? 56 : 2))}" y="${r2(hy + oy - 11)}" width="58" height="15" rx="3" fill="rgba(255,255,255,0.82)"/>`;
          s += `<text x="${r2(hx + ox)}" y="${r2(hy + oy)}" text-anchor="${anchor}" font-size="10.5" font-weight="700" fill="${PALETTE.ink}">${esc(h.label)}</text>`;
        }
      });
    }

    // Legend for labeled curves (right-aligned so it never collides with y-axis label)
    const labeled = curves.filter(function (cv) { return cv.label; });
    if (labeled.length) {
      const widths = labeled.map(function (cv) { return Math.max(70, cv.label.length * 6.5 + 26); });
      const totalLegendW = widths.reduce(function (a, b) { return a + b; }, 0) + (labeled.length - 1) * 8;
      let lx = Math.max(padL + 34, W - padR - totalLegendW);
      labeled.forEach(function (cv, idx) {
        const cName = cv.color || defaultColors[idx % defaultColors.length];
        const stroke = col(cName);
        const wEst = widths[idx];
        s += `<rect x="${r2(lx)}" y="4" width="${r2(wEst)}" height="18" rx="4" fill="#ffffff" stroke="${PALETTE.grid}"/>`;
        s += `<line x1="${r2(lx + 6)}" y1="13" x2="${r2(lx + 18)}" y2="13" stroke="${stroke}" stroke-width="2.4"${cv.dashed ? ' stroke-dasharray="3 2"' : ''}/>`;
        s += `<text x="${r2(lx + 23)}" y="16.5" font-size="10.5" font-weight="600" fill="${PALETTE.ink}">${esc(cv.label)}</text>`;
        lx += wEst + 8;
      });
    }

    return svgShell(W, H, s, spec.caption);
  }

  /* ========================================================================
     5. ELEVATION & DEPRESSION CONTEXTUAL SCENES
     ======================================================================== */
  function renderElevation(spec) {
    const W = 430;
    const H = 255;
    const groundY = 212;
    const scene = spec.scene || 'tower-single';
    let s = '';

    // Sky subtle gradient backdrop
    s += `<rect x="8" y="8" width="${W - 16}" height="${groundY - 8}" rx="8" fill="#f8fafc"/>`;

    const drawGround = function (isWater, startX) {
      const x0 = startX || 16;
      if (isWater) {
        s += `<path d="M ${x0} ${groundY} Q ${x0 + 30} ${groundY - 4} ${x0 + 60} ${groundY} T ${x0 + 120} ${groundY} T ${x0 + 180} ${groundY} T ${x0 + 240} ${groundY} T ${x0 + 300} ${groundY} T ${W - 16} ${groundY}" fill="none" stroke="${PALETTE.sky}" stroke-width="2.2"/>`;
        s += `<rect x="${x0}" y="${groundY}" width="${W - 16 - x0}" height="24" fill="${PALETTE.skySoft}"/>`;
      } else {
        s += `<line x1="16" y1="${groundY}" x2="${W - 16}" y2="${groundY}" stroke="${PALETTE.ink}" stroke-width="2.2"/>`;
        for (let gx = 24; gx < W - 20; gx += 18) {
          s += `<line x1="${gx}" y1="${groundY}" x2="${gx - 6}" y2="${groundY + 7}" stroke="#94a3b8" stroke-width="1"/>`;
        }
      }
    };

    const drawBuilding = function (x, topY, w, label) {
      const h = groundY - topY;
      s += `<rect x="${r2(x)}" y="${r2(topY)}" width="${w}" height="${r2(h)}" fill="#e2e8f0" stroke="${PALETTE.ink}" stroke-width="1.8"/>`;
      for (let wy = topY + 12; wy < groundY - 14; wy += 18) {
        for (let wx = x + 6; wx < x + w - 8; wx += 12) {
          s += `<rect x="${r2(wx)}" y="${r2(wy)}" width="6" height="9" rx="1" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>`;
        }
      }
      if (label) {
        s += `<text x="${r2(x + w / 2)}" y="${r2(topY - 9)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(label)}</text>`;
      }
    };

    const drawShip = function (cx, y, label) {
      s += `<path d="M ${cx - 14} ${y - 6} L ${cx + 14} ${y - 6} L ${cx + 9} ${y} L ${cx - 9} ${y} Z" fill="${PALETTE.slate}" stroke="${PALETTE.ink}" stroke-width="1.2"/>`;
      s += `<line x1="${cx}" y1="${y - 6}" x2="${cx}" y2="${y - 16}" stroke="${PALETTE.ink}" stroke-width="1.5"/>`;
      s += `<polygon points="${cx},${y - 16} ${cx + 9},${y - 10} ${cx},${y - 8}" fill="${PALETTE.rose}"/>`;
      if (label) {
        s += `<text x="${cx}" y="${y + 16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(label)}</text>`;
      }
    };

    const drawObserver = function (x, hasEyeH, label) {
      const eyeY = hasEyeH ? groundY - 24 : groundY;
      if (hasEyeH) {
        s += `<line x1="${x}" y1="${groundY}" x2="${x}" y2="${eyeY + 5}" stroke="${PALETTE.ink}" stroke-width="2"/>`;
        s += `<circle cx="${x}" cy="${eyeY}" r="4.2" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="1.4"/>`;
      } else {
        s += `<circle cx="${x}" cy="${groundY}" r="4" fill="${PALETTE.teal}"/>`;
      }
      if (label) {
        s += `<text x="${x}" y="${groundY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(label)}</text>`;
      }
      return eyeY;
    };

    if (scene === 'tower-single') {
      drawGround(false);
      const obsX = 76;
      const bldX = 308;
      const topY = 48;
      const hasEye = !!spec.observerHeight;
      const eyeY = drawObserver(obsX, hasEye, spec.observerLabel || 'Pengamat');
      drawBuilding(bldX, topY, 34, spec.subjectLabel || 'Menara');

      // Horizontal eye reference
      if (hasEye) {
        s += `<line x1="${obsX}" y1="${eyeY}" x2="${bldX}" y2="${eyeY}" stroke="${PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
        s += `<text x="${obsX - 10}" y="${r2((eyeY + groundY) / 2 + 4)}" text-anchor="end" font-size="11" font-weight="600" fill="${PALETTE.teal}">${esc(spec.observerHeight)}</text>`;
      }
      // Sightline
      s += `<line x1="${obsX}" y1="${eyeY}" x2="${bldX}" y2="${topY}" stroke="${PALETTE.indigo}" stroke-width="2.2" stroke-dasharray="6 4"/>`;
      s += drawRightAngleSquare(bldX, eyeY, obsX, eyeY, bldX, topY, 10);
      s += drawInteriorAngleArc(obsX, eyeY, bldX, eyeY, bldX, topY, 34, spec.angle1, 'indigo');

      if (spec.distanceLabel) {
        s += `<text x="${r2((obsX + bldX) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<line x1="${bldX + 44}" y1="${topY}" x2="${bldX + 44}" y2="${groundY}" stroke="${PALETTE.rose}" stroke-width="1.3" marker-start="url(#arrow-rose)" marker-end="url(#arrow-rose)"/>`;
        s += `<text x="${bldX + 52}" y="${r2((topY + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.hypotenuseLabel) {
        s += `<text x="${r2((obsX + bldX) / 2 - 14)}" y="${r2((eyeY + topY) / 2 - 10)}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.indigo}">${esc(spec.hypotenuseLabel)}</text>`;
      }
    } else if (scene === 'tower-two-same-side') {
      drawGround(false);
      const p1X = 56;
      const p2X = 176;
      const bldX = 326;
      const topY = 46;
      const hasEye = !!spec.observerHeight;
      const eyeY = drawObserver(p1X, hasEye, spec.observerLabel || 'A');
      drawObserver(p2X, hasEye, spec.observer2Label || 'B');
      drawBuilding(bldX, topY, 30, spec.subjectLabel || 'Menara');

      if (hasEye) {
        s += `<line x1="${p1X}" y1="${eyeY}" x2="${bldX}" y2="${eyeY}" stroke="${PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4 4"/>`;
      }
      s += `<line x1="${p1X}" y1="${eyeY}" x2="${bldX}" y2="${topY}" stroke="${PALETTE.indigo}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += `<line x1="${p2X}" y1="${eyeY}" x2="${bldX}" y2="${topY}" stroke="${PALETTE.teal}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += drawRightAngleSquare(bldX, eyeY, p2X, eyeY, bldX, topY, 10);
      s += drawInteriorAngleArc(p1X, eyeY, bldX, eyeY, bldX, topY, 34, spec.angle1, 'indigo');
      if (spec.angle2) s += drawInteriorAngleArc(p2X, eyeY, bldX, eyeY, bldX, topY, 28, spec.angle2, 'teal');

      if (spec.distanceLabel) {
        s += `<text x="${r2((p1X + p2X) / 2)}" y="${groundY + 22}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
      if (spec.distanceLabel2) {
        s += `<text x="${r2((p2X + bldX) / 2)}" y="${groundY + 22}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel2)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<text x="${bldX + 40}" y="${r2((topY + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
    } else if (scene === 'tower-two-opposite') {
      drawGround(false);
      const p1X = 56;
      const bldX = 200;
      const p2X = 370;
      const topY = 50;
      drawObserver(p1X, false, spec.observerLabel || 'A');
      drawObserver(p2X, false, spec.observer2Label || 'B');
      drawBuilding(bldX - 12, topY, 24, spec.subjectLabel || 'Menara');

      s += `<line x1="${p1X}" y1="${groundY}" x2="${bldX}" y2="${topY}" stroke="${PALETTE.indigo}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += `<line x1="${p2X}" y1="${groundY}" x2="${bldX}" y2="${topY}" stroke="${PALETTE.teal}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += drawInteriorAngleArc(p1X, groundY, bldX, groundY, bldX, topY, 30, spec.angle1, 'indigo');
      if (spec.angle2) s += drawInteriorAngleArc(p2X, groundY, bldX, groundY, bldX, topY, 30, spec.angle2, 'teal');

      if (spec.distanceLabel) {
        s += `<text x="${r2((p1X + bldX) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
      if (spec.distanceLabel2) {
        s += `<text x="${r2((p2X + bldX) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel2)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<text x="${bldX + 18}" y="${r2((topY + groundY) / 2)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
    } else if (scene === 'flagpole-on-building') {
      drawGround(false);
      const obsX = 72;
      const bldX = 304;
      const roofY = 104;
      const poleTopY = 42;
      const hasEye = !!spec.observerHeight;
      const eyeY = drawObserver(obsX, hasEye, spec.observerLabel || 'Pengamat');
      drawBuilding(bldX, roofY, 38, '');
      // Flagpole on roof
      s += `<line x1="${bldX}" y1="${roofY}" x2="${bldX}" y2="${poleTopY}" stroke="${PALETTE.rose}" stroke-width="3"/>`;
      s += `<polygon points="${bldX},${poleTopY} ${bldX + 24},${poleTopY + 7} ${bldX},${poleTopY + 14}" fill="${PALETTE.rose}"/>`;

      if (hasEye) {
        s += `<line x1="${obsX}" y1="${eyeY}" x2="${bldX}" y2="${eyeY}" stroke="${PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4 4"/>`;
      }
      s += `<line x1="${obsX}" y1="${eyeY}" x2="${bldX}" y2="${roofY}" stroke="${PALETTE.teal}" stroke-width="1.9" stroke-dasharray="6 4"/>`;
      s += `<line x1="${obsX}" y1="${eyeY}" x2="${bldX}" y2="${poleTopY}" stroke="${PALETTE.indigo}" stroke-width="1.9" stroke-dasharray="6 4"/>`;
      s += drawRightAngleSquare(bldX, eyeY, obsX, eyeY, bldX, roofY, 10);
      s += drawInteriorAngleArc(obsX, eyeY, bldX, eyeY, bldX, roofY, 34, spec.angle1, 'teal');
      if (spec.angle2) s += drawInteriorAngleArc(obsX, eyeY, bldX, eyeY, bldX, poleTopY, 58, spec.angle2, 'indigo');

      if (spec.distanceLabel) {
        s += `<text x="${r2((obsX + bldX) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<text x="${bldX + 46}" y="${r2((roofY + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.upperHeightLabel) {
        s += `<text x="${bldX + 30}" y="${r2((poleTopY + roofY) / 2 + 8)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.upperHeightLabel)}</text>`;
      }
    } else if (scene === 'cliff-ship-depression') {
      const cliffX = 112;
      const topY = 58;
      const shipX = 342;
      // Cliff block
      s += `<polygon points="18,${groundY} 18,${topY} ${cliffX},${topY} ${cliffX},${groundY}" fill="#cbd5e1" stroke="${PALETTE.ink}" stroke-width="1.8"/>`;
      drawGround(true, cliffX);
      drawShip(shipX, groundY, spec.observerLabel || 'Kapal');
      if (spec.subjectLabel) {
        s += `<text x="${cliffX / 2 + 8}" y="${topY - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(spec.subjectLabel)}</text>`;
      }

      // Horizontal reference line at top for depression angle
      s += `<line x1="${cliffX}" y1="${topY}" x2="${shipX + 20}" y2="${topY}" stroke="${PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      // Sightline
      s += `<line x1="${cliffX}" y1="${topY}" x2="${shipX}" y2="${groundY - 4}" stroke="${PALETTE.indigo}" stroke-width="2.2" stroke-dasharray="6 4"/>`;
      s += drawRightAngleSquare(cliffX, groundY, cliffX, topY, shipX, groundY, 10);
      s += drawInteriorAngleArc(cliffX, topY, shipX + 20, topY, shipX, groundY - 4, 38, spec.angle1, 'indigo');

      if (spec.heightLabel) {
        s += `<text x="${cliffX - 10}" y="${r2((topY + groundY) / 2 + 4)}" text-anchor="end" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.distanceLabel) {
        s += `<text x="${r2((cliffX + shipX) / 2)}" y="${groundY + 22}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
      if (spec.hypotenuseLabel) {
        s += `<text x="${r2((cliffX + shipX) / 2 + 12)}" y="${r2((topY + groundY) / 2 - 12)}" text-anchor="start" font-size="12" font-weight="600" fill="${PALETTE.indigo}">${esc(spec.hypotenuseLabel)}</text>`;
      }
    } else if (scene === 'cliff-two-ships') {
      const cliffX = 96;
      const topY = 54;
      const ship1X = 220;
      const ship2X = 368;
      s += `<polygon points="18,${groundY} 18,${topY} ${cliffX},${topY} ${cliffX},${groundY}" fill="#cbd5e1" stroke="${PALETTE.ink}" stroke-width="1.8"/>`;
      drawGround(true, cliffX);
      drawShip(ship1X, groundY, spec.observerLabel || 'Kapal A');
      drawShip(ship2X, groundY, spec.observer2Label || 'Kapal B');
      if (spec.subjectLabel) {
        s += `<text x="${cliffX / 2 + 8}" y="${topY - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(spec.subjectLabel)}</text>`;
      }

      s += `<line x1="${cliffX}" y1="${topY}" x2="${ship2X + 18}" y2="${topY}" stroke="${PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      s += `<line x1="${cliffX}" y1="${topY}" x2="${ship1X}" y2="${groundY - 4}" stroke="${PALETTE.teal}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += `<line x1="${cliffX}" y1="${topY}" x2="${ship2X}" y2="${groundY - 4}" stroke="${PALETTE.indigo}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += drawInteriorAngleArc(cliffX, topY, ship2X + 18, topY, ship2X, groundY - 4, 58, spec.angle2 || spec.angle1, 'indigo');
      s += drawInteriorAngleArc(cliffX, topY, ship2X + 18, topY, ship1X, groundY - 4, 32, spec.angle1, 'teal');

      if (spec.heightLabel) {
        s += `<text x="${cliffX - 10}" y="${r2((topY + groundY) / 2 + 4)}" text-anchor="end" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.distanceLabel) {
        s += `<text x="${r2((ship1X + ship2X) / 2)}" y="${groundY + 24}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
    } else if (scene === 'ladder-wall') {
      drawGround(false);
      const wallX = 316;
      const topY = 48;
      const footX = 114;
      // Wall
      s += `<rect x="${wallX}" y="26" width="24" height="${groundY - 26}" fill="#e2e8f0" stroke="${PALETTE.ink}" stroke-width="1.8"/>`;
      if (spec.subjectLabel) {
        s += `<text x="${wallX + 12}" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(spec.subjectLabel)}</text>`;
      }
      // Ladder (two rails + rungs)
      s += `<line x1="${footX}" y1="${groundY}" x2="${wallX}" y2="${topY}" stroke="${PALETTE.amber}" stroke-width="4.5" stroke-linecap="round"/>`;
      s += `<line x1="${footX + 7}" y1="${groundY}" x2="${wallX}" y2="${topY + 6}" stroke="#92400e" stroke-width="1.8" stroke-dasharray="4 8"/>`;
      s += drawRightAngleSquare(wallX, groundY, footX, groundY, wallX, topY, 12);
      s += drawInteriorAngleArc(footX, groundY, wallX, groundY, wallX, topY, 34, spec.angle1, 'indigo');

      if (spec.hypotenuseLabel) {
        s += `<text x="${r2((footX + wallX) / 2 - 16)}" y="${r2((groundY + topY) / 2 - 10)}" text-anchor="end" font-size="12.5" font-weight="700" fill="${PALETTE.amber}">${esc(spec.hypotenuseLabel)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<text x="${wallX + 34}" y="${r2((topY + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.distanceLabel) {
        s += `<text x="${r2((footX + wallX) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
    } else if (scene === 'kite-balloon') {
      drawGround(false);
      const obsX = 76;
      const objX = 328;
      const objY = 52;
      const hasEye = !!spec.observerHeight;
      const eyeY = drawObserver(obsX, hasEye, spec.observerLabel || 'Pengamat');

      // Kite / Balloon icon
      s += `<polygon points="${objX},${objY - 14} ${objX + 12},${objY} ${objX},${objY + 14} ${objX - 12},${objY}" fill="${PALETTE.roseSoft}" stroke="${PALETTE.rose}" stroke-width="2"/>`;
      if (spec.subjectLabel) {
        s += `<text x="${objX}" y="${objY - 20}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(spec.subjectLabel)}</text>`;
      }
      if (hasEye) {
        s += `<line x1="${obsX}" y1="${eyeY}" x2="${objX}" y2="${eyeY}" stroke="${PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4 4"/>`;
      }
      s += `<line x1="${obsX}" y1="${eyeY}" x2="${objX}" y2="${objY}" stroke="${PALETTE.indigo}" stroke-width="2.2"/>`;
      s += `<line x1="${objX}" y1="${objY + 14}" x2="${objX}" y2="${groundY}" stroke="${PALETTE.rose}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
      s += drawRightAngleSquare(objX, eyeY, obsX, eyeY, objX, objY, 10);
      s += drawInteriorAngleArc(obsX, eyeY, objX, eyeY, objX, objY, 36, spec.angle1, 'indigo');

      if (spec.hypotenuseLabel) {
        s += `<text x="${r2((obsX + objX) / 2 - 10)}" y="${r2((eyeY + objY) / 2 - 12)}" text-anchor="middle" font-size="12" font-weight="700" fill="${PALETTE.indigo}">${esc(spec.hypotenuseLabel)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<text x="${objX + 12}" y="${r2((objY + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.distanceLabel) {
        s += `<text x="${r2((obsX + objX) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
    } else if (scene === 'two-buildings') {
      drawGround(false);
      const b1X = 56, b1W = 46, b1Top = 122;
      const b2X = 310, b2W = 48, b2Top = 44;
      drawBuilding(b1X, b1Top, b1W, spec.observerLabel || 'Gedung A');
      drawBuilding(b2X, b2Top, b2W, spec.subjectLabel || 'Gedung B');

      const refX = b1X + b1W;
      // Horizontal from top of building 1
      s += `<line x1="${refX}" y1="${b1Top}" x2="${b2X}" y2="${b1Top}" stroke="${PALETTE.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      // Elevation to top of building 2
      s += `<line x1="${refX}" y1="${b1Top}" x2="${b2X}" y2="${b2Top}" stroke="${PALETTE.indigo}" stroke-width="2" stroke-dasharray="6 4"/>`;
      s += drawInteriorAngleArc(refX, b1Top, b2X, b1Top, b2X, b2Top, 34, spec.angle1, 'indigo');
      // Optional depression to base of building 2
      if (spec.angle2) {
        s += `<line x1="${refX}" y1="${b1Top}" x2="${b2X}" y2="${groundY}" stroke="${PALETTE.teal}" stroke-width="2" stroke-dasharray="6 4"/>`;
        s += drawInteriorAngleArc(refX, b1Top, b2X, b1Top, b2X, groundY, 34, spec.angle2, 'teal');
      }
      if (spec.distanceLabel) {
        s += `<text x="${r2((refX + b2X) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
      }
      if (spec.heightLabel) {
        s += `<text x="${b1X - 8}" y="${r2((b1Top + groundY) / 2 + 4)}" text-anchor="end" font-size="12" font-weight="700" fill="${PALETTE.ink}">${esc(spec.heightLabel)}</text>`;
      }
      if (spec.upperHeightLabel) {
        s += `<text x="${b2X + b2W + 8}" y="${r2((b2Top + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.upperHeightLabel)}</text>`;
      }
    } else if (scene === 'plane-ground') {
      drawGround(false);
      const obsX = 76;
      const p1X = 212;
      const p2X = 348;
      const altY = 52;
      drawObserver(obsX, false, spec.observerLabel || 'Radar / Pengamat');

      const drawPlane = function (px, py, lbl) {
        s += `<path d="M ${px - 14} ${py} L ${px + 14} ${py} L ${px + 6} ${py - 4} L ${px - 6} ${py - 4} Z" fill="${PALETTE.indigo}"/>`;
        s += `<path d="M ${px - 4} ${py - 4} L ${px - 10} ${py - 10} L ${px + 2} ${py - 4} Z" fill="${PALETTE.indigo}"/>`;
        if (lbl) s += `<text x="${px}" y="${py - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="${PALETTE.ink}">${esc(lbl)}</text>`;
      };

      if (spec.angle2) {
        drawPlane(p1X, altY, 'P₁');
        drawPlane(p2X, altY, 'P₂');
        s += `<line x1="${p1X + 16}" y1="${altY}" x2="${p2X - 16}" y2="${altY}" stroke="${PALETTE.amber}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrow-slate)"/>`;
        s += `<line x1="${obsX}" y1="${groundY}" x2="${p1X}" y2="${altY}" stroke="${PALETTE.indigo}" stroke-width="1.9" stroke-dasharray="6 4"/>`;
        s += `<line x1="${obsX}" y1="${groundY}" x2="${p2X}" y2="${altY}" stroke="${PALETTE.teal}" stroke-width="1.9" stroke-dasharray="6 4"/>`;
        s += `<line x1="${p2X}" y1="${altY}" x2="${p2X}" y2="${groundY}" stroke="${PALETTE.rose}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
        s += drawInteriorAngleArc(obsX, groundY, p2X, groundY, p1X, altY, 44, spec.angle1, 'indigo');
        s += drawInteriorAngleArc(obsX, groundY, p2X, groundY, p2X, altY, 26, spec.angle2, 'teal');
        if (spec.distanceLabel) {
          s += `<text x="${r2((p1X + p2X) / 2)}" y="${altY - 12}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${PALETTE.amber}">${esc(spec.distanceLabel)}</text>`;
        }
      } else {
        drawPlane(p2X, altY, spec.subjectLabel || 'Pesawat');
        s += `<line x1="${obsX}" y1="${groundY}" x2="${p2X}" y2="${altY}" stroke="${PALETTE.indigo}" stroke-width="2" stroke-dasharray="6 4"/>`;
        s += `<line x1="${p2X}" y1="${altY}" x2="${p2X}" y2="${groundY}" stroke="${PALETTE.rose}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
        s += drawRightAngleSquare(p2X, groundY, obsX, groundY, p2X, altY, 10);
        s += drawInteriorAngleArc(obsX, groundY, p2X, groundY, p2X, altY, 36, spec.angle1, 'indigo');
        if (spec.distanceLabel) {
          s += `<text x="${r2((obsX + p2X) / 2)}" y="${groundY + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(spec.distanceLabel)}</text>`;
        }
      }
      if (spec.heightLabel) {
        s += `<text x="${p2X + 10}" y="${r2((altY + groundY) / 2 + 4)}" text-anchor="start" font-size="12" font-weight="700" fill="${PALETTE.rose}">${esc(spec.heightLabel)}</text>`;
      }
    }

    return svgShell(W, H, s, spec.caption);
  }

  /* ========================================================================
     6. BEARING / JURUSAN TIGA ANGKA DIAGRAM
     ======================================================================== */
  function renderBearing(spec) {
    const W = 400;
    const H = 280;
    const pts = spec.points || [];
    if (!pts.length) return svgShell(W, H, '', spec.caption);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(function (p) {
      minX = Math.min(minX, Number(p.x));
      maxX = Math.max(maxX, Number(p.x));
      minY = Math.min(minY, Number(p.y));
      maxY = Math.max(maxY, Number(p.y));
    });
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const padX = 68;
    const padY = 58;
    const scale = Math.min((W - 2 * padX) / spanX, (H - 2 * padY) / spanY);
    const offX = (W - spanX * scale) / 2 - minX * scale;
    const offY = (H + spanY * scale) / 2 + minY * scale;

    const ptMap = {};
    let cx = 0, cy = 0;
    pts.forEach(function (p) {
      const sp = { x: offX + Number(p.x) * scale, y: offY - Number(p.y) * scale, raw: p };
      ptMap[p.id] = sp;
      cx += sp.x;
      cy += sp.y;
    });
    cx /= pts.length;
    cy /= pts.length;

    let s = '';
    // Compass indicator top-right
    s += `<g transform="translate(${W - 36}, 34)">`;
    s += `<circle cx="0" cy="0" r="18" fill="#f8fafc" stroke="${PALETTE.grid}" stroke-width="1.2"/>`;
    s += `<line x1="0" y1="10" x2="0" y2="-11" stroke="${PALETTE.rose}" stroke-width="1.8" marker-end="url(#arrow-rose)"/>`;
    s += `<text x="0" y="-21" text-anchor="middle" font-size="10.5" font-weight="800" fill="${PALETTE.rose}">U</text>`;
    s += `</g>`;

    // North rays at requested points
    pts.forEach(function (p) {
      if (p.showNorth) {
        const sp = ptMap[p.id];
        s += `<line x1="${r2(sp.x)}" y1="${r2(sp.y)}" x2="${r2(sp.x)}" y2="${r2(sp.y - 46)}" stroke="${PALETTE.muted}" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arrow-slate)"/>`;
        s += `<text x="${r2(sp.x)}" y="${r2(sp.y - 51)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${PALETTE.muted}">U</text>`;
      }
    });

    // Segments
    (spec.segments || []).forEach(function (seg) {
      const a = ptMap[seg.from];
      const b = ptMap[seg.to];
      if (!a || !b) return;
      const stroke = col(seg.color || 'indigo');
      const dash = seg.dashed ? ' stroke-dasharray="6 4"' : '';
      s += `<line x1="${r2(a.x)}" y1="${r2(a.y)}" x2="${r2(b.x)}" y2="${r2(b.y)}" stroke="${stroke}" stroke-width="2.2"${dash}/>`;
      if (seg.label) {
        const lp = outwardLabelPos(a.x, a.y, b.x, b.y, cx, cy, 17);
        s += `<text x="${r2(lp.x)}" y="${r2(lp.y + 4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${esc(seg.label)}</text>`;
      }
    });

    // Clockwise bearing arcs from North (0 deg = straight UP in SVG: angle -PI/2)
    (spec.bearings || []).forEach(function (br) {
      const at = ptMap[br.at];
      const to = ptMap[br.to];
      if (!at || !to) return;
      const dx = to.x - at.x;
      const dy = to.y - at.y;
      let bearRad = Math.atan2(dx, -dy); // clockwise from North
      if (bearRad < 0) bearRad += 2 * Math.PI;
      const R = 24;
      const startX = at.x;
      const startY = at.y - R;
      const endX = at.x + R * Math.sin(bearRad);
      const endY = at.y - R * Math.cos(bearRad);
      const largeArc = bearRad > Math.PI ? 1 : 0;
      s += `<path d="M ${r2(startX)} ${r2(startY)} A ${R} ${R} 0 ${largeArc} 1 ${r2(endX)} ${r2(endY)}" fill="none" stroke="${PALETTE.rose}" stroke-width="1.8"/>`;
      if (br.angleLabel) {
        const midRad = bearRad / 2;
        const lx = at.x + (R + 16) * Math.sin(midRad);
        const ly = at.y - (R + 16) * Math.cos(midRad);
        s += `<text x="${r2(lx)}" y="${r2(ly + 4)}" text-anchor="middle" font-size="11" font-weight="700" fill="${PALETTE.rose}">${esc(br.angleLabel)}</text>`;
      }
    });

    // Interior angle arcs
    (spec.angles || []).forEach(function (ang) {
      const v = ptMap[ang.vertex];
      const a = ptMap[ang.from];
      const b = ptMap[ang.to];
      if (!v || !a || !b) return;
      s += drawInteriorAngleArc(v.x, v.y, a.x, a.y, b.x, b.y, 24, ang.label, 'teal');
    });

    // Point markers & labels
    pts.forEach(function (p) {
      const sp = ptMap[p.id];
      const vp = vertexLabelPos(sp.x, sp.y, cx, cy, 18);
      s += `<circle cx="${r2(sp.x)}" cy="${r2(sp.y)}" r="4" fill="${PALETTE.ink}" stroke="#ffffff" stroke-width="1.5"/>`;
      s += `<text x="${r2(vp.x)}" y="${r2(vp.y + 4)}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${PALETTE.ink}">${esc(p.label || p.id)}</text>`;
    });

    return svgShell(W, H, s, spec.caption);
  }

  /* ========================================================================
     7. GENERAL CARTESIAN GEOMETRY CANVAS
     ======================================================================== */
  function renderGeometry(spec) {
    const W = 420;
    const H = 275;
    const pts = spec.points || [];
    if (!pts.length) return svgShell(W, H, '', spec.caption);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(function (p) {
      minX = Math.min(minX, Number(p.x));
      maxX = Math.max(maxX, Number(p.x));
      minY = Math.min(minY, Number(p.y));
      maxY = Math.max(maxY, Number(p.y));
    });
    // Include circles in bounding box
    const rawMap = {};
    pts.forEach(function (p) { rawMap[p.id] = { x: Number(p.x), y: Number(p.y) }; });
    (spec.circles || []).forEach(function (c) {
      const ctr = rawMap[c.center];
      if (ctr) {
        const rad = Number(c.radius) || 0;
        minX = Math.min(minX, ctr.x - rad);
        maxX = Math.max(maxX, ctr.x + rad);
        minY = Math.min(minY, ctr.y - rad);
        maxY = Math.max(maxY, ctr.y + rad);
      }
    });
    (spec.arcs || []).forEach(function (a) {
      const ctr = rawMap[a.center];
      if (ctr) {
        const rad = Number(a.radius) || 0;
        minX = Math.min(minX, ctr.x - rad);
        maxX = Math.max(maxX, ctr.x + rad);
        minY = Math.min(minY, ctr.y - rad);
        maxY = Math.max(maxY, ctr.y + rad);
      }
    });

    const spanX = Math.max(0.5, maxX - minX);
    const spanY = Math.max(0.5, maxY - minY);
    const padX = 56;
    const padY = 44;
    const scale = Math.min((W - 2 * padX) / spanX, (H - 2 * padY) / spanY);
    const offX = (W - spanX * scale) / 2 - minX * scale;
    const offY = (H + spanY * scale) / 2 + minY * scale;

    function toSvg(x, y) {
      return { x: offX + x * scale, y: offY - y * scale };
    }

    const ptMap = {};
    let cx = 0, cy = 0;
    pts.forEach(function (p) {
      const sp = toSvg(Number(p.x), Number(p.y));
      ptMap[p.id] = sp;
      cx += sp.x;
      cy += sp.y;
    });
    cx /= pts.length;
    cy /= pts.length;

    let s = '';

    // Polygons (filled backdrop first)
    (spec.polygons || []).forEach(function (poly) {
      const coords = (poly.points || [])
        .map(function (pid) { return ptMap[pid]; })
        .filter(Boolean)
        .map(function (pt) { return r2(pt.x) + ',' + r2(pt.y); })
        .join(' ');
      if (!coords) return;
      const fill = poly.fill || PALETTE.indigoSoft;
      const stroke = poly.stroke || PALETTE.ink;
      const sw = poly.strokeWidth != null ? poly.strokeWidth : 2;
      s += `<polygon points="${coords}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    });

    // Circles
    (spec.circles || []).forEach(function (c) {
      const ctr = ptMap[c.center];
      if (!ctr) return;
      const R = Number(c.radius) * scale;
      const dash = c.dashed ? ' stroke-dasharray="5 4"' : '';
      s += `<circle cx="${r2(ctr.x)}" cy="${r2(ctr.y)}" r="${r2(R)}" fill="${c.fill || 'none'}" stroke="${c.stroke || PALETTE.indigo}" stroke-width="1.8"${dash}/>`;
    });

    // Arcs / Sectors
    (spec.arcs || []).forEach(function (a) {
      const ctr = ptMap[a.center];
      if (!ctr) return;
      const R = Number(a.radius) * scale;
      const sRad = deg2rad(Number(a.startDeg));
      const eRad = deg2rad(Number(a.endDeg));
      const x1 = ctr.x + R * Math.cos(sRad);
      const y1 = ctr.y - R * Math.sin(sRad);
      const x2 = ctr.x + R * Math.cos(eRad);
      const y2 = ctr.y - R * Math.sin(eRad);
      let diff = Number(a.endDeg) - Number(a.startDeg);
      const largeArc = Math.abs(diff) > 180 ? 1 : 0;
      const sweep = diff >= 0 ? 0 : 1; // CCW in math = sweep 0 in SVG
      let d;
      if (a.sector) {
        d = `M ${r2(ctr.x)} ${r2(ctr.y)} L ${r2(x1)} ${r2(y1)} A ${r2(R)} ${r2(R)} 0 ${largeArc} ${sweep} ${r2(x2)} ${r2(y2)} Z`;
      } else {
        d = `M ${r2(x1)} ${r2(y1)} A ${r2(R)} ${r2(R)} 0 ${largeArc} ${sweep} ${r2(x2)} ${r2(y2)}`;
      }
      s += `<path d="${d}" fill="${a.fill || (a.sector ? PALETTE.tealSoft : 'none')}" stroke="${a.stroke || PALETTE.teal}" stroke-width="2"/>`;
    });

    // Angles
    (spec.angles || []).forEach(function (ang) {
      const v = ptMap[ang.vertex];
      const a = ptMap[ang.from];
      const b = ptMap[ang.to];
      if (!v || !a || !b) return;
      if (ang.rightAngle) {
        s += drawRightAngleSquare(v.x, v.y, a.x, a.y, b.x, b.y, 11);
      } else {
        s += drawInteriorAngleArc(v.x, v.y, a.x, a.y, b.x, b.y, ang.radius || 24, ang.label, ang.color || 'indigo');
      }
    });

    // Segments
    (spec.segments || []).forEach(function (seg) {
      const a = ptMap[seg.from];
      const b = ptMap[seg.to];
      if (!a || !b) return;
      const cName = seg.color || 'slate';
      const stroke = cName === 'slate' ? PALETTE.ink : col(cName);
      const dash = seg.dashed ? ' stroke-dasharray="5 4"' : '';
      const arrow = seg.arrow ? ` marker-end="url(#arrow-${cName === 'rose' ? 'rose' : cName === 'teal' ? 'teal' : cName === 'indigo' ? 'indigo' : 'slate'})"` : '';
      s += `<line x1="${r2(a.x)}" y1="${r2(a.y)}" x2="${r2(b.x)}" y2="${r2(b.y)}" stroke="${stroke}" stroke-width="2"${dash}${arrow}/>`;
      if (seg.label) {
        let lp;
        if (seg.labelOffset && seg.labelOffset.length === 2) {
          lp = { x: (a.x + b.x) / 2 + seg.labelOffset[0], y: (a.y + b.y) / 2 + seg.labelOffset[1] };
        } else {
          lp = outwardLabelPos(a.x, a.y, b.x, b.y, cx, cy, 16);
        }
        s += `<text x="${r2(lp.x)}" y="${r2(lp.y + 4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${stroke}">${esc(seg.label)}</text>`;
      }
    });

    // Points & labels
    pts.forEach(function (p) {
      const sp = ptMap[p.id];
      if (p.dot !== false) {
        s += `<circle cx="${r2(sp.x)}" cy="${r2(sp.y)}" r="3.2" fill="${PALETTE.ink}"/>`;
      }
      if (p.label) {
        let lp;
        if (p.labelOffset && p.labelOffset.length === 2) {
          lp = { x: sp.x + p.labelOffset[0], y: sp.y + p.labelOffset[1] };
        } else {
          lp = vertexLabelPos(sp.x, sp.y, cx, cy, 16);
        }
        s += `<text x="${r2(lp.x)}" y="${r2(lp.y + 4)}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${PALETTE.ink}">${esc(p.label)}</text>`;
      }
    });

    // Custom text annotations
    (spec.texts || []).forEach(function (t) {
      const sp = toSvg(Number(t.x), Number(t.y));
      const fill = t.color ? col(t.color) : PALETTE.ink;
      const fw = t.bold ? '700' : '600';
      const fs = t.size || 12;
      s += `<text x="${r2(sp.x)}" y="${r2(sp.y)}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${fill}">${esc(t.text)}</text>`;
    });

    return svgShell(W, H, s, spec.caption);
  }

  function renderDiagram(spec) {
    if (!spec || !spec.type) return '';
    try {
      switch (spec.type) {
        case 'right-triangle':
          return renderRightTriangle(spec);
        case 'general-triangle':
          return renderGeneralTriangle(spec);
        case 'unit-circle':
          return renderUnitCircle(spec);
        case 'trig-graph':
          return renderTrigGraph(spec);
        case 'elevation':
          return renderElevation(spec);
        case 'bearing':
          return renderBearing(spec);
        case 'geometry':
          return renderGeometry(spec);
        default:
          return '';
      }
    } catch (err) {
      return '<div class="trig-diagram-error">Gagal merender diagram: ' + esc(err.message) + '</div>';
    }
  }

  window.TrigDiagrams = {
    render: renderDiagram
  };
})();
