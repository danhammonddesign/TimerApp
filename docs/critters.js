// Secret Picture and Sand Art animals: storybook paintings, drawn in code on a page 100 wide and 120 tall.
// Each has a painted scene, a little sitting body, and a big tilted head.
const Critters = (() => {
  const TAU = Math.PI * 2, deg = a => a * Math.PI / 180;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const fade = (h, a) => `rgba(${rgb(h).join()},${a})`;
  const dice = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const INKY = "#241815", CREAM = "#FBEBCF", CHEEK = "#F0703F";

  // ------------------------------------------------ brushes
  /** a rounded shape with tufts of fur: each tuft is [angle, length, lean, width] in degrees and page units */
  function fur(cx, cy, rx, ry, tufts = [], egg = 0, sq = 2) {
    const p = new Path2D(), at = (a, more = 0) => {
      const c = Math.cos(a), s = Math.sin(a), e = 2 / sq, k = 1 + egg * s;
      return [cx + (rx * Math.sign(c) * Math.abs(c) ** e) * k + c * more, cy + ry * Math.sign(s) * Math.abs(s) ** e + s * more];
    };
    const list = tufts.map(([a, l, lean = 0, w = 11]) => ({ a: ((a % 360) + 360) % 360, l, lean, w })).sort((m, n) => m.a - n.a);
    let first = true; const go = q => { first ? p.moveTo(...q) : p.lineTo(...q); first = false; };
    let i = 0;
    for (let a = 0; a < 360; a += 3) {
      while (i < list.length && list[i].a - list[i].w / 2 <= a) {
        const t = list[i++], b = at(deg(t.a - t.w / 2)), tip = at(deg(t.a + t.lean), t.l), e = at(deg(t.a + t.w / 2));
        go(b); const m = at(deg(t.a - t.w * 0.2 + t.lean * 0.4), t.l * 0.75), n = at(deg(t.a + t.w * 0.25 + t.lean * 0.5), t.l * 0.35);
        p.quadraticCurveTo(...m, ...tip); p.quadraticCurveTo(...n, ...e); a = Math.max(a, t.a + t.w / 2);
      }
      if (a < 360) go(at(deg(a)));
    }
    p.closePath(); return p;
  }
  const oval = (cx, cy, rx, ry, turn = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, deg(turn), 0, TAU); return p; };
  /** closed smooth shape through points */
  function soft(pts) {
    const p = new Path2D(), n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    p.moveTo(...mid(pts[n - 1], pts[0])); pts.forEach((q, i) => p.quadraticCurveTo(...q, ...mid(q, pts[(i + 1) % n]))); p.closePath(); return p;
  }
  const flip = (pts, k) => pts.map(([a, b]) => [a * k, b]);
  /** fill a shape like gouache: light from the top left, warm shade below, and loose dry strokes */
  function paint(x, path, c, [bx, by, bw, bh], o = {}) {
    const hi = o.hi || mix(c, "#FFF0C0", 0.38), lo = o.lo || mix(c, "#6B2E1E", 0.42), r = dice(o.seed || 5);
    x.fillStyle = c; x.fill(path); x.save(); x.clip(path);
    let g = x.createLinearGradient(bx, by, bx + bw * 0.25, by + bh);
    g.addColorStop(0, fade(hi, 0.75)); g.addColorStop(0.42, fade(hi, 0)); g.addColorStop(0.55, fade(lo, 0)); g.addColorStop(1, fade(lo, o.deep ?? 0.62));
    x.fillStyle = g; x.fillRect(bx - 9, by - 9, bw + 18, bh + 18);
    const n = o.n ?? 46; x.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const px = bx + r() * bw, py = by + r() * bh, up = r() < 1 - (py - by) / bh, l = 1.2 + r() * 2.2, lean = (px - bx - bw / 2) / bw * 2;
      x.strokeStyle = fade(up ? hi : lo, 0.1 + r() * 0.2); x.lineWidth = 0.35 + r() * 0.5;
      x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + lean * l * 0.3, py + l * 0.6, px + lean * l, py + l); x.stroke();
    }
    x.restore();
  }
  const flat = (x, path, c, a = 1) => { x.globalAlpha = a; x.fillStyle = c; x.fill(path); x.globalAlpha = 1; };
  function glow(x, cx, cy, r, c, a) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, fade(c, a)); g.addColorStop(1, fade(c, 0)); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const line = (x, c, w, ...p) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); x.moveTo(p[0], p[1]); p.length > 4 ? x.quadraticCurveTo(p[2], p[3], p[4], p[5]) : x.lineTo(p[2], p[3]); x.stroke(); };
  function leaf(x, bx, by, len, wide, turn, c) {
    x.save(); x.translate(bx, by); x.rotate(deg(turn));
    const p = new Path2D(); p.moveTo(0, 0); p.quadraticCurveTo(-wide, -len * 0.45, 0, -len); p.quadraticCurveTo(wide, -len * 0.45, 0, 0);
    const g = x.createLinearGradient(0, -len, 0, 0); g.addColorStop(0, mix(c, "#F3F0A0", 0.25)); g.addColorStop(1, mix(c, "#16323A", 0.2)); x.fillStyle = g; x.fill(p);
    x.save(); x.clip(p); x.fillStyle = fade("#16323A", 0.1); x.fillRect(0, -len, wide, len); x.restore();
    line(x, fade("#FFFFFF", 0.13), len * 0.014, 0, 0, 0, -len * 0.85); x.restore();
  }
  function flower(x, cx, cy, r, c = "#FFFDF4", turn = 0) {
    x.save(); x.translate(cx, cy); x.rotate(deg(turn));
    for (let i = 0; i < 5; i++) { x.save(); x.rotate(i / 5 * TAU); const p = soft([[0, 0], [-r * 0.55, -r * 0.6], [-r * 0.2, -r * 1.12], [r * 0.2, -r * 1.12], [r * 0.55, -r * 0.6]]);
      flat(x, p, i % 2 ? c : mix(c, "#D9C7B8", 0.16)); line(x, fade("#B98A70", 0.3), r * 0.05, 0, -r * 0.3, 0, -r * 0.72); x.restore(); }
    flat(x, oval(0, 0, r * 0.27, r * 0.24), "#F08A3C"); flat(x, oval(-r * 0.06, -r * 0.07, r * 0.12, r * 0.09), "#FFC36B"); x.restore();
  }

  // ------------------------------------------------ scenes
  function back(x, a, seed) {
    const r = dice(seed), [top, low] = a.sky, kind = a.place || "grass";
    const g = x.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, top); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(-1, -1, 102, 122);
    for (let i = 0; i < 16; i++) glow(x, r() * 100, r() * 120, 14 + r() * 24, r() < 0.5 ? mix(top, "#FFFFFF", 0.35) : mix(low, "#1E4048", 0.3), 0.16);
    glow(x, 50, 48, 54, "#FFF8D8", 0.36);
    const far = mix(top, kind === "snow" ? "#4F7FA6" : "#3F7F62", 0.35), near = mix(low, kind === "snow" ? "#2F5F8A" : "#1F5444", 0.55);
    if (kind === "snow") {
      for (const [px, py, s] of [[8, 84, 30], [25, 88, 20], [94, 86, 34], [78, 90, 19]]) for (let j = 0; j < 4; j++) flat(x, soft([[px, py - s * (1.12 - j * 0.2)], [px + s * (0.16 + j * 0.09), py - s * (0.62 - j * 0.2)], [px, py - s * (0.68 - j * 0.2)], [px - s * (0.16 + j * 0.09), py - s * (0.62 - j * 0.2)]]), mix(far, near, j * 0.18));
    } else {
      for (const k of [-1, 1]) {
        for (let i = 0; i < 6; i++) leaf(x, 50 + k * (40 + r() * 12), 104 + r() * 8, 42 + r() * 30, 6 + r() * 4, k * (-22 + i * 11) + r() * 8, far);
        for (let i = 0; i < 5; i++) leaf(x, 50 + k * (47 + r() * 8), 118, 30 + r() * 24, 6 + r() * 4, k * (-34 + i * 15) + r() * 8, mix(far, near, 0.45 + r() * 0.3));
      }
    }
    for (let i = 0; i < 16; i++) { const px = r() * 100, py = r() * 86;
      if (kind === "snow") flat(x, oval(px, py, 0.5 + r(), 0.5 + r() * 0.9), "#FFFFFF", 0.8);
      else if (i % 3) flat(x, oval(px, py, 1.5 + r(), 0.6 + r() * 0.4, r() * 180), mix(far, "#D8F0B0", 0.4), 0.75);
      else { glow(x, px, py, 3, "#FFE9A0", 0.6); flat(x, oval(px, py, 0.55, 0.55), "#FFFBE6"); } }
  }
  function ground(x, a, seed) {
    const r = dice(seed + 9), kind = a.place || "grass";
    if (kind === "branch") {
      const limb = soft([[-8, 92], [14, 101], [50, 102], [84, 98], [108, 90], [110, 104], [82, 113], [48, 116], [14, 114], [-8, 106]]);
      for (let i = 0; i < 9; i++) leaf(x, 6 + i * 11 + r() * 4, 110, 11 + r() * 8, 4.5, 150 + r() * 60, mix("#4F8A4A", "#2C5F46", r()));
      paint(x, limb, "#7A5039", [-8, 92, 118, 24], { n: 90 });
      for (let i = 0; i < 7; i++) line(x, fade("#3E2318", 0.35), 0.5, i * 15, 105 + r() * 6, i * 15 + 6, 104 + r() * 7, i * 15 + 13, 106 + r() * 5);
      for (let i = 0; i < 150; i++) { const px = r() * 100, py = 98.5 + Math.abs(px - 50) * -0.07 + r() * r() * 7; flat(x, oval(px, py, 1 + r() * 1.3, 0.8 + r()), mix("#8FB04E", r() < 0.5 ? "#DCE58A" : "#4F7A3C", r() * 0.7), 0.85); }
    } else if (kind === "pond") {
      const water = oval(50, 112, 66, 18); paint(x, water, mix(a.sky[1], "#3E8FA3", 0.6), [-16, 94, 132, 30], { hi: "#CFF3EC", lo: "#1F5468", n: 0 });
      for (let i = 0; i < 10; i++) { const px = r() * 90, py = 100 + r() * 18; line(x, fade("#E9FFF8", 0.35), 0.5, px, py, px + 6, py - 0.6, px + 11, py); }
      paint(x, oval(50, 107, 33, 7.5), "#6FB552", [17, 99, 66, 16], { n: 30 }); for (let i = 0; i < 8; i++) line(x, fade("#E6F7B0", 0.35), 0.4, 50, 107, 50 + Math.cos(i / 8 * TAU) * 30, 107 + Math.sin(i / 8 * TAU) * 6.5);
      paint(x, oval(10, 113, 12, 3.6), "#5A9E4C", [-2, 109, 24, 8], { n: 8 }); flower(x, 12, 110, 4.5, "#FFC9DC"); paint(x, oval(91, 115, 13, 3.8), "#5A9E4C", [78, 111, 26, 8], { n: 8 });
    } else {
      const snow = kind === "snow", c = snow ? "#EEF6FC" : "#86B55C";
      x.fillStyle = snow ? "#C6DCEE" : mix(a.sky[1], "#3F7A4C", 0.7); x.fillRect(-1, 108, 102, 13);
      paint(x, oval(50, 113, 58, 13), c, [-8, 100, 116, 26], snow ? { hi: "#FFFFFF", lo: "#8FB4D6", n: 20 } : { hi: "#C6DE7C", lo: "#2F6B4A", n: 90 });
    }
  }
  /** whatever is in front of the feet */
  function front(x, a, seed) {
    const r = dice(seed + 21), kind = a.place || "grass";
    if (kind === "grass") {
      for (let i = 0; i < 74; i++) { const px = 2 + i * 1.32 + r(), edge = 106 + ((px - 50) / 50) ** 2 * 3.5, l = 2.5 + r() * 3.6; leaf(x, px, edge + 2 + r() * 4, l + 2, 1, -24 + r() * 48, mix("#9CC564", "#4E8F4E", r())); }
      for (const [px, py, s, c] of [[12, 110, 3.4, "#FFFDF4"], [24, 114, 2.8, "#FFC9A0"], [80, 113, 3.3, "#FFFDF4"], [90, 109, 3, "#FFB98C"], [67, 116, 2.5, "#FFF3C0"], [39, 117, 2.4, "#FFFDF4"]]) flower(x, px, py, s, c, r() * 70);
    } else if (kind === "snow") { for (const k of [-1, 1]) flat(x, oval(50 + k * 12, 109, 12, 3), "#FFFFFF", 0.9); }
    else if (kind === "branch") { flower(x, 11, 97, 4, "#FFFDF4", 15); flower(x, 91, 95, 4.6, "#FFFDF4", 40); for (const [px, t] of [[17, 25], [5, -25], [85, -30], [97, 25]]) leaf(x, px, 99, 11, 4, t, "#7FA848"); }
    // big dark leaves in the corners, like peeking in from the bushes
    if (kind !== "snow") for (const k of [-1, 1]) for (let i = 0; i < 3; i++) leaf(x, 50 + k * 54, 124, 24 + r() * 9, 6, k * (-52 + i * 22), mix(a.sky[1], "#173E38", 0.72));
  }

  // ------------------------------------------------ faces
  function eye(x, cx, cy, s, white) {
    if (white) flat(x, oval(cx, cy + s * 0.12, s * 1.02, s * 1.16), "#FFFFFF");
    const p = oval(cx, cy, s * 0.92, s * 1.06); flat(x, p, INKY); x.save(); x.clip(p); glow(x, cx + s * 0.1, cy + s * 0.95, s * 0.95, "#D9742E", 0.95); x.restore();
    flat(x, oval(cx - s * 0.28, cy - s * 0.42, s * 0.3, s * 0.33), "#FFFFFF"); flat(x, oval(cx + s * 0.36, cy - s * 0.1, s * 0.12, s * 0.12), "#FFFFFF", 0.9);
  }
  let rosy = false;       // brighter cheeks, to show up on rainbow sand
  function cheek(x, cx, cy, s = 4, c = CHEEK) { flat(x, oval(cx, cy, s, s * 0.82), rosy ? "#FF6F91" : c, rosy ? 0.9 : 0.62); for (const d of [-0.25, 0.2]) line(x, fade("#B8401C", 0.4), 0.35, cx + d * s, cy - s * 0.42, cx + d * s + 0.2, cy - s * 0.1); }
  const smile = (x, cy, w = 3.2, c = "#5B3424") => { line(x, c, 0.7, -w, cy - 0.3, -w * 0.5, cy + w * 0.55, 0, cy); line(x, c, 0.7, 0, cy, w * 0.5, cy + w * 0.55, w, cy - 0.3); };
  function nose(x, cy, w, h, c = "#4A2A22") { flat(x, soft([[-w, cy - h], [w, cy - h], [w * 0.75, cy + h * 0.6], [0, cy + h * 1.3], [-w * 0.75, cy + h * 0.6]]), c); flat(x, oval(-w * 0.3, cy - h * 0.45, w * 0.3, h * 0.22), "#FFFFFF", 0.35); }
  let plain = false;      // true while only the animal's shape is wanted
  const whiskers = (x, c = "#FFFFFF") => { if (plain) return; for (const k of [-1, 1]) for (const d of [0, 1]) line(x, fade(c, 0.75), 0.4, k * 15, 11 + d * 3, k * 22, 10 + d * 4, k * 30, 10.5 + d * 5); };
  const stripes = (x, c, list) => { for (const s of list) flat(x, soft(s), c, 0.85); };
  const HEADFUR = [[18, 2.5, 8], [32, 3.5, 8], [46, 2.2, 6], [162, 2.5, -8], [148, 3.5, -8], [134, 2.2, -6], [264, 4.5, 12], [276, 5.5, 10], [288, 3, 8]];

  // ------------------------------------------------ ears: round, pointy, long, floppy, leaf-shaped
  const EARS = {
    round: (x, a, [ex, ey, r, inner, lean = 0]) => { for (const k of [-1, 1]) { const f = r > 9;
      paint(x, fur(k * ex, ey, r, r * 0.95, f ? [[k > 0 ? 10 : 170, 2.5, 8], [k > 0 ? 34 : 146, 3, 8], [k > 0 ? 58 : 122, 2.5, 8], [k > 0 ? -35 : 215, 2, 8]] : []), a.ear || a.c, [k * ex - r, ey - r, r * 2, r * 2], { n: 18 });
      paint(x, fur(k * (ex - r * 0.12 + lean), ey + r * 0.16, r * 0.6, r * 0.62, f ? [[k > 0 ? 200 : -20, 2, 6], [k > 0 ? 40 : 140, 2.2, 6], [k > 0 ? 80 : 100, 2, 6]] : []), inner, [k * ex - r, ey - r * 0.5, r * 2, r * 1.5], { n: 6, deep: 0.4 }); } },
    point: (x, a, [ex, ey, w, h, inner, tip]) => { for (const k of [-1, 1]) {
      const p = soft(flip([[ex - w, ey + 7], [ex - w * 0.55, ey - h * 0.55], [ex + w * 0.3, ey - h * 1.18], [ex + w * 0.62, ey - h * 1.05], [ex + w, ey - h * 0.2], [ex + w * 1.05, ey + 10]], k));
      paint(x, p, a.ear || a.c, [k * ex - w, ey - h, w * 2, h + 8], { n: 18 });
      if (tip) { x.save(); x.clip(p); flat(x, oval(k * (ex + w * 0.45), ey - h, w * 1.3, h * 0.46), tip); x.restore(); }
      paint(x, soft(flip([[ex - w * 0.42, ey + 6], [ex - w * 0.1, ey - h * 0.35], [ex + w * 0.4, ey - h * 0.85], [ex + w * 0.66, ey - h * 0.1], [ex + w * 0.6, ey + 8]], k)), inner, [k * ex - w, ey - h, w * 2, h + 6], { n: 5, deep: 0.35 }); } },
    long: (x, a, [inner]) => { for (const k of [-1, 1]) { x.save(); x.translate(k * 11, -17); x.rotate(deg(k * 11));
      paint(x, soft([[-6, 6], [-7.5, -12], [-4, -32], [4, -32], [7.5, -12], [6, 6]]), a.c, [-8, -30, 16, 36], { n: 16 });
      paint(x, soft([[-3, 4], [-4, -12], [-2, -26], [2, -26], [4, -12], [3, 4]]), inner, [-4, -26, 8, 30], { n: 4, deep: 0.3 }); x.restore(); } },
    flop: (x, a) => { for (const k of [-1, 1]) paint(x, soft(flip([[15, -23], [27, -24], [37, -10], [38, 8], [31, 16], [25, 8], [23, -8]], k)), a.ear, [k * 27 - 12, -24, 24, 40], { n: 26 }); },
    leafy: (x, a, [inner]) => { for (const k of [-1, 1]) { x.save(); x.translate(k * 23, -12); x.rotate(deg(k * 66));
      paint(x, soft([[-3, 6], [-8, -7], [-3, -21], [2, -24], [7, -11], [4, 6]]), a.c, [-8, -22, 16, 28], { n: 14 }); paint(x, soft([[-1, 3], [-4.5, -7], [-1, -17], [4, -9], [2, 3]]), inner, [-5, -17, 9, 20], { n: 4, deep: 0.3 }); x.restore(); } },
    fan: (x, a, [inner]) => { for (const k of [-1, 1]) { paint(x, soft(flip([[18, -22], [36, -25], [47, -8], [42, 14], [30, 20], [20, 12]], k)), a.c, [k * 32 - 15, -24, 30, 44], { n: 26 }); paint(x, soft(flip([[22, -14], [35, -17], [42, -5], [37, 10], [28, 13]], k)), inner, [k * 32 - 11, -16, 22, 30], { n: 8, deep: 0.35 }); } },
    gills: (x, a) => { for (const k of [-1, 1]) for (const [t, l] of [[38, 20], [66, 22], [94, 18]]) { x.save(); x.translate(k * 23, -8 + (t - 66) * 0.16); x.rotate(deg(k * t));
      for (let j = 0; j < 7; j++) for (const s of [-1, 1]) leaf(x, 0, -3 - j * l * 0.12, 6.5 - j * 0.4, 1.7, s * 62, "#E0526E"); paint(x, soft([[-2, 3], [-1.6, -l * 0.6], [0, -l - 2], [1.6, -l * 0.6], [2, 3]]), "#F08AA0", [-3, -l, 6, l], { n: 0 }); x.restore(); } },
    spikes: (x, a) => { const t = [], r = dice(3); for (let d = 150; d <= 392; d += 9) t.push([d, 7 + r() * 3, 4, 10]);
      paint(x, fur(0, -3, 33, 29, t), a.ear, [-40, -40, 80, 70], { n: 130 }); for (let i = 0; i < 90; i++) { const d = deg(155 + r() * 230), q = 0.72 + r() * 0.42, px = Math.cos(d) * 33 * q, py = -3 + Math.sin(d) * 29 * q; line(x, r() < 0.5 ? "#E9CFA0" : "#4A3026", 0.7, px, py, px * 1.13, py * 1.13); }
      EARS.round(x, { c: "#B98A62" }, [20, -18, 6, "#F2B8A0"]); },
    mane: (x, a) => { const t = [], r = dice(8); for (let d = 0; d < 360; d += 15) t.push([d, 5 + r() * 3, 7, 15]);
      paint(x, fur(0, 0, 36, 33, t), a.ear, [-42, -40, 84, 80], { n: 190 }); EARS.round(x, { c: a.c }, [22, -22, 7, "#F4C39A"]); },
    tufts: (x, a) => { for (const k of [-1, 1]) paint(x, soft(flip([[8, -18], [16, -27], [29, -38], [30, -22], [27, -6]], k)), a.c, [k * 20 - 12, -36, 24, 30], { n: 18 }); },
    bumps: (x, a) => { for (const k of [-1, 1]) paint(x, oval(k * 16, -19, 11, 11), a.c, [k * 16 - 11, -30, 22, 22], { n: 8 }); },
  };

  // ------------------------------------------------ the animals
  const two = f => { f(-1); f(1); };
  const LIST = {
    koala: { name: "Koala", c: "#8F9CA3", sky: ["#DDE9D2", "#A9C8A4"], place: "branch", tilt: 9, ears: ["round", 29, -8, 13.5, CREAM], belly: CREAM, chin: CREAM,
      face(x) { two(k => { flat(x, soft(flip([[9, -9], [13, -11.5], [15, -8.5], [12, -8]], k)), "#5E6B73"); eye(x, k * 13, 2, 5.2, true); cheek(x, k * 18.5, 11); }); smile(x, 13.5, 4); paint(x, soft([[-5.5, 0], [-3.5, -6.5], [3.5, -6.5], [5.5, 0], [4.5, 9], [0, 11], [-4.5, 9]]), "#3A2C2C", [-6, -6, 12, 17], { n: 10 }); } },
    sloth: { name: "Sloth", c: "#A58D64", sky: ["#B9B57C", "#8E9460"], place: "branch", tilt: -9, flower: [16, -20], belly: "#8E744E", claws: true,
      mask(x) { paint(x, fur(0, 4, 27, 17.5, [[250, 3, 8], [265, 4, 6], [280, 3.5, 8]], 0, 2.3), "#FBEBCB", [-27, -14, 54, 36], { n: 26, deep: 0.3 }); two(k => paint(x, oval(k * 17, 6, 9, 11, k * -38), "#7A5334", [k * 17 - 10, -5, 20, 22], { n: 12 })); },
      face(x) { two(k => { eye(x, k * 14, 3.5, 5.4); cheek(x, k * 19, 11.5, 4.4); }); nose(x, 4.5, 2.6, 1.8); smile(x, 9, 4.2); } },
    monkey: { name: "Monkey", c: "#5E463B", sky: ["#8DB5A0", "#5E9180"], tilt: -7, flower: [21, -16], ears: ["round", 30, 5, 8.5, "#E79A72"], ear: "#F3BE93", feet: "#E4713F", tail: "curl", belly: "#7B5A48",
      mask(x) { paint(x, soft([[0, -7], [9, -14], [20, -10], [24, 2], [20, 15], [8, 20], [-8, 20], [-20, 15], [-24, 2], [-20, -10], [-9, -14]]), "#F6D2A4", [-24, -12, 48, 34], { n: 22, deep: 0.3 }); },
      face(x) { two(k => { eye(x, k * 12, 3, 4.3); cheek(x, k * 17.5, 10.5, 4.5); flat(x, oval(k * 1.9, 5.5, 0.8, 0.6), "#C9714A"); }); line(x, "#D98258", 0.9, -4, 5, 0, 3, 4, 5); smile(x, 11, 3.4); } },
    cat: { name: "Kitty", c: "#F0A253", sky: ["#F6DFB0", "#D9B478"], tilt: 8, ears: ["point", 18, -17, 9, 19, "#F7B7A0"], tail: "curl", belly: CREAM,
      mask(x) { paint(x, fur(0, 12, 14, 10.5, [[200, 2, 6], [340, 2, -6]]), CREAM, [-14, 2, 28, 22], { n: 10, deep: 0.25 }); stripes(x, "#C8702C", [[[-1.6, -26], [1.6, -26], [1.2, -14], [0, -12], [-1.2, -14]], [[-9, -25], [-6, -25.5], [-5.5, -17], [-7, -15]], [[9, -25], [6, -25.5], [5.5, -17], [7, -15]], [[-31, -2], [-31, 1], [-22, 1.5], [-21, 0]], [[31, -2], [31, 1], [22, 1.5], [21, 0]]]); },
      face(x) { whiskers(x); two(k => { eye(x, k * 12.5, 2, 5); cheek(x, k * 19, 11); }); nose(x, 7.5, 2.2, 1.5, "#D9605A"); smile(x, 11.5, 3.6); } },
    dog: { name: "Puppy", c: "#E3B173", sky: ["#BFE0E4", "#86B9B4"], tilt: -9, ears: ["flop"], earsOver: true, ear: "#9A6238", tail: "stub", belly: CREAM, collar: "#E4573F",
      mask(x) { paint(x, soft([[-3, -28], [3, -28], [5, -8], [13, 6], [13, 18], [0, 24], [-13, 18], [-13, 6], [-5, -8]]), "#FFF3DC", [-14, -26, 28, 50], { n: 16, deep: 0.25 }); flat(x, oval(14, 0, 8.5, 10, -12), "#B87B48", 0.7); },
      face(x) { two(k => { eye(x, k * 12.5, 2, 4.9); cheek(x, k * 19, 11); }); flat(x, soft([[-3, 14], [3, 14], [3.2, 20], [0, 22.5], [-3.2, 20]]), "#F0707A"); smile(x, 13, 4.6); nose(x, 6.5, 3.8, 2.6, "#33211E"); } },
    bunny: { name: "Bunny", c: "#F3E6DA", sky: ["#CFE0B4", "#8FB883"], hy: 63, tilt: 6, ears: ["long", "#F4B3A8"], tail: "puff", belly: "#FFFBF3", flower: [-17, -20], lo: "#C08F80",
      face(x) { two(k => { eye(x, k * 12.5, 2, 5); cheek(x, k * 19, 11, 4.3); }); nose(x, 7, 2, 1.4, "#E77F83"); fillTeeth(x); smile(x, 11, 3.4); } },
    panda: { name: "Panda", c: "#FAF5EC", sky: ["#CBE3CC", "#82B39A"], tilt: -7, ears: ["round", 22, -20, 9, "#5A4A4C"], ear: "#3A3033", limb: "#3A3033", body: "#F3ECE0", belly: "#FFFDF7", lo: "#A58F92", prop: "bamboo",
      mask(x) { two(k => paint(x, oval(k * 13, 3, 7.4, 9.6, k * 28), "#3F3437", [k * 13 - 8, -7, 16, 20], { n: 8 })); },
      face(x) { two(k => { eye(x, k * 12, 2.5, 4.4); cheek(x, k * 20, 12); }); nose(x, 8.5, 2.9, 1.9, "#33211E"); smile(x, 13, 3.6); } },
    fox: { name: "Fox", c: "#E8783A", sky: ["#F3D9A6", "#C79A62"], tilt: 9, ears: ["point", 19, -16, 9.5, 21, "#FBE3C8", "#4A2D28"], tail: "bushy", tailTip: "#FFF6E6", belly: "#FFF3E0", limb: "#5A342B",
      mask(x) { two(k => paint(x, fur(k * 18, 15, 17, 14, [[k > 0 ? 250 : 290, 3, 6], [k > 0 ? 275 : 265, 2.5, 6]]), "#FFF3E0", [k * 18 - 17, 1, 34, 28], { n: 12, deep: 0.28 })); flat(x, oval(0, 20, 8, 7), "#FBE8D2"); },
      face(x) { two(k => { eye(x, k * 12.5, 2, 4.8); cheek(x, k * 19.5, 11); }); nose(x, 9, 3, 2, "#33211E"); smile(x, 14, 3.4); } },
    frog: { name: "Frog", c: "#7DBB55", sky: ["#CBE8D4", "#7FC0AE"], place: "pond", tilt: -5, hy: 56, ears: ["bumps"], smooth: true, belly: "#EAF3B8", sq: 2.3,
      mask(x) { paint(x, oval(0, 19, 25, 12), "#DCEBA0", [-25, 8, 50, 22], { n: 8, deep: 0.2 }); for (const [u, v, s] of [[-4, -16, 2], [3, -19, 1.5], [6, -13, 1.2]]) flat(x, oval(u, v, s, s * 0.8), "#5A9640", 0.6); },
      face(x) { two(k => { eye(x, k * 16, -18, 7, true); cheek(x, k * 21, 5, 4.6); flat(x, oval(k * 2, -2, 0.7, 0.9), "#3F6B30"); }); line(x, "#3F5B2C", 1, -15, 5, 0, 14, 15, 5); } },
    redpanda: { name: "Red Panda", c: "#C9592E", sky: ["#D7E0B6", "#94AE7E"], place: "branch", tilt: 8, ears: ["point", 21, -14, 9, 15, "#FFF3E0"], tail: "ringed", ring: "#F0B276", belly: "#54302A", limb: "#4A2B28",
      mask(x) { paint(x, fur(0, 13, 13, 10.5), "#FFF3E0", [-13, 3, 26, 22], { n: 8, deep: 0.25 }); two(k => { paint(x, oval(k * 24, 9, 8, 10, k * 12), "#FFF3E0", [k * 24 - 8, -2, 16, 22], { n: 8, deep: 0.25 }); flat(x, oval(k * 11, -9, 5, 3.2, k * 16), "#FFF3E0"); flat(x, soft(flip([[13, 6], [17, 6], [20, 20], [16, 24], [13, 16]], k)), "#8E3A22", 0.7); }); },
      face(x) { two(k => { eye(x, k * 12, 2, 4.8); cheek(x, k * 21, 12, 3.8); }); nose(x, 8, 2.8, 1.9, "#33211E"); smile(x, 13, 3.4); } },
    hedgehog: { name: "Hedgehog", c: "#F3D6AE", sky: ["#E6CFA0", "#B08E62"], tilt: -8, ears: ["spikes"], ear: "#7C5440", body: "#8A6048", limb: "#E5BD92", belly: "#F8E4C4", prop: "berry", rx: 26, ry: 21, tufts: [[250, 4, 6], [268, 5, 6], [286, 4, 6], [235, 3, 6], [302, 3, 6]],
      face(x) { two(k => { eye(x, k * 11, 2, 4.6); cheek(x, k * 17.5, 10.5); }); nose(x, 7, 2.9, 2.2, "#33211E"); smile(x, 12.5, 3.2); } },
    otter: { name: "Otter", c: "#8A6247", sky: ["#BFE0DC", "#6FAFB0"], place: "pond", tilt: 8, ears: ["round", 25, -14, 5.5, "#C08A68"], belly: "#DDBB92", prop: "shell", sq: 2.3,
      mask(x) { paint(x, fur(0, 13, 22, 13.5, [[200, 2, 6], [340, 2, -6]]), "#F3DDBB", [-22, 0, 44, 28], { n: 16, deep: 0.3 }); },
      face(x) { whiskers(x); two(k => { eye(x, k * 12.5, 0, 4.7); cheek(x, k * 19, 9.5); }); nose(x, 6, 4, 2.4, "#33211E"); smile(x, 12, 4); } },
    penguin: { name: "Penguin", c: "#45597A", sky: ["#CFE3F4", "#93B9DB"], place: "snow", tilt: -7, belly: "#FFFFFF", feet: "#F0913C", prop: "scarf", wings: true, smooth: true, lo: "#232F52", tufts: [[262, 4, 10], [276, 5, 10]],
      mask(x) { paint(x, soft([[0, -6], [8, -14], [20, -9], [23, 4], [17, 18], [0, 24], [-17, 18], [-23, 4], [-20, -9], [-8, -14]]), "#FFFFFF", [-24, -14, 48, 38], { n: 8, hi: "#FFFFFF", lo: "#A9BFE0" }); },
      face(x) { two(k => { eye(x, k * 11.5, 3, 4.6); cheek(x, k * 17, 11.5, 4); }); paint(x, soft([[-5, 8], [0, 5.5], [5, 8], [0, 14.5]]), "#F5A03C", [-5, 5, 10, 9], { n: 0 }); line(x, fade("#A85418", 0.7), 0.5, -3.4, 8.7, 0, 9.8, 3.4, 8.7); } },
    lion: { name: "Lion", c: "#F2BE6A", sky: ["#F7E1AE", "#DDAE67"], tilt: 7, ears: ["mane"], ear: "#B9622E", rx: 25, ry: 21.5, tail: "tuft", belly: "#FFE7BC", tufts: [[264, 4, 10], [278, 4, 10]],
      mask(x) { two(k => paint(x, oval(k * 4.6, 12.5, 6.4, 5.4), "#FFF0D4", [k * 4.6 - 6, 7, 12, 11], { n: 4, deep: 0.2 })); },
      face(x) { two(k => { eye(x, k * 11, 1, 4.6); cheek(x, k * 17.5, 9.5); }); flat(x, oval(0, 17, 2.4, 2), "#D9605A"); smile(x, 13, 3.8); nose(x, 7.5, 3.4, 2.1, "#8A3F2C"); } },
    elephant: { name: "Elephant", c: "#93A8BC", sky: ["#E3DDBE", "#A9B98C"], tilt: -6, ears: ["fan", "#E9B3AE"], smooth: true, flower: [14, -21], belly: "#B6C6D4", rx: 26, ry: 23, tufts: [[258, 4, 8], [270, 5, 8], [282, 4, 8]],
      over(x) { const p = soft([[-5.5, 1], [5.5, 1], [6, 14], [5.5, 24], [11, 27], [15, 23], [18, 26], [13, 34], [2, 34], [-4, 26], [-5.5, 14]]); x.lineWidth = 2.2; x.strokeStyle = "#566B82"; x.stroke(p); paint(x, p, "#A9BCCD", [-6, 2, 24, 32], { n: 10 }); for (let i = 0; i < 5; i++) line(x, fade("#3F546A", 0.75), 0.7, -3.6 + i * 0.2, 9 + i * 4, 0, 10.6 + i * 4, 3.6 + i * 0.2, 9 + i * 4); },
      face(x) { two(k => { eye(x, k * 12.5, 0, 4.7); cheek(x, k * 18.5, 9); }); } },
    fawn: { name: "Baby Deer", c: "#CB8A54", sky: ["#DCE3B4", "#8FAE78"], tilt: 8, ears: ["leafy", "#F8D3BC"], tail: "puff", belly: CREAM, flower: [-15, -21], spots: true,
      mask(x) { paint(x, oval(0, 15, 13, 10), CREAM, [-13, 5, 26, 20], { n: 8, deep: 0.25 }); two(k => flat(x, oval(k * 12, 2, 7.6, 8.4), "#FBE6CB", 0.75)); for (const [u, v] of [[-5, -17], [1, -20], [6, -16], [0, -14]]) flat(x, oval(u, v, 1.3, 1.1), "#FFF3DC"); },
      face(x) { two(k => { eye(x, k * 12.5, 2, 5); cheek(x, k * 19.5, 11.5); }); nose(x, 9, 3.4, 2.3, "#33211E"); smile(x, 14.5, 3.2); } },
    owl: { name: "Owl", c: "#A4754C", sky: ["#8FA6B8", "#5E7C8E"], place: "branch", tilt: -7, ears: ["tufts"], belly: "#F2D9AE", feet: "#E9963C", wings: true, chest: true, tufts: [],
      mask(x) { two(k => paint(x, fur(k * 11.5, 3, 14, 15, [[k > 0 ? 300 : 240, 2.4, 6], [k > 0 ? 340 : 200, 2.4, 6], [k > 0 ? 30 : 150, 2.4, 6]]), "#F8E6C3", [k * 11.5 - 14, -12, 28, 30], { n: 26, deep: 0.35 })); },
      face(x) { two(k => { flat(x, oval(k * 11.5, 2, 8, 8.4), "#F2A93C"); eye(x, k * 11.5, 2, 6.3); cheek(x, k * 20, 13, 3.6); }); paint(x, soft([[-3.2, 7], [0, 5], [3.2, 7], [0, 14]]), "#E98A2E", [-3, 5, 6, 9], { n: 0 }); } },
    capybara: { name: "Capybara", c: "#B07C4F", sky: ["#F0D5A8", "#B5A26C"], place: "pond", tilt: -5, hy: 56, ears: ["round", 20, -20, 5, "#7A4E34"], belly: "#C99A68", sq: 2.7, rx: 27, prop: "orange",
      mask(x) { paint(x, fur(0, 13, 17, 13.5, [], 0, 2.6), "#9A6840", [-17, 0, 34, 27], { n: 20, deep: 0.35 }); },
      face(x) { two(k => { eye(x, k * 15, -3, 4); cheek(x, k * 21, 7, 4.2); flat(x, oval(k * 4.5, 6.5, 1.5, 2, k * 24), "#4A2A22"); }); line(x, "#4A2A22", 0.8, 0, 11, 0, 15); smile(x, 15, 4.6, "#4A2A22"); } },
    raccoon: { name: "Raccoon", c: "#8B8A8C", sky: ["#AFC1B0", "#688B7C"], tilt: 9, ears: ["point", 20, -15, 8.5, 14, "#E9DED0"], tail: "ringed", ring: "#4A4347", belly: "#D9D2C8",
      mask(x) { paint(x, fur(0, 12, 14, 11), "#F6EEE2", [-14, 2, 28, 22], { n: 8, deep: 0.25 }); two(k => { flat(x, oval(k * 13, -7, 8, 4, k * 14), "#F6EEE2"); paint(x, soft(flip([[4, 1], [12, -5], [22, 0], [31, 10], [23, 13], [10, 10]], k)), "#4A4045", [k * 17 - 14, -5, 28, 18], { n: 10 }); }); },
      face(x) { two(k => { eye(x, k * 12.5, 2.5, 4.7); cheek(x, k * 20, 14, 3.9); }); nose(x, 8.5, 2.8, 1.9, "#33211E"); smile(x, 13.5, 3.4); } },
    axolotl: { name: "Axolotl", c: "#F7B6BE", sky: ["#BFE6E6", "#6DB5BE"], place: "pond", tilt: 7, hy: 57, ears: ["gills"], smooth: true, belly: "#FFE3E0", sq: 2.3, tufts: [], lo: "#C65A78",
      face(x) { for (const [u, v] of [[-6, -15], [4, -17], [0, -12], [9, -13]]) flat(x, oval(u, v, 1, 0.8), "#E07F92", 0.7); two(k => { eye(x, k * 15, 2, 4.4); cheek(x, k * 20, 9.5, 4.3, "#F0607A"); }); line(x, "#A8405A", 0.9, -8, 8, 0, 14.5, 8, 8); } },
  };
  // ------------------------------------------------ more animals, just for Sand Art
  const tube = (x, d, w, c) => { const p = new Path2D(d); x.lineCap = x.lineJoin = "round"; x.lineWidth = w; x.strokeStyle = mix(c, "#4A2030", 0.35); x.stroke(p); x.lineWidth = w * 0.78; x.strokeStyle = c; x.stroke(p); x.save(); x.translate(-w * 0.12, -w * 0.14); x.lineWidth = w * 0.2; x.strokeStyle = fade("#FFF6D8", 0.45); x.stroke(p); x.restore(); };
  const place = (x, u, v, f) => { x.save(); x.translate(u, v); f(); x.restore(); };
  const SAND = {
    pig: { name: "Piggy", c: "#F6A9B4", tilt: -7, ears: ["point", 19, -15, 8.5, 13, "#E9818F"], belly: "#FFD9DA", lo: "#B8506A", tail: "curl", smooth: true,
      face(x) { two(k => { eye(x, k * 13, 0, 4.9); cheek(x, k * 20, 9); }); paint(x, oval(0, 8, 9, 6.4), "#F08497", [-9, 2, 18, 13], { n: 0 }); two(k => flat(x, oval(k * 3.2, 8, 1.5, 2.3), "#8E3B50")); smile(x, 17, 3.6); } },
    bear: { name: "Bear", c: "#A9714A", tilt: 7, ears: ["round", 22, -19, 9, "#E9B58C"], belly: "#E9C79C",
      mask(x) { paint(x, oval(0, 12, 13, 10), "#F3D9B4", [-13, 2, 26, 20], { n: 8, deep: 0.25 }); },
      face(x) { two(k => { eye(x, k * 12.5, 0, 4.8); cheek(x, k * 19.5, 10); }); nose(x, 8, 3.8, 2.5, "#33211E"); smile(x, 13.5, 3.6); } },
    mouse: { name: "Mouse", c: "#A9A7B5", tilt: -7, ears: ["round", 27, -17, 14, "#F4B3B8"], belly: "#EFEAF0", tail: "curl", rx: 26, ry: 22,
      face(x) { whiskers(x); two(k => { eye(x, k * 11.5, 1, 4.9); cheek(x, k * 18, 10); }); nose(x, 8, 2.4, 1.9, "#E7717F"); smile(x, 12.5, 3.2); } },
    turtle: { name: "Turtle", c: "#8CC46A", tilt: 6, tail: "shell", ear: "#A8743F", belly: "#F3E6A4", smooth: true, rx: 27, ry: 23, tufts: [],
      face(x) { two(k => { eye(x, k * 13, 0, 5.2); cheek(x, k * 19.5, 10); flat(x, oval(k * 1.7, 7, 0.6, 0.8), "#456A34"); }); line(x, "#456A34", 0.9, -6, 11, 0, 16.5, 6, 11); } },
    octopus: { name: "Octopus", c: "#B98BE0", custom(x) {
        for (const d of ["M30,62 C18,70 6,70 9,82 C11,90 20,88 18,81", "M70,62 C82,70 94,70 91,82 C89,90 80,88 82,81", "M36,70 C30,82 16,88 22,99 C26,105 35,100 31,94", "M64,70 C70,82 84,88 78,99 C74,105 65,100 69,94", "M45,72 C44,86 34,96 42,106 C47,110 53,104 49,99", "M56,72 C56,84 64,92 59,103"]) tube(x, d, 11, "#B98BE0");
        paint(x, fur(50, 45, 29, 29, [], 0.05, 2.1), "#B98BE0", [21, 16, 58, 58], { n: 60 }); for (const [u, v, r] of [[36, 26, 3], [43, 21, 2], [63, 24, 2.6], [57, 30, 1.6], [70, 33, 1.8]]) flat(x, oval(u, v, r, r * 0.8), "#8E5CC0", 0.6);
        for (const [u, v] of [[26, 97], [28, 91], [74, 97], [72, 91], [43, 103], [44, 95], [13, 83], [87, 83]]) flat(x, oval(u, v, 1.5, 1.4), "#F4DDFB"); },
      face(x) { place(x, 50, 46, () => { two(k => { eye(x, k * 12.5, 2, 5.6); cheek(x, k * 20, 11, 4.3); }); smile(x, 12, 4); }); } },
    shark: { name: "Shark", c: "#7FA3BC", lo: "#3C5A7A", custom(x) {
        paint(x, soft([[62, 92], [80, 98], [92, 84], [97, 94], [90, 100], [98, 110], [82, 108], [62, 106]]), "#7FA3BC", [60, 84, 38, 26], { n: 14 });
        paint(x, soft([[40, 26], [46, 8], [60, 2], [60, 16], [66, 28]]), "#6A90AC", [40, 4, 26, 24], { n: 10 });
        two(k => paint(x, soft([[50 + k * 26, 62], [50 + k * 44, 70], [50 + k * 46, 86], [50 + k * 36, 84], [50 + k * 24, 80]]), "#6A90AC", [50 + k * 35 - 11, 62, 22, 24], { n: 10 }));
        const p = fur(50, 63, 31, 45, [], 0.1, 2.2); paint(x, p, "#7FA3BC", [18, 18, 64, 92], { n: 70, lo: "#3C5A7A" }); x.save(); x.clip(p); paint(x, oval(50, 90, 23, 33), "#F6F3EA", [27, 57, 46, 60], { n: 14, deep: 0.3 }); x.restore();
        two(k => { for (let i = 0; i < 3; i++) line(x, fade("#2F4A64", 0.6), 0.9, 50 + k * (27 - i * 0.6), 62 + i * 3.4, 50 + k * (25 - i * 0.6), 64 + i * 3.4, 50 + k * (26 - i * 0.6), 67 + i * 3.4); paint(x, oval(50 + k * 13, 107, 9, 5), "#6A90AC", [50 + k * 13 - 9, 102, 18, 10], { n: 4 }); }); },
      face(x) { place(x, 50, 45, () => { two(k => { eye(x, k * 14, 0, 5.4); cheek(x, k * 21, 10); }); const m = soft([[-13, 8], [0, 11], [13, 8], [10, 20], [0, 23], [-10, 20]]); flat(x, m, "#A8303C"); x.save(); x.clip(m); flat(x, oval(0, 22, 7, 4), "#F2808A"); for (let i = -3; i <= 3; i++) flat(x, new Path2D(`M${i * 3.6 - 1.7},7 L${i * 3.6},13.4 L${i * 3.6 + 1.7},7 Z`), "#FFFFFF"); x.restore(); two(k => flat(x, oval(k * 2.4, 2.5, 0.7, 0.9), "#3C5A7A")); }); } },
    whale: { name: "Whale", c: "#6FA8D6", fit: 0.88, shift: -54, custom(x) {
        tube(x, "M42,34 C42,22 34,16 28,22", 4.4, "#A9DDF2"); tube(x, "M42,34 C42,20 50,14 56,20", 4.4, "#A9DDF2"); for (const [u, v, r] of [[24, 29, 2.4], [60, 27, 2.4], [42, 12, 2.6]]) paint(x, oval(u, v, r, r * 1.2), "#A9DDF2", [u - r, v - r, r * 2, r * 2.4], { n: 0 });
        paint(x, soft([[70, 74], [82, 66], [84, 54], [76, 46], [74, 36], [86, 40], [90, 48], [94, 40], [104, 36], [102, 48], [94, 56], [94, 74], [80, 92]]), "#6FA8D6", [70, 38, 30, 52], { n: 26 });
        const p = fur(45, 72, 39, 34, [], 0.06, 2.25); paint(x, p, "#6FA8D6", [5, 38, 80, 68], { n: 70 }); x.save(); x.clip(p); paint(x, oval(42, 101, 40, 20), "#F3F1E6", [2, 82, 80, 30], { n: 10, deep: 0.25 }); for (let i = 0; i < 6; i++) line(x, fade("#7C98B4", 0.6), 0.8, 18 + i * 10, 88, 17 + i * 10.4, 96, 20 + i * 9.6, 106); x.restore();
        paint(x, soft([[58, 86], [72, 88], [78, 102], [66, 104], [56, 96]]), "#5A93C4", [56, 86, 22, 18], { n: 10 }); },
      face(x) { place(x, 38, 66, () => { two(k => { eye(x, k * 15, 0, 5.4); cheek(x, k * 22, 9.5, 4.2); }); smile(x, 9, 5); }); } },
    fish: { name: "Fish", c: "#F59A4A", fit: 0.93, shift: -52, custom(x) {
        paint(x, soft([[70, 62], [82, 46], [99, 38], [95, 58], [90, 64], [96, 72], [99, 92], [82, 84], [70, 72]]), "#F2803A", [70, 40, 28, 50], { n: 24 }); paint(x, soft([[30, 40], [36, 20], [54, 14], [66, 26], [68, 44]]), "#F2803A", [30, 16, 38, 28], { n: 18 }); paint(x, soft([[40, 92], [42, 108], [56, 110], [62, 94]]), "#F2803A", [40, 92, 22, 18], { n: 8 });
        const p = fur(44, 66, 37, 33, [], 0, 2.15); paint(x, p, "#F59A4A", [7, 33, 74, 66], { n: 60 }); x.save(); x.clip(p); for (const u of [57, 74]) { line(x, "#4A3A48", 9.4, u, 28, u + 7, 66, u, 104); line(x, "#FFFAF0", 7.4, u, 28, u + 7, 66, u, 104); } x.restore();
        paint(x, soft([[50, 72], [62, 66], [70, 74], [66, 86], [54, 84]]), "#F2803A", [50, 68, 20, 18], { n: 8 }); for (let i = 0; i < 4; i++) { line(x, fade("#8E3A18", 0.4), 0.7, 74 + i, 64 + i * 2, 94, 50 + i * 11); line(x, fade("#8E3A18", 0.4), 0.7, 42 + i * 7, 32, 42 + i * 6, 21); } },
      face(x) { place(x, 31, 64, () => { two(k => { eye(x, k * 11, -2, 5.4); cheek(x, k * 16, 8.5, 4); }); smile(x, 9, 4); }); } },
    crab: { name: "Crab", c: "#EE6A52", custom(x) {
        two(k => { for (const [a, b, c, d] of [[22, 82, 42, 88], [20, 88, 38, 100], [16, 94, 28, 108]]) tube(x, `M${50 + k * a},${b} Q${50 + k * (c - 3)},${b - 2} ${50 + k * c},${d}`, 5.4, "#E05A46"); tube(x, `M${50 + k * 24},74 Q${50 + k * 42},70 ${50 + k * 37},52`, 7.5, "#E05A46");
          const q = soft([[50 + k * 30, 52], [50 + k * 25, 36], [50 + k * 32, 22], [50 + k * 37, 25], [50 + k * 35, 37], [50 + k * 42, 27], [50 + k * 48, 32], [50 + k * 47, 46], [50 + k * 40, 55]]); paint(x, q, "#EE6A52", [50 + k * 36 - 12, 22, 24, 33], { n: 14 }); tube(x, `M${50 + k * 10},60 L${50 + k * 11},46`, 5, "#E05A46"); paint(x, oval(50 + k * 11, 42, 8, 8.4), "#EE6A52", [50 + k * 11 - 8, 34, 16, 17], { n: 0 }); });
        const p = fur(50, 78, 31, 23, [], -0.05, 2.3); paint(x, p, "#EE6A52", [19, 55, 62, 46], { n: 56 }); x.save(); x.clip(p); paint(x, oval(50, 104, 26, 13), "#FFD9B8", [24, 90, 52, 20], { n: 6, deep: 0.2 }); x.restore(); for (const [u, v, r] of [[34, 64, 2], [41, 61, 1.5], [66, 64, 2], [59, 61.4, 1.4]]) flat(x, oval(u, v, r, r * 0.8), "#FFC9A0", 0.8); },
      face(x) { two(k => { eye(x, 50 + k * 11, 42, 5.8); cheek(x, 50 + k * 17, 78, 4.4); }); place(x, 50, 78, () => { const m = soft([[-7, 0], [0, 1.6], [7, 0], [5, 7], [0, 8.6], [-5, 7]]); flat(x, m, "#8E2A30"); x.save(); x.clip(m); flat(x, oval(0, 8, 4, 2.6), "#F48A90"); x.restore(); }); } },
  };
  const find = id => SAND[id] || LIST[id];
  function fillTeeth(x) { flat(x, soft([[-2, 11], [2, 11], [2, 15], [-2, 15]]), "#FFFFFF"); line(x, fade("#B98A80", 0.6), 0.3, 0, 11.5, 0, 14.6); }

  // ------------------------------------------------ bodies
  function tail(x, a, by) {
    const c = a.c;
    if (a.tail === "curl") { const p = new Path2D(); p.moveTo(62, by + 14); p.bezierCurveTo(84, by + 16, 86, by - 2, 78, by - 9); x.lineCap = "round"; x.lineWidth = 6.4; x.strokeStyle = mix(c, "#6B2E1E", 0.3); x.stroke(p); x.lineWidth = 4.6; x.strokeStyle = c; x.stroke(p); }
    if (a.tail === "tuft") { line(x, a.c, 3.4, 62, by + 14, 84, by + 15, 82, by - 1); paint(x, fur(82, by - 4, 5, 6, [[270, 4, 10, 24], [235, 3, 0, 20], [305, 3, 0, 20]]), a.ear, [76, by - 11, 12, 14], { n: 12 }); }
    if (a.tail === "shell") { const p = oval(50, by - 1, 30, 25); paint(x, p, a.ear, [20, by - 26, 60, 50], { n: 50 }); x.save(); x.clip(p); for (const k of [-1, 1]) { line(x, fade("#5A3A1E", 0.7), 1.1, 50 + k * 18, by - 22, 50 + k * 21, by, 50 + k * 17, by + 22); for (const d of [-13, 1, 14]) line(x, fade("#5A3A1E", 0.7), 1.1, 50 + k * 19, by + d, 50 + k * 31, by + d + 1); } x.lineWidth = 3; x.strokeStyle = fade("#E9C98A", 0.8); x.stroke(p); x.restore(); }
    if (a.tail === "puff") paint(x, fur(68, by + 12, 7, 6.5, [[0, 2, 8, 20], [40, 2, 8, 20], [-40, 2, 8, 20]]), "#FFFBF3", [61, by + 5, 14, 14], { n: 8, deep: 0.3 });
    if (a.tail === "stub") paint(x, soft([[60, by + 12], [72, by + 4], [80, by - 4], [82, by + 2], [74, by + 14], [64, by + 18]]), c, [60, by - 4, 22, 22], { n: 10 });
    if (a.tail === "bushy" || a.tail === "ringed") {
      const p = soft([[58, by + 16], [72, by + 20], [86, by + 12], [92, by - 4], [87, by - 20], [81, by - 23], [76, by - 12], [72, by + 2], [62, by + 8]]); paint(x, p, c, [60, by - 22, 32, 42], { n: 46 });
      x.save(); x.clip(p); if (a.tail === "bushy") paint(x, fur(85, by - 19, 13, 11, [[70, 4, 0, 20], [100, 4, 0, 20], [130, 4, 0, 20]]), a.tailTip, [72, by - 30, 26, 24], { n: 8, deep: 0.25 });
      else for (const [u, v, t] of [[83, by - 17, 15], [83, by - 6, 15], [80, by + 5, 35], [71, by + 13, 65]]) flat(x, oval(u, v, 13, 2.7, t), a.ring, 0.9); x.restore();
    }
  }
  function body(x, a, hy) {
    const by = Math.min(hy + 36, 91), c = a.body || a.c, limb = a.limb || a.c, o = { lo: a.lo }; tail(x, a, by);
    const side = a.smooth ? [] : [[10, 2, 8], [30, 2.4, 8], [170, 2, -8], [150, 2.4, -8]];
    const p = fur(50, by, 17.5, 19, side, 0.12); paint(x, p, c, [31, by - 19, 38, 38], o);
    x.save(); x.clip(p); paint(x, fur(50, by + 3, 11.5, 15, a.smooth ? [] : [[200, 2, 6], [340, 2, -6], [180, 2, 6], [0, 2, -6]]), a.belly, [38, by - 12, 24, 30], { n: 12, deep: 0.4 });
    if (a.chest) for (let i = 0; i < 9; i++) line(x, fade("#8A5A34", 0.6), 0.7, 42 + (i % 3) * 6, by - 2 + Math.floor(i / 3) * 5, 44 + (i % 3) * 6, by + 1 + Math.floor(i / 3) * 5, 46 + (i % 3) * 6, by - 2 + Math.floor(i / 3) * 5);
    if (a.spots) two(k => { for (const [u, v] of [[15, -4], [13, 2], [16, 6]]) flat(x, oval(50 + k * u, by + v, 1.2, 1), "#FFF3DC"); });
    glow(x, 50, by - 17, 21, "#3A1A12", 0.5); x.restore();
    two(k => { // feet, then arms
      const f = a.feet || limb; paint(x, oval(50 + k * 13, by + 16, 8.2, 5.6, k * 14), f, [50 + k * 13 - 8, by + 10, 16, 12], { n: 8 });
      if (!a.feet && !a.claws) { flat(x, oval(50 + k * 14, by + 17, 3, 2.2), mix(f, "#F4A08A", 0.55), 0.85); for (const d of [-3, 0, 3]) flat(x, oval(50 + k * 14 + d, by + 13.6, 1, 0.9), mix(f, "#F4A08A", 0.55), 0.85); }
      if (a.wings) paint(x, soft([[50 + k * 14, by - 13], [50 + k * 24, by - 4], [50 + k * 27, by + 9], [50 + k * 20, by + 7], [50 + k * 15, by + 2]]), c, [50 + k * 20 - 7, by - 13, 14, 23], { n: 14, ...o });
      else { const hold = a.prop && a.prop !== "scarf" && a.prop !== "orange", pts = hold ? [[16, -11], [20, 0], [14, 8], [3, 6], [3, 0], [10, -2], [10, -10]] : [[15, -12], [18, 0], [14, 13], [8, 15], [4, 11], [7, 0], [9, -10]];
        const q = soft(pts.map(([u, v]) => [50 + k * u, by + v])); x.save(); x.translate(0, 0.8); flat(x, q, "#3A1A12", 0.22); x.restore(); paint(x, q, limb, [50 + k * 11 - 8, by - 12, 16, 27], { n: 14, ...o });
        if (!hold) for (const d of [-1.4, 1.2]) a.claws ? line(x, "#FFF3D6", 1.1, 50 + k * 9.5 + d * 1.5, by + 11.5, 50 + k * 9.5 + d * 1.6, by + 14.6) : line(x, fade("#3A1A12", 0.4), 0.45, 50 + k * 9.5 + d, by + 11, 50 + k * 9.5 + d, by + 13); }
    });
  }
  function prop(x, a, hy) {
    const by = Math.min(hy + 36, 91);
    if (a.prop === "bamboo") { line(x, "#4F8A3C", 2.6, 42, by + 12, 62, by - 9); line(x, "#8CC05A", 1.2, 42, by + 11.4, 62, by - 9.6); leaf(x, 60, by - 7, 11, 3, 70, "#6FA84A"); leaf(x, 62, by - 9, 11, 3, 20, "#86BC56"); leaf(x, 45, by + 9, 8, 2.6, -100, "#6FA84A"); }
    if (a.prop === "berry") { paint(x, soft([[44, by + 1], [50, by - 2], [56, by + 1], [55, by + 9], [50, by + 13], [45, by + 9]]), "#DE4038", [44, by - 1, 12, 14], { n: 0 }); for (const [u, v] of [[47.5, 3], [52, 3], [50, 6.5], [47.5, 8]]) flat(x, oval(u, by + v, 0.5, 0.7), "#FFE0A0"); for (const t of [-55, 0, 55]) leaf(x, 50, by + 1, 5, 2, t, "#5E9A44"); }
    if (a.prop === "shell") { paint(x, soft([[43, by + 8], [42, by + 1], [50, by - 4], [58, by + 1], [57, by + 8], [50, by + 11]]), "#F7B79C", [42, by - 3, 16, 14], { n: 0 }); for (const d of [-4.5, -2, 0, 2, 4.5]) line(x, fade("#C96A50", 0.6), 0.5, 50, by + 9, 50 + d * 1.2, by + Math.abs(d) * 0.4 - 0.6); }
  }
  function head(x, a, part) {
    const rx = a.rx || 29, ry = a.ry || 24.5, [kind, ...opt] = a.ears || [], ears = () => kind && EARS[kind](x, a, opt);
    if (part === "ears") { ears(); return; }
    if (!a.earsOver) ears();
    const p = fur(0, 0, rx, ry, a.tufts || (a.smooth ? [[264, 4, 10], [277, 4.5, 10]] : HEADFUR), 0.06, a.sq || 2.15);
    paint(x, p, a.c, [-rx, -ry, rx * 2, ry * 2], { n: a.smooth ? 24 : 90, lo: a.lo, deep: 0.5 });
    if (a.mask) { x.save(); x.clip(p); a.mask(x); x.restore(); }
    if (a.over) a.over(x);
    a.face(x); if (a.earsOver) ears();
    if (a.flower) { const [u, v] = a.flower, k = Math.sign(u); leaf(x, u, v, 10, 3, k * 72, "#8DB84E"); flower(x, u, v, 7.2, "#FFFDF4", 12); }
    if (a.prop === "orange") { paint(x, oval(0, -ry - 4.5, 7, 6.2), "#F5962E", [-7, -ry - 11, 14, 13], { n: 0 }); for (let i = 0; i < 6; i++) flat(x, oval(-3 + i * 1.3, -ry - 5 + (i % 3) * 1.6, 0.35, 0.35), "#C9651A"); leaf(x, 0, -ry - 10, 7, 2.6, 62, "#5E9A44"); }
  }
  /** paper grain and loose brush marks over everything */
  let speck = null;
  function grain(x, seed) {
    const r = dice(seed + 40);
    for (let i = 0; i < 70; i++) { const px = r() * 100, py = r() * 120, l = 5 + r() * 12; line(x, r() < 0.6 ? "rgba(255,250,225,0.045)" : "rgba(40,30,40,0.018)", 1.5 + r() * 3, px, py, px + l * 0.5, py - 1, px + l, py - l * 0.25); }
    if (!speck) { const c = speck = document.createElement("canvas"); c.width = c.height = 160; const q = c.getContext("2d"), d = q.createImageData(160, 160);
      for (let i = 0; i < d.data.length; i += 4) { const v = r() < 0.5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() ** 3 * 24; } q.putImageData(d, 0, 0); }
    x.save(); x.scale(0.2, 0.2); x.fillStyle = x.createPattern(speck, "repeat"); x.fillRect(0, 0, 500, 600); x.restore();
  }
  function onHead(x, a, f) { const hy = a.hy || 53; x.save(); x.translate(50, hy); x.rotate(deg(a.tilt || 0)); f(); x.restore(); }

  const fitted = (x, a, f) => { const k = a.fit || 1; x.save(); x.translate(50, 104); x.scale(k, k); x.translate(a.shift || -50, -104); f(); x.restore(); };
  /** just the animal, no scene */
  function figure(x, a) {
    if (a.custom) { fitted(x, a, () => { a.custom(x); a.face(x); }); return; }
    const hy = a.hy || 53; body(x, a, hy); prop(x, a, hy);
    if (a.prop === "scarf") { paint(x, soft([[30, hy + 19], [50, hy + 25], [70, hy + 19], [71, hy + 26], [50, hy + 33], [29, hy + 26]]), "#E4573F", [29, hy + 18, 42, 15], { n: 20 }); paint(x, soft([[58, hy + 26], [66, hy + 24], [68, hy + 42], [60, hy + 43]]), "#E4573F", [58, hy + 25, 10, 18], { n: 8 }); }
    if (a.collar) { paint(x, soft([[34, hy + 20], [50, hy + 25], [66, hy + 20], [66, hy + 24], [50, hy + 30], [34, hy + 24]]), a.collar, [34, hy + 19, 32, 11], { n: 8 }); paint(x, oval(50, hy + 30, 3, 3), "#F7C548", [47, hy + 27, 6, 6], { n: 0 }); }
    if (a.chin) paint(x, fur(50, hy + 25, 12, 6, [[60, 3, 6, 20], [90, 3.5, 6, 20], [120, 3, 6, 20]]), a.chin, [38, hy + 19, 24, 14], { n: 6, deep: 0.25 });
    onHead(x, a, () => head(x, a));
  }
  return {
    LIST, SAND,
    /** the whole page; x is already scaled so the page is 100 x 120 */
    draw(x, id) { const a = LIST[id], seed = Object.keys(LIST).indexOf(id) * 17 + 3; back(x, a, seed); ground(x, a, seed); glow(x, 50, 108, 30, "#1A2A20", 0.35); figure(x, a); front(x, a, seed); grain(x, seed); },
    figure(x, id, shapeOnly) { plain = !!shapeOnly; figure(x, find(id)); plain = false; },
    /** eyes, cheeks, nose and smile by themselves */
    face(x, id) { const a = find(id); rosy = true; a.custom ? fitted(x, a, () => a.face(x)) : onHead(x, a, () => a.face(x)); rosy = false; },
    /** a quiet beach for the sand animals to sit on */
    beach(x) {
      const r = dice(77), g = x.createLinearGradient(0, 0, 0, 84); g.addColorStop(0, "#F9D9B8"); g.addColorStop(0.6, "#F8C9B4"); g.addColorStop(1, "#F3B7A8"); x.fillStyle = g; x.fillRect(-1, -1, 102, 122);
      glow(x, 50, 50, 60, "#FFF6DC", 0.85); for (const [u, v, s] of [[16, 16, 9], [82, 11, 11], [92, 30, 7]]) { for (const [d, e, q] of [[-0.8, 0.1, 0.6], [0, -0.25, 0.85], [0.85, 0.1, 0.55]]) flat(x, oval(u + d * s, v + e * s, s * q, s * q * 0.62), "#FFF8EC", 0.75); }
      x.fillStyle = "#8CC7CC"; x.fillRect(-1, 80, 102, 20); x.fillStyle = "#6FB3BF"; x.fillRect(-1, 80, 102, 3); for (let i = 0; i < 12; i++) { const u = r() * 95, v = 83 + r() * 10; line(x, "rgba(255,255,255,0.5)", 0.6, u, v, u + 4, v - 0.8, u + 8, v); }
      paint(x, oval(50, 116, 78, 21), "#F0CF98", [-20, 95, 140, 40], { hi: "#FFF0C8", lo: "#B98050", n: 120 }); line(x, "rgba(255,255,255,0.75)", 1.4, -4, 99.5, 50, 91.5, 104, 99.5);
      for (const k of [-1, 1]) for (let i = 0; i < 5; i++) leaf(x, 50 + k * 55, 2 + i * 3, 34 - i * 2, 5, k * (-62 - i * 17), mix("#6FA878", "#3F7F6C", r()));
      flat(x, oval(13, 110, 4.6, 1.2), "#9A6A48", 0.3); x.save(); x.translate(13, 107); for (let i = 0; i < 5; i++) { x.rotate(TAU / 5); flat(x, soft([[-1.7, 0], [-0.9, -4.4], [0, -5.6], [0.9, -4.4], [1.7, 0]]), "#EE7F5E"); } flat(x, oval(0, 0, 1.7, 1.7), "#F59A78"); x.restore();
      paint(x, soft([[82, 112], [81, 106], [87, 102], [93, 106], [92, 112], [87, 114]]), "#F4B9B0", [81, 102, 12, 12], { n: 0 }); for (const d of [-3.4, -1.2, 1.2, 3.4]) line(x, "rgba(170,90,90,0.5)", 0.5, 87, 112.6, 87 + d, 105 + Math.abs(d) * 0.3); grain(x, 77);
    },
    ears(x, id) { const a = LIST[id]; onHead(x, a, () => head(x, a, "ears")); },
    /** where a spot on the face lands on the page */
    spot(id, u, v) { const a = LIST[id], t = deg(a.tilt || 0); return [50 + u * Math.cos(t) - v * Math.sin(t), (a.hy || 53) + u * Math.sin(t) + v * Math.cos(t)]; },
  };
})();
