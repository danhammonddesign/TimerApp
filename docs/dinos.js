// Dino Stomp coloring pages: cartoon dinosaurs with bold outlines in busy scenes, drawn in code on a page 100 wide and 120 tall.
// Every shape belongs to a group ("body", "sky", ...). The crayon colors in one group at a time.
const Dinos = (() => {
  const INK = "#1D1A18", PAPER = "#FFFDF6", TAU = Math.PI * 2;
  let x, mode, ids, current, LW = 0.55;
  const names = [], tint = {};
  // ------------------------------------------------ pens
  function G(name, main) { current = name; if (!names.includes(name)) names.push(name); if (main) tint[name] = main; }
  const idColor = name => `rgb(${(names.indexOf(name) + 1) * 8},0,0)`;
  const asPath = p => typeof p === "string" ? new Path2D(p) : p;
  /** a closed shape: filled (paper white until it's colored in) and outlined */
  function S(p, color, lw = LW) {
    p = asPath(p);
    if (mode === "id") { x.fillStyle = idColor(current); x.fill(p); if (lw) { x.strokeStyle = x.fillStyle; x.lineWidth = lw * 0.5; x.stroke(p); } return; }
    if (!tint[current]) tint[current] = color;
    x.fillStyle = mode === "line" ? PAPER : color; x.fill(p);
    if (lw) { x.strokeStyle = INK; x.lineWidth = lw; x.lineJoin = x.lineCap = "round"; x.stroke(p); }
  }
  const L = (p, lw = LW * 0.8) => { if (mode === "id") return; x.strokeStyle = INK; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.stroke(asPath(p)); };
  /** printed on the page: looks the same before and after coloring */
  const raw = (p, c) => { if (mode !== "id") { x.fillStyle = c; x.fill(asPath(p)); } };
  const el = (cx, cy, rx, ry = rx, turn = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, turn * Math.PI / 180, 0, TAU); return p; };
  function at(dx, dy, scale, turn, f, flip = 1) { const was = LW; x.save(); x.translate(dx, dy); x.rotate(turn * Math.PI / 180); x.scale(scale * flip, scale); LW = was / scale; f(); LW = was; x.restore(); }
  const inside = (p, f) => { x.save(); x.clip(asPath(p)); f(); x.restore(); };

  // ------------------------------------------------ dinosaur bits
  function eye(cx, cy, r, look = 1) {
    raw(el(cx, cy, r, r * 1.08), "#FFFFFF"); L(el(cx, cy, r, r * 1.08), LW * 1.15);
    x.save(); x.clip(el(cx, cy, r, r * 1.08));
    raw(el(cx + look * r * 0.14, cy + r * 0.04, r * 0.88, r * 0.98), "#9A4E1C"); raw(el(cx + look * r * 0.26, cy, r * 0.72, r * 0.86), "#120D0C"); x.restore();
    raw(el(cx + look * r * 0.08, cy - r * 0.38, r * 0.3), "#FFFFFF"); raw(el(cx + look * r * 0.42, cy + r * 0.42, r * 0.14), "#FFFFFF");
  }
  const brow = (cx, cy, r) => L(`M${cx - r * 1.05},${cy - r * 1.15} Q${cx},${cy - r * 2} ${cx + r * 1.1},${cy - r * 1.1}`, LW * 1.1);
  const claws = (list, y, r = 2.4) => { for (const c of list) S(el(c, y, r * 0.95, r), "#FFFFFF"); };
  const spots = (list, c) => { for (const [a, b, r, ry, t] of list) S(el(a, b, r, ry || r * 1.25, t || 0), c, LW * 0.8); };
  const nostril = (a, b) => raw(el(a, b, 0.85, 1.25, 18), INK);
  /** open smiling mouth with a tongue and little teeth */
  function grin(shape, tongue, teeth = []) { G("mouth", "#D9303C"); S(shape, "#C9242F"); inside(shape, () => S(tongue, "#FF7686")); L(shape, LW * 1.1); for (const [a, b, w = 1.7, h = 3.6] of teeth) { const p = `M${a - w},${b - 0.3} L${a + 0.1},${b + h} L${a + w},${b - 0.1} Z`; raw(p, "#FFFFFF"); L(p); } }
  /** stubby leg with toenails */
  function leg(a, top, w, foot, c, far) { const f = foot, s = w / 2, p = `M${a - s},${top + 3} C${a - s * 1.25},${(top + f) / 2} ${a - s * 0.8},${f - 6} ${a - s},${f - 1} Q${a - s},${f + 1.4} ${a},${f + 1.4} L${a + s * 1.1},${f + 1.4} Q${a + s * 1.5},${f - 1.5} ${a + s * 0.95},${f - 5} C${a + s * 0.9},${(top + f) / 2} ${a + s * 1.2},${(top + f) / 2} ${a + s},${top + 3}`; S(p + ` Q${a},${top - 5} ${a - s},${top + 3} Z`, c, 0); L(p, LW);
    if (!far || far) claws([a - s * 0.5, a + s * 0.22, a + s * 0.92], f + 0.2, w * 0.16); }

  // ------------------------------------------------ plants and scenery
  const PALM = "M0,0 C.2,-.24 .62,-.34 1,.1 L.86,.1 L.84,.25 L.68,.08 L.62,.24 L.48,.04 L.4,.19 L.28,.02 L.2,.11 Z";
  function palm(a, foot, h, lean, size, leafC, trunkC, g) {
    const n = Math.round(h / 7); G(g + "Trunk", trunkC);
    for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, cx = t => a + lean * t * t, w = t => size * (0.19 - t * 0.07), y = t => foot - h * t;
      S(`M${cx(u) - w(u)},${y(u)} L${cx(v) - w(v) * 1.22},${y(v)} Q${cx(v)},${y(v) - 1.6} ${cx(v) + w(v) * 1.22},${y(v)} L${cx(u) + w(u)},${y(u)} Q${cx(u)},${y(u) + 1.5} ${cx(u) - w(u)},${y(u)} Z`, trunkC); }
    G(g + "Leaves", leafC);
    for (const [t, k, fl] of [[-62, 0.85, 1], [-118, 0.8, -1], [-18, 1, 1], [-162, 1, -1], [28, 1, 1], [152, 1, -1]]) at(a + lean, foot - h, size * k, fl > 0 ? t : t + 180, () => { S(PALM, leafC); L("M.04,-.01 Q.5,-.2 .9,.06"); }, fl);
  }
  /** round bubbly bush, like a cloud */
  function bubble(cx, cy, rx, ry, n, off = 0) { const p = new Path2D(), pt = i => { const t = (i + off) / n * TAU; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; }; p.moveTo(...pt(0)); for (let i = 0; i < n; i++) { const b = pt(i + 1), t = (i + 0.5 + off) / n * TAU, k = 1 + 2.4 / n; p.quadraticCurveTo(cx + Math.cos(t) * rx * k * 1.12, cy + Math.sin(t) * ry * k * 1.12, ...b); } p.closePath(); return p; }
  const curls = (cx, cy, r) => { L(`M${cx - r * 0.5},${cy} q${r * 0.25},${-r * 0.4} ${r * 0.5},0`); L(`M${cx + r * 0.1},${cy + r * 0.45} q${r * 0.25},${-r * 0.35} ${r * 0.45},0`); };
  function bush(cx, cy, rx, ry, c, n = 9) { S(bubble(cx, cy, rx, ry, n, 0.3), c); curls(cx - rx * 0.2, cy - ry * 0.3, rx * 0.55); }
  function fern(a, b, len, turn, c, n = 6) { at(a, b, len, turn, () => { L("M0,0 Q.03,-.5 0,-1", LW * 1.2); for (let i = 0; i < n; i++) { const t = 0.12 + i / n * 0.8, s = 0.34 * (1 - t * 0.55); for (const k of [-1, 1]) at(0.01, -t, s, k * 58, () => S("M0,0 C-.3,-.4 -.2,-.8 0,-1 C.2,-.8 .3,-.4 0,0 Z", c)); } at(0, -0.92, 0.2, 0, () => S("M0,0 C-.3,-.4 -.2,-.8 0,-1 C.2,-.8 .3,-.4 0,0 Z", c)); }); }
  function blade(a, b, len, turn, c, fat = 0.3) { at(a, b, len, turn, () => { S(`M0,0 C${-fat},-.35 ${-fat * 0.8},-.75 0,-1 C${fat * 0.8},-.75 ${fat},-.35 0,0 Z`, c); L("M0,0 L0,-.84"); L("M0,-.3 L.1,-.44 M0,-.3 L-.1,-.44 M0,-.52 L.09,-.65 M0,-.52 L-.09,-.65"); }); }
  function monstera(a, b, s, turn, c) { at(a, b, s, turn, () => { S("M0,0 C-.2,.14 -.5,.04 -.6,-.16 L-.34,-.24 L-.66,-.32 C-.68,-.46 -.62,-.58 -.54,-.66 L-.3,-.5 L-.42,-.8 C-.3,-.94 -.14,-1.02 0,-1.08 C.14,-1.02 .3,-.94 .42,-.8 L.3,-.5 L.54,-.66 C.62,-.58 .68,-.46 .66,-.32 L.34,-.24 L.6,-.16 C.5,.04 .2,.14 0,0 Z", c); L("M0,.05 L0,-.94 M0,-.2 L-.3,-.1 M0,-.2 L.3,-.1 M0,-.45 L-.24,-.4 M0,-.45 L.24,-.4 M0,-.68 L-.2,-.72 M0,-.68 L.2,-.72"); }); }
  function bloom(a, b, s, c, turn = 0) { at(a, b, s, turn, () => { for (let i = 0; i < 5; i++) at(0, 0, 1, i * 72, () => { S("M0,0 C-.34,-.2 -.46,-.62 -.26,-.9 Q-.14,-.84 0,-.98 Q.14,-.84 .26,-.9 C.46,-.62 .34,-.2 0,0 Z", c); L("M0,-.25 L0,-.62 M-.06,-.3 L-.14,-.56 M.06,-.3 L.14,-.56"); }); S(el(0, 0, 0.19), "#FFD23F"); }); }
  function daisy(a, b, s, c) { at(a, b, s, 0, () => { for (let i = 0; i < 6; i++) at(0, 0, 1, i * 60, () => S(el(0, -0.6, 0.3, 0.42), c)); S(el(0, 0, 0.3), "#FFD23F"); }); }
  const rock = (a, b, s, c = "#C98B57") => { S(`M${a - s},${b} C${a - s},${b - s * 0.8} ${a - s * 0.2},${b - s} ${a + s * 0.4},${b - s * 0.75} C${a + s},${b - s * 0.5} ${a + s * 1.15},${b} ${a + s * 0.8},${b + s * 0.12} Q${a},${b + s * 0.25} ${a - s},${b} Z`, c); L(`M${a - s * 0.3},${b - s * 0.4} q${s * 0.25},${-s * 0.2} ${s * 0.5},0`); };
  const cloud = (a, b, s) => { S(`M${a - s},${b} C${a - s * 1.5},${b} ${a - s * 1.4},${b - s * 0.7} ${a - s * 0.8},${b - s * 0.55} C${a - s * 0.7},${b - s * 1.1} ${a + s * 0.1},${b - s * 1.15} ${a + s * 0.25},${b - s * 0.65} C${a + s * 0.8},${b - s * 0.95} ${a + s * 1.2},${b - s * 0.5} ${a + s},${b - s * 0.3} C${a + s * 1.4},${b - s * 0.2} ${a + s * 1.3},${b} ${a + s},${b} Z`, "#FFFFFF"); };
  function tree(k, leafC, trunkC) { at(k < 0 ? 0 : 100, 0, 1, 0, () => {
    G("tree", trunkC); S("M-4,106 C4,92 3,60 -2,26 L10,20 C12,34 15,42 17,44 C24,38 32,30 37,18 L41,20 C39,32 30,44 19,54 C17,72 19,92 27,104 C16,108 4,108 -4,106 Z", trunkC);
    L("M6,48 C8,62 8,76 6,90 M12,60 C12,74 13,84 16,94 M4,66 c3,-3 6,1 3,5 c-3,3 -6,-2 -3,-5 M24,42 q4,-4 7,-9");
    G("treetop", leafC); bush(4, 12, 20, 15, leafC, 10); bush(36, 9, 19, 12, leafC, 10); }, -k); }
  function vine(a, b, c, d, col) { G("treetop", col); L(`M${a},${b} Q${(a + c) / 2},${Math.max(b, d) + 14} ${c},${d}`, LW * 3.4); if (mode !== "id") { x.strokeStyle = mode === "line" ? PAPER : col; x.lineWidth = LW * 1.7; x.lineCap = "round"; x.stroke(asPath(`M${a},${b} Q${(a + c) / 2},${Math.max(b, d) + 14} ${c},${d}`)); } else { x.strokeStyle = idColor(current); x.lineWidth = LW * 3; x.stroke(asPath(`M${a},${b} Q${(a + c) / 2},${Math.max(b, d) + 14} ${c},${d}`)); } }
  function ground(y, c, pebble = "#C98B57") { G("ground", c); S(`M-3,${y + 3} C14,${y - 2} 30,${y + 1} 50,${y} C70,${y - 1} 86,${y + 2} 103,${y - 1} L103,123 L-3,123 Z`, c);
    L(`M18,${y + 21} q8,-1.5 15,0 M44,${y + 26} q7,-2 14,0 t9,0 M68,${y + 20} q7,-1.5 13,.5 M30,${y + 31} q5,-1.5 9,0`); for (const [a, b, s] of [[14, 14, 3], [85, 13, 2.6], [60, 27, 1.8], [24, 26, 2], [78, 27, 2.3], [39, 20, 1.2]]) S(el(a, y + b, s * 1.3, s * 0.8), pebble); }
  const ridge = (y, c, g, bumps) => { G(g, c); let p = `M-4,${y}`; const n = bumps, w = 108 / n; for (let i = 0; i < n; i++) p += ` q${w * 0.1},${-w * (0.62 + (i * 7 % 5) * 0.09)} ${w * 0.5},${-w * 0.5} q${w * 0.45},${-w * 0.1} ${w * 0.5},${w * 0.5}`; S(p + " L104,124 L-4,124 Z", c); for (let i = 0; i < n; i += 2) curls(w * (i + 0.3), y + 2, w * 0.4); };
  const sky = c => { G("sky", c); S("M-3,-3 H103 V123 H-3 Z", c, 0); };
  const birds = (a, b) => L(`M${a},${b} q1.6,-2 3,0 q1.6,-2 3,0 M${a + 8},${b + 4} q1.3,-1.6 2.4,0 q1.3,-1.6 2.4,0`);
  /** plants peeking in along the bottom: a = left side, b = right side */
  function plants(c1, c2, c3, f1, f2) {
    G("leafL", c1); monstera(8, 99, 21, -18, c1); fern(2, 120, 27, 28, c1);
    G("leafR", c2); blade(97, 104, 25, 10, c2); blade(101, 106, 24, -24, c2); fern(98, 121, 25, -26, c2);
    G("bushes", c3); bush(28, 122, 13, 6, c3, 9); bush(73, 123, 12, 6, c3, 9); for (const t of [-40, -14, 14, 40]) blade(52, 124, 10, t, c3, 0.22);
    G("flowers", f1); bloom(10, 113, 8.5, f1, 10); bloom(90, 112, 8, f2, -12); daisy(20, 104, 2.6, f2); daisy(81, 105, 2.5, f1);
  }

  // ------------------------------------------------ the dinosaurs (all stand on y = 104 or so)
  const LIST = {
    trex: { name: "T. rex", scene() {
        sky("#DDE65A"); ridge(70, "#9ED36A", "far", 4); ridge(84, "#49B7A4", "mid", 6); tree(-1, "#3F9E4A", "#B5633A"); vine(-2, 24, 30, 16, "#6DB144"); palm(88, 92, 62, -5, 34, "#A8CE2E", "#BC6A3E", "palm"); birds(50, 10); ground(88, "#F2B36E"); },
      draw() {
        const c = "#58AD3E", b = "#FBD987", o = "#F8A524";
        G("body", c); S("M70,70 C78,69 84,72 84,76 C84,79 81,80 78,79 C74,79 69,79 67,76 Z", c); claws([82.5, 79], 79.6, 1.5);
        S("M58,84 C66,82 73,88 71,96 C71,99 76,100 77,104 L77,106 L55,106 C55,98 54,90 58,84 Z", c); claws([62, 68.5, 75], 105, 2.7);
        S("M44,52 C37,62 33,70 27,73 C20,73 17,66 16,57 C15,51 8,51 7,57 C4,72 9,86 20,92 C30,98 50,101 62,96 C73,89 74,72 65,56 Z", c);
        G("belly", b); S("M56,58 C64,56 70,66 70,77 C70,88 64,96 54,97 C58,86 60,70 56,58 Z", b); L("M60,68 q5,1.6 9.4,.6 M60,77 q5,1.6 10,.5 M58,87 q5,1.6 10,.4"); S("M6.6,68 C10,80 22,87 36,88 L33,96.6 C18,93 7,84 6.6,68 Z", b);
        G("spots", o); spots([[40, 66, 3.2, 4.2, 35], [34, 74, 3.2, 4, 45], [26.5, 79, 3, 3.3, 70], [18.5, 75, 2.4, 2.8, 140], [13, 66, 1.9, 2.6, 160], [42, 75, 1.4, 1.5], [34, 82, 1.5, 1.5], [22, 84, 1.2, 1.2]], o);
        G("legs", c); S("M29,86 C30,74 50,74 52,87 C53,94 48,97 48,100 C52,101 55,103 55,107 L30,107 C29,102 33,99 31,95 C29,92 28.6,89 29,86 Z", c); claws([35, 42.5, 50], 106, 2.9); L("M33,98.5 q3,-1.5 5,.6 M41,99 q3,-1.4 5,.6");
        S("M52,70 C58,66 69,68 72,73 C74,77 71,80 67,78.6 C62,80 55,81 51,77 Z", c); claws([71.5, 67.5], 78.8, 1.7);
        G("head", c); S("M38,58 C26,50 25,28 38,18 C47,11 59,12 65,18.5 C73,19 84,17 91,24 C98,31 96,41 90,45 C87,47 84,47.6 81,47.8 C83,55 77,61 69,62 C58,64 46,64 38,58 Z", c);
        grin("M55,43 C63,49.5 74,50.5 82,47.6 C83,54 77,59 70,59 C62,59 56,52 55,43 Z", "M60,57 C64,50 74,50 79,55 L72,62 Z", [[65, 48.2], [72, 49.2], [79, 48.4], [86.5, 46, 1.9, 4]]); L("M52.5,42 q1.6,2.6 4.4,1.6", LW * 1.3);
        brow(53, 31, 6.6); eye(53, 32, 8); nostril(87, 26.5); nostril(78.5, 28.5); L("M77,25.4 q3,-1.6 4,1.6");
        G("spots", o); spots([[34, 30, 2.6, 3.4, 12], [32.6, 39, 2, 2.7], [37.6, 36.4, 1.3, 1.5]], o); } },
    triceratops: { name: "Triceratops", scene() {
        sky("#FFE08A"); G("sun", "#FF9A3D"); S(el(20, 20, 9), "#FF9A3D"); for (let i = 0; i < 10; i++) at(20, 20, 1, i * 36, () => L("M0,-11.5 L0,-15", LW * 1.5)); G("volcano", "#B98AD0"); S("M34,78 C48,62 55,40 60,22 L78,22 C84,42 90,62 106,78 Z", "#B98AD0"); G("lava", "#FF6A3C"); S("M59.5,23 C60,18 64,20 66,17 C69,13 72,20 75,18 C79,18 79,22 78.4,24 C79,30 76,29 75.6,34 C75,38 72,37 72,32 C71,28 69,33 68,38 C66,42 64,38 64.4,32 C64,28 60,30 59.5,23 Z", "#FF6A3C"); G("sun"); cloudPuff(69, 10);
        ridge(80, "#A9D65B", "mid", 5); palm(8, 92, 48, 4, 30, "#4DB36A", "#BC6A3E", "palm"); ground(88, "#EFC07A"); },
      draw() {
        const c = "#4F9FE0", b = "#D8EEFF", o = "#FFB23E", d = "#F26D6D";
        G("body", c); S("M30,66 C20,68 12,78 3,80 C0,82 2,86 6,86 C14,88 22,88 28,86 Z", c); leg(54, 84, 13, 104, c, 1); leg(24, 84, 12, 103, c, 1);
        S("M20,84 C18,68 34,58 50,60 C66,62 74,74 70,86 C66,97 30,99 20,84 Z", c); G("belly", b); S("M24,90 C34,86 54,86 66,91 C56,98 34,98 24,90 Z", b);
        G("spots", o); spots([[28, 72, 3, 2.6, -30], [36, 66, 3.2, 2.6, -14], [33, 77, 1.7, 1.5], [23, 79, 1.6, 1.5], [12, 82, 1.5, 1.3]], o);
        G("legs", c); leg(36, 84, 15, 107, c); leg(64, 86, 14, 107, c);
        G("frill", d); { let p = "", n = 11; for (let i = 0; i <= n; i++) { const t = (150 + i * 21) * Math.PI / 180, q = (150 + (i - 0.5) * 21) * Math.PI / 180, e = [60 + Math.cos(t) * 27, 44 + Math.sin(t) * 27]; p += i ? ` Q${60 + Math.cos(q) * 35},${44 + Math.sin(q) * 35} ${e}` : `M${e}`; } S(p + " Z", d); }
        G("spots", o); spots([[39, 45, 3, 3.6, 0], [41, 33, 3, 3.6, 40], [49, 23.5, 3, 3.6, 62], [61, 20.5, 3, 3.6, 90], [73, 23, 3, 3.6, 120]], o);
        G("head", c); S("M44,54 C40,38 52,28 66,30 C76,31 82,38 86,46 C93,48 96,54 93,60 C90,65 84,64 80,66 C70,73 48,72 44,54 Z", c);
        G("horns", "#FFF1CF"); S("M54,34 C52,26 50,18 44,11 C54,13 62,22 63,31 Z", "#FFF1CF"); S("M70,32 C71,24 74,16 80,10 C82,20 80,30 76,36 Z", "#FFF1CF"); S("M83,45 C84,40 87,36 91,34 C93,40 92,46 89,50 Z", "#FFF1CF"); L("M50,20 q3,-1 5,-3 M53,26 q4,-1 6.4,-3.4 M75,20 q3,1 6,.4 M73,27 q3,1.4 7,.6");
        G("head"); grin("M66,58 C74,61 84,61 90,58 C88,66 72,69 66,58 Z", "M71,66 C75,61 83,61 86,65 L78,70 Z"); L("M64,56.6 q.8,2 3,1.6", LW * 1.3); eye(62, 47, 7.4); brow(62, 46, 5.6); nostril(88.5, 53.5); G("spots", o); spots([[50, 58, 1.7, 1.5], [54, 62, 1.3, 1.2], [48.6, 52.6, 1.2, 1.2]], o); } },
    stego: { name: "Stegosaurus", scene() {
        sky("#A8E3F5"); G("clouds", "#FFFFFF"); cloud(24, 16, 9); cloud(76, 24, 8); ridge(64, "#C7E87B", "far", 3); ridge(80, "#6CC36C", "mid", 5); palm(92, 92, 56, -4, 31, "#8CCB3B", "#BC6A3E", "palm"); birds(48, 12); ground(88, "#F4C988"); },
      draw() {
        const c = "#9B6BD8", b = "#E6D5FF", o = "#FF9A3D", d = "#FFD23F";
        G("plates", o); for (const [a, e, s, t] of [[17, 72, 9, -56], [24, 62, 13, -38], [34, 54, 16, -20], [46, 50, 17, -3], [58, 53, 15, 16], [67, 59, 11, 32]]) at(a, e, s, t, () => { S("M-.55,.4 C-.8,-.2 -.5,-.7 0,-1.2 C.5,-.7 .8,-.2 .55,.4 Z", o); L("M0,-.75 L0,-.1 M-.25,-.5 L-.25,-.1 M.25,-.5 L.25,-.1"); });
        G("horns", "#FFF1CF"); for (const [a, e, t] of [[6, 67, -62], [5, 74, -96], [11, 64, -24]]) at(a, e, 9, t, () => S("M-.26,.2 L0,-1 L.26,.2 Z", "#FFF1CF"));
        G("body", c); leg(58, 84, 12, 103, c, 1); leg(27, 84, 12, 103, c, 1);
        S("M4,68 C6,64 12,66 15,70 C22,60 36,52 48,53 C60,54 70,62 74,72 C76,86 62,96 46,95 C30,96 18,88 12,79 C8,77 3,73 4,68 Z", c); G("belly", b); S("M21,88 C34,86 52,87 66,90 C58,97 34,98 21,88 Z", b);
        G("spots", d); spots([[30, 66, 2.8, 2.4], [38, 72, 2.2, 2], [47, 64, 3, 2.5], [54, 72, 1.9, 1.7], [23, 74, 1.9, 1.7], [44, 79, 1.5, 1.4]], d);
        G("legs", c); leg(38, 84, 15, 107, c); leg(64, 85, 14, 107, c);
        G("head", c); S("M58,68 C56,52 68,42 80,45 C90,47 97,56 96,66 C95,77 84,82 74,80 C64,79 59,76 58,68 Z", c);
        grin("M73,69 C80,73 88,72 94,68 C93,77 79,80 73,69 Z", "M77,77 C80,72 88,72 91,75 L84,81 Z"); L("M71,67.6 q.9,2 3,1.6", LW * 1.3); eye(73, 59, 7.2); brow(73, 58, 5.6); nostril(92, 59.5); nostril(87.6, 58.6); G("spots", d); spots([[63.5, 69, 1.5, 1.4], [67, 73, 1.2, 1.1], [64.6, 74.6, 1, 1]], d); } },
    longneck: { name: "Longneck", scene() {
        sky("#FFD9C2"); G("sun", "#FFC02E"); S(el(22, 24, 10), "#FFC02E"); ridge(66, "#B7D968", "far", 3); G("water", "#5CC7E8"); S("M-3,76 C20,73 70,73 103,76 L103,123 L-3,123 Z", "#5CC7E8"); L("M6,81 q4,-2 8,0 t8,0 M70,80 q4,-2 8,0 t8,0 M34,79 q3,-1.6 6,0"); palm(91, 94, 46, 3, 27, "#4DB36A", "#BC6A3E", "palm"); birds(40, 14); ground(90, "#F5D08C"); },
      draw() {
        const c = "#35B8A6", b = "#FFE9A8", o = "#FF8A70";
        G("body", c); leg(56, 84, 12, 103, c, 1); leg(26, 84, 11, 103, c, 1);
        S("M6,64 C3,62 1,66 3,70 C8,82 14,86 20,88 C32,98 58,98 68,86 C74,76 72,62 71,50 L52,46 C54,58 50,62 42,62 C30,62 24,70 18,74 C12,74 9,68 6,64 Z", c);
        G("belly", b); S("M71.4,52 C72,64 74,76 67,87 C60,95 44,96 32,94 C50,90 62,84 63,72 C64,64 63,58 62,50 Z", b); L("M62.6,58 q5,1.5 9,.6 M63.4,66 q5,1.5 9,.6 M62,75 q5,1.8 9.4,1 M57,83 q5,2 9.6,3 M48,88 q3,2.6 5,5.6");
        G("spots", o); spots([[30, 72, 3, 2.5, -20], [39, 70, 2.5, 2.2], [35, 79, 2, 1.8], [25, 80, 2, 1.8], [47, 74, 1.9, 1.8], [56, 62, 1.9, 2.3], [57.4, 54, 1.5, 1.8], [12, 78, 1.5, 1.3], [44, 81, 1.4, 1.2]], o);
        G("legs", c); leg(36, 84, 14, 107, c); leg(63, 86, 13, 107, c);
        G("head", c); S("M46,42 C42,26 50,13 64,13 C74,13 80,19 84,26 C92,28 95,35 92,42 C88,50 78,51 70,52 C58,56 48,52 46,42 Z", c); S("M52,16 C50,11 54,8 57,11 C60,8 64,10 63,14 Z", c);
        grin("M66,40 C74,45 84,44 91,40 C89,49 72,51 66,40 Z", "M71,48 C75,43 84,43 87,46 L80,52 Z"); L("M64,38.6 q.9,2 3,1.6", LW * 1.3); eye(62, 30, 7.6); brow(62, 29, 6); nostril(88, 32.5); nostril(83.6, 31.6); G("spots", o); spots([[51, 38, 1.7, 1.6], [54.6, 43, 1.3, 1.2], [51.6, 44, 1, 1]], o); } },
    para: { name: "Parasaurolophus", scene() {
        sky("#C9F0D8"); ridge(66, "#8FD18A", "far", 4); ridge(82, "#3FAE9A", "mid", 6); tree(1, "#77B93C", "#A85C38"); vine(70, 15, 102, 26, "#9CCB45"); palm(10, 92, 50, 2, 29, "#B5D334", "#BC6A3E", "palm"); ground(88, "#EDB77C"); },
      draw() {
        const c = "#FF8E4A", b = "#FFF0B8", o = "#D8483C";
        G("body", c); S("M69,70 C77,68 84,70 85,74 C85,78 81,79 78,78 L68,78 Z", c); S("M56,84 C64,82 71,88 69,96 C69,99 75,100 76,104 L76,106 L54,106 C54,98 52,90 56,84 Z", c); claws([61, 67.5, 74], 105, 2.6);
        S("M44,54 C40,64 34,70 26,71 C17,71 9,66 3,58 C0,57 -1,61 1,65 C6,80 16,90 28,94 C40,99 56,99 64,92 C73,84 72,68 64,56 Z", c);
        G("belly", b); S("M56,58 C64,58 70,68 69,78 C69,88 62,96 52,97 C58,86 59,70 56,58 Z", b); L("M60,68 q5,1.6 8.6,.6 M60,77 q5,1.6 9,.5 M57.6,87 q5,1.6 9,.4");
        G("stripes", o); for (const [a, e, t, s] of [[39, 64, 32, 9], [32, 70.5, 20, 9.5], [23.5, 72, 2, 9], [15.5, 69.5, -18, 7.5], [8.5, 65, -34, 6]]) at(a, e, s, t, () => S("M-.3,-.1 Q-.2,.6 0,1 Q.25,.6 .3,-.1 Q0,-.22 -.3,-.1 Z", o));
        G("legs", c); S("M28,86 C29,74 48,74 50,87 C51,94 46,97 46,100 C50,101 54,103 54,107 L29,107 C28,102 32,99 30,95 C28,92 27.6,89 28,86 Z", c); claws([34, 41.5, 49], 106, 2.8); S("M50,70 C56,66 67,68 70,73 C72,77 69,80 65,78.6 C60,80 53,81 49,77 Z", c); claws([69.5, 65.5], 78.8, 1.6);
        G("crest", o); S("M58,22 C46,14 32,11 20,14 C15,16 17,22 22,23 C32,25 38,32 42,42 Z", o); L("M52,23 C42,18 32,16 23,18", LW);
        G("head", c); S("M40,50 C34,34 44,19 58,19 C68,19 73,25 77,31 C84,30 93,32 95,38 C97,45 91,49 83,49 C80,57 70,62 58,61 C48,61 42,57 40,50 Z", c);
        grin("M62,46 C69,50.6 77,50.8 84,49 C80,58 67,59 62,46 Z", "M67,56 C71,50 80,50 84,54 L76,61 Z"); L("M60,44.4 q.9,2 3,1.6", LW * 1.3); eye(58, 35, 7.8); brow(58, 34, 6.2); nostril(89.6, 37); nostril(84, 36.6); G("stripes", o); spots([[46, 48, 1.7, 1.6], [50, 53, 1.3, 1.2], [46, 54, 1, 1]], o); } },
    ankylo: { name: "Ankylosaurus", scene() {
        sky("#FFE7A6"); G("clouds", "#FFFFFF"); cloud(74, 17, 9); cloud(24, 24, 7); G("volcano", "#E88F5A"); S("M-4,82 L-4,48 C2,44 10,46 14,48 L20,60 C26,56 34,58 38,64 L46,82 Z", "#E88F5A"); S("M62,82 L68,52 C74,47 84,48 88,54 L94,46 L104,44 L104,82 Z", "#E88F5A"); L("M-2,56 q8,3 17,1 M-2,66 q12,3 24,1 M67,60 q10,3 20,1 M65,70 q16,3 36,0 M24,70 q8,2 16,1"); ridge(84, "#B9CF5A", "mid", 6); G("cactus", "#4FAE5A"); S("M86,94 L86,64 C86,58 93,58 93,64 L93,74 C96,74 96,70 96,68 C96,64 101,64 101,68 C101,78 98,80 93,80 L93,94 Z", "#4FAE5A"); L("M89.5,64 L89.5,92"); ground(88, "#F6C384", "#D08E58"); },
      draw() {
        const c = "#E0A13C", b = "#FFF0C4", s = "#8C6BC9", o = "#F26D6D";
        G("tail", "#8C6BC9"); G("body", c); S("M26,78 C18,80 14,76 12,70 L7,72 C8,84 16,91 28,90 Z", c); G("shell", s); S("M10,58 C16,57 19,62 16,67 C17,73 11,77 6,74 C0,74 -2,67 2,63 C2,59 6,56 10,58 Z", s); L("M5,65 q3,-3 6,-.5");
        G("body", c); leg(56, 86, 12, 104, c, 1); leg(26, 86, 12, 103, c, 1); S("M18,84 C20,76 66,74 72,84 C72,97 22,99 18,84 Z", c); G("belly", b); S("M24,92 C36,88 54,88 66,92 C56,98 34,98 24,92 Z", b);
        G("legs", c); leg(36, 88, 15, 107, c); leg(64, 88, 14, 107, c);
        G("shell", s); S("M14,84 C12,62 30,48 48,49 C66,50 76,64 74,82 C70,88 64,84 60,88 C55,91 51,86 46,89 C41,92 36,86 31,89 C25,91 20,86 14,84 Z", s);
        G("horns", "#FFF1CF"); for (const [a, e, t] of [[15, 69, -62], [21, 58.5, -46], [31, 51.5, -24], [43, 48.6, -6], [55, 50, 12]]) at(a, e, 8, t, () => S("M-.42,.25 L0,-.95 L.42,.25 Q0,.42 -.42,.25 Z", "#FFF1CF"));
        G("spots", o); spots([[28, 64, 3.6, 3], [40, 59, 3.8, 3.1], [52, 62, 3.4, 2.9], [23, 75, 3, 2.6], [35, 73, 3.8, 3.2], [48, 74, 3.6, 3.1], [30, 82, 2.2, 1.9], [42, 83, 2.3, 2]], o);
        G("horns"); S("M60,54 C54,51 51,46 52,41 C58,43 64,47 67,51 Z", "#FFF1CF"); S("M84,49 C85,43 89,39 94,38 C95,44 93,51 89,54 Z", "#FFF1CF");
        G("head", c); S("M56,68 C54,54 64,46 76,47 C88,48 96,57 96,68 C96,79 86,85 75,84 C64,84 57,78 56,68 Z", c); grin("M71,73 C79,77 87,76 93,72 C92,81 77,84 71,73 Z", "M75,81 C79,76 87,76 90,79 L83,85 Z"); L("M69,71.6 q.9,2 3,1.6", LW * 1.3); eye(71, 62, 7.3); brow(71, 61, 5.7); nostril(92, 64); nostril(87.6, 63); G("spots", o); spots([[61, 72, 1.6, 1.5], [64.6, 77, 1.2, 1.1], [61.6, 77.6, 1, 1]], o); } },
    ptero: { name: "Pterodactyl", front: false, scene() {
        sky("#9ADCF7"); G("clouds", "#FFFFFF"); cloud(16, 18, 8); cloud(84, 14, 8); cloud(88, 72, 7); G("sun", "#FFD23F"); S(el(52, 10, 7), "#FFD23F"); G("volcano", "#C59AD9"); S("M52,96 C62,86 66,76 70,70 L82,70 C86,78 90,88 104,96 Z", "#C59AD9"); G("lava", "#FF6A3C"); S("M69.6,71 C72,67 75,70 77,67 C80,67 83,69 82.4,72 C82,77 79,75 78,79 C77,82 75,79 75,76 C73,77 70,77 69.6,71 Z", "#FF6A3C");
        G("water", "#3FA9DC"); S("M-3,94 C20,91 70,91 103,94 L103,123 L-3,123 Z", "#3FA9DC"); L("M8,101 q4,-2 8,0 t8,0 M40,99 q4,-2 8,0 t8,0 M72,103 q4,-2 8,0 t8,0 M26,108 q4,-2 8,0 t8,0 M56,110 q4,-2 8,0"); G("ground", "#F5D08C"); S("M-3,104 C10,98 30,100 36,110 C38,116 40,120 42,123 L-3,123 Z", "#F5D08C"); palm(12, 106, 32, 3, 20, "#4DB36A", "#BC6A3E", "palm"); G("flowers", "#FF6B8B"); bloom(26, 115, 6, "#FF6B8B"); G("bushes", "#63BC55"); bush(90, 122, 16, 8, "#63BC55", 9); blade(74, 124, 13, -12, "#63BC55"); blade(80, 124, 14, 14, "#63BC55"); birds(30, 30); },
      draw() {
        const c = "#F2617A", w = "#FFC04D", b = "#FFE9C9", o = "#8C4FC7";
        G("wings", w); S("M40,54 C28,44 14,36 1,38 C6,44 7,52 5,60 C12,58 17,62 19,69 C25,65 31,68 34,74 C38,70 42,70 46,70 Z", w); S("M62,54 C74,44 86,36 99,38 C94,44 93,52 95,60 C88,58 83,62 81,69 C75,65 69,68 66,74 C62,70 58,70 54,70 Z", w); L("M2,38.4 C14,44 28,54 38,62 M19,68 C22,60 24,54 25,49 M5,59 C10,52 13,47 14,42.5 M98,38.4 C86,44 72,54 62,62 M81,68 C78,60 76,54 75,49 M95,59 C90,52 87,47 86,42.5", LW);
        G("spots", o); spots([[18, 51, 2, 1.8], [28, 59, 2, 1.8], [82, 51, 2, 1.8], [72, 59, 2, 1.8]], o);
        G("body", c); S("M43,82 C38,86 37,92 40,95 L47,95 C49,90 49,86 48,83 Z", c); S("M57,82 C62,86 63,92 60,95 L53,95 C51,90 51,86 52,83 Z", c); claws([40.4, 44, 47], 95, 1.6); claws([53, 56.4, 60], 95, 1.6); S("M36,62 C36,52 64,52 64,62 C67,78 60,88 50,88 C40,88 33,78 36,62 Z", c); G("belly", b); S("M42,62 C44,58 56,58 58,62 C60,76 56,84 50,84 C44,84 40,76 42,62 Z", b); L("M42,68 q8,2.6 16,0 M42.4,75 q8,2.6 15.2,0");
        G("crest", o); S("M44,28 C36,20 28,12 16,11 C20,22 28,34 38,42 Z", o); L("M39,32 C33,25 27,19 21,15.4");
        G("head", c); S("M32,44 C30,28 42,20 54,22 C64,23 70,30 73,36 C80,38 88,41 94,46 C88,50 80,51 74,51 C70,59 58,63 47,61 C38,60 33,54 32,44 Z", c); grin("M58,50 C64,52.6 71,52.4 77,50.6 C73,60 62,61 58,50 Z", "M60,59 C63,53 71,53 75,56 L68,63 Z"); L("M56,48.6 q.9,2 3,1.6", LW * 1.3); eye(54, 38, 7.8); brow(54, 37, 6.2); nostril(80, 43.6); G("spots", o); spots([[39, 48, 1.7, 1.6], [42.6, 53, 1.3, 1.2], [38.8, 53.4, 1, 1]], o); } },
    hatchling: { name: "Baby Dino", scene() {
        sky("#F9D5E8"); G("sun", "#FFC94A"); S(el(80, 20, 9), "#FFC94A"); G("clouds", "#FFFFFF"); cloud(24, 18, 9); ridge(62, "#BFE59A", "far", 3); ridge(78, "#63BFA0", "mid", 5); palm(91, 92, 44, 3, 27, "#8CCB3B", "#BC6A3E", "palm"); ground(86, "#F2BE80"); },
      draw() {
        const c = "#7CCB4B", b = "#FFF0B0", o = "#FF9A3D", s = "#FFF3DA";
        G("plates", o); for (const [a, e, t, z] of [[34, 24, -36, 9], [42, 17, -18, 11], [51, 14.6, 0, 12], [60, 17, 18, 11], [68, 24, 36, 9]]) at(a, e, z, t, () => S("M-.5,.5 C-.6,-.1 -.3,-.6 0,-1 C.3,-.6 .6,-.1 .5,.5 Z", o));
        G("body", c); S("M32,64 C34,56 68,56 70,64 L72,92 L30,92 Z", c); G("belly", b); S("M41,62 C44,58 58,58 61,62 L63,92 L39,92 Z", b); L("M40.6,69 q10,3 20.6,0 M40,76 q11,3 22,0");
        G("head", c); S("M25,42 C25,24 38,16 51,16 C64,16 77,24 77,42 C77,56 66,63 51,63 C36,63 25,56 25,42 Z", c);
        G("belly"); S("M36,53 C36,46 44,44 51,44 C58,44 66,46 66,53 C66,60 58,62.6 51,62.6 C44,62.6 36,60 36,53 Z", b);
        grin("M42,51 C47,53.6 55,53.6 60,51 C59,61 43,61 42,51 Z", "M44,60 C47,55 55,55 58,60 L51,64 Z", [[51, 52.6, 1.6, 2.6]]); eye(37, 37, 7.6, 1); eye(65, 37, 7.6, -1); brow(37, 36, 5.4); brow(65, 36, 5.4); nostril(48.4, 46.8); nostril(53.6, 46.8);
        G("spots", o); spots([[46, 24, 2, 1.7], [56, 24, 2, 1.7], [51, 28, 1.6, 1.4], [29.4, 48, 1.5, 1.4], [72.6, 48, 1.5, 1.4]], o);
        G("egg", s); S("M22,80 L29,73 L35,81 L42,73.6 L49,82 L56,73.6 L63,81 L70,73 L79,80 C80,98 68,109 50.5,109 C33,109 21,98 22,80 Z", s);
        G("egg2", "#F48FB1"); spots([[32, 90, 4, 3.4], [50, 95, 5, 4.2], [68, 90, 4, 3.4], [41, 103, 2.8, 2.2], [61, 103.6, 2.8, 2.2], [41.4, 86, 1.8, 1.6], [60, 86.6, 1.9, 1.7]], "#F48FB1");
        G("body", c); S("M35,70 C31,71 29,77 32,81 C35,84 40,82 41,77 C42,72 39,69 35,70 Z", c); S("M67,70 C71,71 73,77 70,81 C67,84 62,82 61,77 C60,72 63,69 67,70 Z", c); claws([32.6, 36, 39], 81.4, 1.4); claws([63, 66, 69.4], 81.4, 1.4);
        G("egg", s); S("M8,106 L12,99 L16,104 L21,98 L26,105 C26,111 9,112 8,106 Z", s);
        G("nest", "#C98B4A"); S("M14,106 C28,113 74,113 88,105 C90,112 82,119 51,119 C20,119 12,112 14,106 Z", "#C98B4A"); L("M18,110 q10,6 22,4 M30,112 q14,5 30,1 M52,116 q14,1 28,-5 M62,112 q8,0 20,-4 M24,115 q8,3 18,2 M44,110.6 l8,4 M70,110 l-7,5"); } },
  };
  function cloudPuff(a, b) { G("clouds", "#FFFFFF"); S(bubble(a, b, 9, 5, 8), "#FFFFFF"); curls(a, b, 5); }
  const ORDER = ["trex", "triceratops", "longneck", "stego", "para", "ankylo", "ptero", "hatchling"];
  const SCENERY = ["sky", "ground", "far", "mid", "clouds", "sun", "volcano", "lava", "water", "tree", "treetop", "palmTrunk", "palmLeaves", "cactus", "leafL", "leafR", "bushes", "flowers", "nest"];
  const LEAVES = { trex: ["#A6CE38", "#2FA084", "#57B14A", "#F04452", "#FF7FA6"], triceratops: ["#4DB36A", "#8CCB3B", "#57B14A", "#F765A3", "#FF9A3D"], stego: ["#4DB36A", "#2FA084", "#A6CE38", "#F04452", "#FFB23E"], longneck: ["#A6CE38", "#4DB36A", "#57B14A", "#B66BE0", "#FF7FA6"], para: ["#4DB36A", "#2FA084", "#A6CE38", "#FF7FA6", "#B66BE0"], ankylo: ["#8CCB3B", "#4DB36A", "#57B14A", "#F04452", "#F765A3"], hatchling: ["#4DB36A", "#8CCB3B", "#2FA084", "#F765A3", "#FFB23E"] };

  function render(ctx, id, how, scale) {
    x = ctx; mode = how; LW = 0.5; x.save(); x.scale(scale, scale); const a = LIST[id];
    a.scene(); LW = 0.8; x.save(); if (a.front !== false) { x.translate(50, 104); x.scale(0.86, 0.86); x.translate(-50, -107); LW = 0.9; } a.draw(); x.restore(); LW = 0.5; if (a.front !== false) plants(...LEAVES[id]); x.restore();
  }
  const sheet = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d", { willReadFrequently: true })]; };
  let model = null;
  /** works out which pixels belong to which group, and when each gets colored */
  function build(id, W) {
    const H = Math.round(W * 1.2), k = W / 100; names.length = 0; for (const n in tint) delete tint[n];
    const [color, cx] = sheet(W, H), [line, lx] = sheet(W, H), [, ix] = sheet(W, H), [base, bx] = sheet(W, H), [wet, wx] = sheet(W, H), [part, px] = sheet(W, H);
    render(cx, id, "color", k); render(lx, id, "line", k); render(ix, id, "id", k);
    const raw = ix.getImageData(0, 0, W, H).data, own = new Uint8Array(W * H), n = names.length, count = new Array(n + 1).fill(0), step = 3.6;
    const rows = Array.from({ length: n + 1 }, () => ({}));
    for (let y = 0, i = 0; y < H; y++) for (let u = 0; u < W; u++, i++) {
      let v = raw[i * 4] / 8; if (v !== Math.round(v) || v < 1 || v > n) v = u ? own[i - 1] : y ? own[i - W] : 1;     // blended edge pixels go with their neighbor
      own[i] = v; count[v]++; const r = Math.floor(y / k / step), q = rows[v][r]; if (!q) rows[v][r] = [u, u]; else { if (u < q[0]) q[0] = u; if (u > q[1]) q[1] = u; }
    }
    // take turns between the dinosaur's parts and the scenery, so both grow all the way through
    const has = s => count[names.indexOf(s) + 1] > 0, me = names.filter(s => !SCENERY.includes(s) && has(s)), around = SCENERY.filter(s => names.includes(s) && has(s)), order = [];
    const first = ["head", "body"].filter(s => me.includes(s)), dino = [...first, ...me.filter(s => !first.includes(s))];
    for (let a = 0, b = 0; a < dino.length || b < around.length;) { if (b >= around.length || (a < dino.length && a / dino.length <= b / around.length)) order.push(dino[a++]); else order.push(around[b++]); }
    const groups = order.map(s => { const v = names.indexOf(s) + 1, pts = []; let left = true;
      for (const r of Object.keys(rows[v]).map(Number).sort((a, b) => a - b)) { const [l, m] = rows[v][r], y = (r + 0.5) * step; pts.push(left ? [l / k - 1, y - 1] : [m / k + 1, y - 1], left ? [m / k + 1, y + 1] : [l / k - 1, y + 1]); left = !left; }
      return { v, name: s, color: tint[s] || "#58AD3E", pts, weight: 0.35 + Math.sqrt(count[v] / (W * H)) * 3 }; });
    const sum = groups.reduce((a, g) => a + g.weight, 0); let acc = 0; for (const g of groups) { g.start = acc / sum; acc += g.weight; g.end = acc / sum; }
    bx.drawImage(line, 0, 0);
    return { id, W, H, k, color, line, base, bx, wet, wx, part, px, own, paint: cx.getImageData(0, 0, W, H), groups, done: 0, ready: -1 };
  }
  /** puts just one group's colored pixels on the "part" canvas */
  function pickOut(m, i) { if (m.ready === i) return; const out = m.px.createImageData(m.W, m.H), a = new Uint32Array(m.paint.data.buffer), b = new Uint32Array(out.data.buffer), v = m.groups[i].v; for (let j = 0; j < b.length; j++) if (m.own[j] === v) b[j] = a[j]; m.px.putImageData(out, 0, 0); m.ready = i; }

  return {
    LIST, ORDER, PAPER, build,
    /** draws the page with `p` (0...1) of it colored in; gives back where the crayon is */
    draw(ctx, id, dx, dy, w, p) {
      const W = Math.min(Math.round(w * Math.min(window.devicePixelRatio || 1, 2)), 760), h = w * 1.2; if (!model || model.id !== id || model.W !== W) model = build(id, W);
      const m = model; if (m.done && p < m.groups[m.done - 1].end) { m.done = 0; m.bx.drawImage(m.line, 0, 0); }
      while (m.done < m.groups.length && p >= m.groups[m.done].end - 1e-9) { pickOut(m, m.done); m.bx.drawImage(m.part, 0, 0); m.done++; }
      ctx.drawImage(m.done === m.groups.length ? m.color : m.base, dx, dy, w, h);
      const g = m.groups[m.done]; if (!g || p <= 0) return null;
      pickOut(m, m.done); const f = (p - g.start) / (g.end - g.start), pts = polyPrefix(g.pts, f), q = m.wx;
      q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, m.W, m.H); q.beginPath(); pts.forEach(([a, b], i) => i ? q.lineTo(a * m.k, b * m.k) : q.moveTo(a * m.k, b * m.k));
      q.lineWidth = 4.2 * m.k; q.lineCap = q.lineJoin = "round"; q.strokeStyle = "#000"; q.stroke(); q.globalCompositeOperation = "source-in"; q.drawImage(m.part, 0, 0);
      ctx.drawImage(m.wet, dx, dy, w, h); const end = pts[pts.length - 1];
      return { x: dx + end[0] / 100 * w, y: dy + end[1] / 100 * w, color: g.color };
    },
  };
})();
