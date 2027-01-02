"use strict";
/* Brush Blast — web version. Same themes, voices, timers and look as the iPhone app. */

// ============================================================ data
const P = {
  dark: "#131F24", card: "#202F36", border: "#37464F", muted: "#8FA3AD", ink: "#3C3C3C", bubbleBorder: "#E2E2E2",
  toothShade: "#D6E2EA", green: "#5BCB0C", greenLip: "#46A005", blue: "#1FB2F5", blueLip: "#1592CC",
  yellow: "#FFCB05", yellowLip: "#DDA704", orange: "#FF9A0A", orangeLip: "#D97C00", red: "#FF5050", redLip: "#D63636",
  pink: "#FF8AD2", pinkLip: "#DD62AE", purple: "#B876FF", purpleLip: "#9455D9", teal: "#2EC4B6", tealLip: "#219E92",
  mouth: "#B8261A", tongue: "#FF5A6A", cheek: "#FFB3C3", pupil: "#2B2B2B",
};
const S = (theme, list) => list.map((s, i) => ({ id: theme + "-" + i, emoji: s[0], name: s[1], rarity: s[2] }));
const THEMES = [
  { id: "marble", name: "Marble Drop", tagline: "Fill the board to make a marble picture!", costume: "propeller", timer: "plinko",
    bg: ["#1B2A4A", "#0F1830"], primary: P.red, lip: P.redLip, light: "#FF9A9A", text: "#FFFFFF",
    shapes: [P.red, P.yellow, P.blue, P.green], finale: "Picture complete!",
    stickers: S("marble", [["🎱","Eight Ball","common"],["🎯","Bullseye","common"],["🪀","Yo-yo","common"],["🔮","Crystal Orb","rare"],["🧿","Lucky Eye","rare"],["💎","Diamond Marble","legendary"]]) },
  { id: "sand", name: "Sand Art", tagline: "Fill the jar with rainbow sand!", costume: "sunHat", timer: "sandJar", jarPets: ["cat", "penguin", "bunny", "shark", "frog", "owl", "pig", "dog", "octopus", "turtle", "fox", "bear", "elephant", "fish", "mouse", "whale"], mystery: true,
    bg: ["#2A1E4A", "#160F2C"], primary: P.teal, lip: P.tealLip, light: "#8FF0E6", text: "#FFFFFF",
    shapes: [P.yellow, P.pink, P.teal, P.orange], finale: "Jar full!",
    stickers: S("sand", [["⏳","Hourglass","common"],["🌵","Cactus","common"],["🐪","Camel","common"],["🐱","Kitty Jar","rare"],["🐶","Puppy Jar","rare"],["🦈","Golden Shark","legendary"]]) },
  { id: "tiles", name: "Secret Picture", tagline: "Flip the tiles to find a secret pet!", costume: "beret", timer: "tiles",
    bg: ["#0F3B3A", "#08201F"], primary: P.purple, lip: P.purpleLip, light: "#D8B4FF", text: "#FFFFFF",
    shapes: [P.purple, P.yellow, P.teal], finale: "Surprise!",
    stickers: S("tiles", [["🧩","Puzzle Piece","common"],["🖼️","Picture Frame","common"],["🃏","Joker Card","common"],["🐾","Paw Print","rare"],["🎀","Big Bow","rare"],["🦁","Lion Cub","legendary"]]) },
  { id: "space", name: "Rocket Brush", tagline: "Fly past the planets to Planet Zoom!", costume: "helmet", timer: "rocket",
    bg: ["#131F3A", "#241650"], primary: P.blue, lip: P.blueLip, light: "#6FE3FF", text: "#FFFFFF",
    shapes: [P.yellow, P.blue, P.purple, "#FFFFFF"], finale: "Mission complete!",
    stickers: S("space", [["🌙","Moon Buddy","common"],["⭐️","Super Star","common"],["☄️","Comet Zoom","common"],["🛸","Flying Saucer","rare"],["👽","Alien Pal","rare"],["🌌","Galaxy Swirl","legendary"]]) },
  { id: "ocean", name: "Block Drop", tagline: "What picture will the blocks build?", costume: "headphones", timer: "blocks",
    bg: ["#232A66", "#10143A"], primary: P.yellow, lip: P.yellowLip, light: "#FFE46B", text: "#5A3D00",
    shapes: [P.yellow, P.blue, P.pink, P.green], finale: "Picture complete!",
    stickers: S("ocean", [["🐚","Shiny Shell","common"],["🦀","Snappy Crab","common"],["🐢","Turtle Pal","common"],["🐬","Dolphin Flip","rare"],["🐙","Octo Hugs","rare"],["🐳","Whale King","legendary"]]) },
  { id: "dino", name: "Dino Stomp", tagline: "Color in the dinosaur!", costume: "dinoHood", timer: "coloring",
    bg: ["#1E3B1A", "#10230D"], primary: P.green, lip: P.greenLip, light: "#A6F04A", text: "#FFFFFF",
    shapes: [P.green, P.orange, "#A6F04A"], finale: "All colored in!",
    stickers: S("dino", [["🥚","Dino Egg","common"],["🦴","Big Bone","common"],["🌴","Palm Snack","common"],["🦕","Long Neck","rare"],["🦣","Fuzzy Mammoth","rare"],["🐉","Dragon Legend","legendary"]]) },
  { id: "rainbow", name: "Brick Builder", tagline: "What will the bricks build this time?", costume: "hardHat", timer: "bricks",
    bg: ["#8A4FD8", "#3A1B6E"], primary: P.pink, lip: P.pinkLip, light: "#FFC2E8", text: "#FFFFFF",
    shapes: [P.pink, P.yellow, "#FFFFFF", P.blue], finale: "All built!",
    stickers: S("rainbow", [["🌸","Blossom","common"],["🧁","Cupcake","common"],["🍭","Swirly Pop","common"],["🦋","Butterfly","rare"],["👑","Royal Crown","rare"],["🦄","Golden Unicorn","legendary"]]) },
  { id: "robot", name: "Marble Run", tagline: "What picture will the marbles make?", costume: "robot", timer: "tube",
    bg: ["#1C2A31", "#0E171B"], primary: P.orange, lip: P.orangeLip, light: "#FFC56B", text: "#FFFFFF",
    shapes: [P.orange, P.border, P.blue], finale: "Picture complete!",
    stickers: S("robot", [["⚙️","Gear Spin","common"],["💡","Bright Idea","common"],["🔧","Wrench","common"],["🛰️","Satellite","rare"],["🦾","Robo Arm","rare"],["👾","Pixel Legend","legendary"]]) },
];
const PICTURES = ["cat", "dog", "bunny", "panda", "fox", "frog"];
const VARIANT_NAMES = { cat: "Kitty", dog: "Puppy", shark: "Shark", crab: "Crab", bunny: "Bunny", owl: "Owl", turtle: "Turtle", bear: "Bear", fish: "Fish",
  penguin: "Penguin", pig: "Piggy", frog: "Frog", elephant: "Elephant", fox: "Fox", mouse: "Mouse", octopus: "Octopus", whale: "Whale" };
/** which jar animal / hidden picture each theme uses next; they take turns */
const variants = {
  list(theme) { return theme.timer === "sandJar" ? theme.jarPets : theme.timer === "tiles" ? PICTURES : theme.timer === "plinko" ? MARBLE_ORDER : theme.timer === "coloring" ? DINO_ORDER : theme.timer === "bricks" ? BUILD_ORDER : theme.timer === "tube" ? TUBE_ORDER : theme.timer === "blocks" ? BLOCK_ORDER : []; },
  index(theme) { const l = this.list(theme); return l.length ? (store.get("variant." + theme.id, 0) % l.length + l.length) % l.length : 0; },
  current(theme) { return this.list(theme)[this.index(theme)]; },
  advance(theme) { if (this.list(theme).length) store.set("variant." + theme.id, this.index(theme) + 1); },
};
// Every trophy is its own 3D emoji: no shape is used twice, and each has its own finish and stand.
const EMOJI_SHAPES = {
  invader: ["👾", "Invader"], donut: ["🍩", "Donut"], gem: ["💎", "Gem"], dice: ["🎲", "Dice"], eightball: ["🎱", "Eight Ball"], lollipop: ["🍭", "Lollipop"],
  poop: ["💩", "Poop"], cactus: ["🌵", "Cactus"], shell: ["🐚", "Shell"], sun: ["😎", "Cool Sun"], crab: ["🦀", "Crab"], starfish: ["⭐", "Starfish"],
  cat: ["😻", "Kitty"], dog: ["🐶", "Puppy"], frog: ["🐸", "Frog"], panda: ["🐼", "Panda"], pig: ["🐷", "Piggy"], bunny: ["🐰", "Bunny"],
  rocket: ["🚀", "Rocket"], alien: ["👽", "Alien"], ufo: ["🛸", "UFO"], planet: ["🪐", "Planet"], moon: ["🌙", "Moon"], star: ["🌟", "Star"],
  heart: ["💖", "Heart"], crown: ["👑", "Crown"], bolt: ["⚡", "Lightning"], gamepad: ["🎮", "Game Pad"], medal: ["🏅", "Medal"], note: ["🎵", "Music Note"],
  skull: ["☠️", "Skull"], trex: ["🦖", "T-Rex"], egg: ["🥚", "Dino Egg"], volcano: ["🌋", "Volcano"], meteor: ["☄️", "Meteor"], mushroom: ["🍄", "Mushroom"],
  rainbow: ["🌈", "Rainbow"], cupcake: ["🧁", "Cupcake"], icecream: ["🍦", "Ice Cream"], cloud: ["☁️", "Cloud"], flower: ["🌸", "Flower"], balloon: ["🎈", "Balloon"],
  robot: ["🤖", "Robot"], ghost: ["👻", "Ghost"], duck: ["🐥", "Duckling"], bomb: ["💣", "Bomb"], magnet: ["🧲", "Magnet"], bulb: ["💡", "Light Bulb"],
};
// [shape, finish, stand]: three everyday prizes, two rare ones, one legendary
const PRIZE_SETS = {
  marble: [["lollipop", "candy", "round"], ["invader", "neon", "box"], ["donut", "glitter", "steps"], ["dice", "crystal", "box"], ["eightball", "silver", "round"], ["gem", "holo", "steps"]],
  sand: [["cactus", "candy", "steps"], ["shell", "glitter", "round"], ["crab", "candy", "box"], ["poop", "gold", "round"], ["starfish", "rose", "steps"], ["sun", "holo", "box"]],
  tiles: [["frog", "candy", "round"], ["pig", "candy", "steps"], ["dog", "glitter", "box"], ["panda", "silver", "steps"], ["bunny", "crystal", "round"], ["cat", "holo", "box"]],
  space: [["moon", "candy", "box"], ["alien", "neon", "round"], ["planet", "candy", "steps"], ["ufo", "silver", "box"], ["star", "gold", "steps"], ["rocket", "holo", "round"]],
  ocean: [["note", "neon", "steps"], ["gamepad", "candy", "box"], ["bolt", "glitter", "round"], ["medal", "gold", "box"], ["heart", "crystal", "steps"], ["crown", "holo", "round"]],
  dino: [["mushroom", "candy", "box"], ["egg", "glitter", "steps"], ["volcano", "candy", "round"], ["meteor", "rose", "steps"], ["skull", "silver", "box"], ["trex", "holo", "round"]],
  rainbow: [["cupcake", "candy", "round"], ["flower", "glitter", "box"], ["icecream", "candy", "steps"], ["cloud", "crystal", "round"], ["balloon", "rose", "box"], ["rainbow", "holo", "steps"]],
  robot: [["duck", "candy", "steps"], ["bulb", "neon", "round"], ["bomb", "candy", "box"], ["magnet", "silver", "steps"], ["ghost", "gold", "round"], ["robot", "holo", "box"]],
};
const FINISH_NAME = { candy: "", glitter: "Glitter ", neon: "Neon ", gold: "Gold ", silver: "Silver ", rose: "Rose Gold ", crystal: "Crystal ", holo: "Holo " };
for (const t of THEMES) t.stickers = PRIZE_SETS[t.id].map(([shape, finish, stand], i) => {
  const [emoji, nm] = EMOJI_SHAPES[shape];
  return { id: t.id + "-" + i, emoji, name: FINISH_NAME[finish] + nm, rarity: i < 3 ? "common" : i < 5 ? "rare" : "legendary", shape, finish, stand, standColor: t.primary };
});
const RARITY = {
  common: { label: "Cool find", color: P.blue, lip: P.blueLip, weight: 60 },
  rare: { label: "Rare!", color: P.purple, lip: P.purpleLip, weight: 30 },
  legendary: { label: "Legendary!!", color: P.yellow, lip: P.yellowLip, weight: 10 },
};
// The 8 mouth zones, brushed in order. Screen-left is the kid's left (like a mirror).
const ZONES = [
  { key: "top_front", title: "Top Front", sym: "↑", top: true, sec: "front", look: 0 },
  { key: "top_left", title: "Top Left Side", sym: "↖", top: true, sec: "left", look: -1 },
  { key: "top_right", title: "Top Right Side", sym: "↗", top: true, sec: "right", look: 1 },
  { key: "top_inside", title: "Inside Top Teeth", sym: "⤵", top: true, sec: null, look: 0 },
  { key: "bottom_front", title: "Bottom Front", sym: "↓", top: false, sec: "front", look: 0 },
  { key: "bottom_left", title: "Bottom Left Side", sym: "↙", top: false, sec: "left", look: -1 },
  { key: "bottom_right", title: "Bottom Right Side", sym: "↘", top: false, sec: "right", look: 1 },
  { key: "bottom_inside", title: "Inside Bottom + Tongue", sym: "⤴", top: false, sec: null, look: 0 },
];
const RAINBOW = [P.red, P.orange, P.yellow, P.green, P.teal, P.blue, P.purple, P.pink];
const MARBLES = [[P.blue, P.blueLip], [P.yellow, P.yellowLip], [P.green, P.greenLip], [P.pink, P.pinkLip],
  [P.orange, P.orangeLip], [P.purple, P.purpleLip], [P.red, P.redLip]];
const VOICE_LINES = ["intro", ...ZONES.map(z => z.key), "finale", "cheer1", "cheer2", "cheer3"];
const SFX = ["tap", "chime", "sparkle", "beep", "beep_final", "whoosh", "boom", "rattle", "pop", "fanfare", "star", "clack", "flip", "zone"];

// ============================================================ storage (this browser only)
const store = {
  get(k, d) { try { const v = localStorage.getItem("bb." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("bb." + k, JSON.stringify(v)); } catch (e) { /* private mode: keep going */ } },
};
const settings = {
  themeId: store.get("theme", "marble"),
  duration: [30, 60, 90].includes(store.get("duration", 60)) ? store.get("duration", 60) : 60,
  music: store.get("music", true),
  voice: store.get("voice", true),
};
const themeById = id => THEMES.find(t => t.id === id) || THEMES[0];

const rewards = {
  counts: store.get("counts", {}), streak: store.get("streak", 0), last: store.get("lastDay", null), lastWasNew: false,
  dayNum(d) { const x = new Date(d); return Math.floor(new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime() / 864e5); },
  init() { if (this.last != null && this.dayNum(Date.now()) - this.last > 1) this.streak = 0; },
  get collected() { return Object.keys(this.counts).length; },
  get total() { return THEMES.reduce((a, t) => a + t.stickers.length, 0); },
  /** trophies you don't have yet (each trophy can only be won once) */
  missing(theme, legendary) {
    const ok = x => !this.counts[x.id] && (legendary == null || (x.rarity === "legendary") === legendary);
    return { mine: shuffle(theme.stickers.filter(ok)), others: shuffle(THEMES.filter(t => t !== theme).flatMap(t => t.stickers.filter(ok))) };
  },
  /** a random trophy you don't have yet, from this theme first; null when you have them all */
  award(theme) {
    const m = this.missing(theme, false), l = this.missing(theme, true);
    const pick = m.mine[0] || m.others[0] || l.mine[0] || l.others[0];
    return pick ? this.give(pick) : null;
  },
  /** add this exact prize to the collection (the one the wheel landed on) */
  give(st) {
    this.lastWasNew = !this.counts[st.id];
    this.counts[st.id] = (this.counts[st.id] || 0) + 1;
    store.set("counts", this.counts);
    return st;
  },
  /** call once when a brush is finished: keeps the daily streak going */
  brushed() {
    const today = this.dayNum(Date.now());
    if (this.last == null) this.streak = 1;
    else if (today - this.last === 1) this.streak += 1;
    else if (today - this.last > 1) this.streak = 1;
    else if (this.streak === 0) this.streak = 1;
    this.last = today;
    store.set("streak", this.streak); store.set("lastDay", this.last);
  },
};
rewards.init();

// ============================================================ audio (Web Audio)
// each theme's tune (web/music, made by tools/music): 32 bars of 4 beats at this speed
const MUSIC_BPM = { marble: 120, sand: 108, tiles: 116, space: 124, ocean: 116, dino: 112, rainbow: 120, robot: 126 };
const AudioEngine = {
  ctx: null, master: null, musicGain: null, buffers: {}, pending: {}, music: null, voice: null, queue: [],
  speaking: false, rate: 1, musicVol: 0.38, duckVol: 0.09,
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = 0; this.musicGain.connect(this.master);
  },
  unlock() { this.init(); if (this.ctx && this.ctx.state !== "running") this.ctx.resume().catch(() => {}); },
  load(file) {
    this.init();
    if (!this.ctx) return Promise.resolve(null);
    if (this.buffers[file]) return Promise.resolve(this.buffers[file]);
    if (!this.pending[file]) {
      this.pending[file] = fetch("audio/" + file).then(r => r.arrayBuffer())
        .then(b => new Promise((ok, bad) => this.ctx.decodeAudioData(b, ok, bad)))
        .then(buf => { if (this.pending[file]) this.buffers[file] = buf; return buf; })
        .catch(() => null);
    }
    return this.pending[file];
  },
  loadTheme(id) {
    // a minute of unpacked music is ~20 MB, so only keep the current theme's
    const mine = "music_" + id + ".mp3";
    for (const f of Object.keys(this.pending)) if (f.startsWith("music_") && f !== mine) { delete this.pending[f]; delete this.buffers[f]; }
    return Promise.all([this.load(mine), ...VOICE_LINES.map(l => this.load("voice_" + id + "_" + l + ".mp4"))]);
  },
  play(name, vol = 1) {
    const buf = this.buffers["sfx_" + name + ".wav"];
    if (!buf || !this.ctx) return;
    const src = this.ctx.createBufferSource(), g = this.ctx.createGain();
    src.buffer = buf; g.gain.value = vol; src.connect(g); g.connect(this.master); src.start();
  },
  /** background effects during brushing: always quiet, and quieter while the narrator talks */
  playQuiet(name, vol) { this.play(name, this.speaking ? vol * 0.35 : vol); },
  say(theme, line) {
    if (!settings.voice) return;
    this.queue.push({ file: "voice_" + theme + "_" + line + ".mp4", at: performance.now() });
    if (!this.speaking) this.next();
  },
  sayNow(theme, line) {
    if (!settings.voice) return;
    this.stopVoice();
    this.say(theme, line);
  },
  next() {
    const now = performance.now();
    this.queue = this.queue.filter(q => now - q.at < 6000);
    const item = this.queue.shift();
    if (!item) { this.speaking = false; this.duck(false); return; }
    const buf = this.buffers[item.file];
    if (!buf || !this.ctx) { this.next(); return; }
    const src = this.ctx.createBufferSource();
    src.buffer = buf; src.playbackRate.value = this.rate; src.connect(this.master);
    src.onended = () => { if (this.voice === src) { this.voice = null; this.next(); } };
    this.voice = src; this.speaking = true; this.duck(true); src.start();
  },
  stopVoice() {
    this.queue = [];
    if (this.voice) { const v = this.voice; this.voice = null; try { v.stop(); } catch (e) {} }
    this.speaking = false; this.duck(false);
  },
  duck(on) {
    if (!this.ctx || !this.music) return;
    this.musicGain.gain.setTargetAtTime(on ? this.duckVol : this.musicVol, this.ctx.currentTime, on ? 0.08 : 0.25);
  },
  startMusic(id) {
    this.stopMusic();
    const buf = this.buffers["music_" + id + ".mp3"];
    if (!settings.music || !buf || !this.ctx) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf; src.loop = true; src.connect(this.musicGain);
    // the file runs half a second past the end of the tune, so a stretch exactly one tune long loops with no gap
    src.loopStart = 0.2; src.loopEnd = 0.2 + 128 * 60 / MUSIC_BPM[id];
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.musicGain.gain.linearRampToValueAtTime(this.speaking ? this.duckVol : this.musicVol, this.ctx.currentTime + 1);
    src.start(); this.music = src;
  },
  stopMusic(fade = 0) {
    const m = this.music; if (!m) return; this.music = null;
    if (fade > 0 && this.ctx) {
      this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, fade / 3);
      setTimeout(() => { try { m.stop(); } catch (e) {} }, fade * 1000 + 50);
    } else { try { m.stop(); } catch (e) {} }
  },
  pauseAll() { if (this.ctx) this.ctx.suspend().catch(() => {}); },
  resumeAll() { if (this.ctx) this.ctx.resume().catch(() => {}); },
};
let hapticSwitch = null;
function iosTick() {
  try {
    if (!hapticSwitch) {
      hapticSwitch = document.createElement("label");
      hapticSwitch.style.cssText = "position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none";
      const input = document.createElement("input"); input.type = "checkbox"; input.setAttribute("switch", ""); input.tabIndex = -1;
      hapticSwitch.appendChild(input); document.body.appendChild(hapticSwitch);
    }
    hapticSwitch.click();
  } catch (e) {}
}
const canVibrate = typeof navigator.vibrate === "function";
const buzz = ms => { try { if (canVibrate) navigator.vibrate(ms); else iosTick(); } catch (e) {} };

// ============================================================ drawing helpers
function fitCanvas(cv) {
  const r = cv.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, r.width, r.height);
  return { ctx, w: r.width, h: r.height };
}
const rad = d => d * Math.PI / 180;
function ell(ctx, cx, cy, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(rx, 0.01), Math.max(ry, 0.01), rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function circ(ctx, cx, cy, r, fill) { ell(ctx, cx, cy, r, r, fill); }
function rrect(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function fillRR(ctx, x, y, w, h, r, fill) { rrect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
/** capsule centered at cx,cy with size w,h, rotated by deg */
function capsule(ctx, cx, cy, w, h, fill, deg = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rad(deg)); fillRR(ctx, -w / 2, -h / 2, w, h, Math.min(w, h) / 2, fill); ctx.restore();
}
/** triangle (point up) centered at cx,cy */
function tri(ctx, cx, cy, w, h, fill, deg = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rad(deg));
  ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}
function sparkle(ctx, cx, cy, s, fill, deg = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rad(deg));
  const r = s / 2; ctx.beginPath(); ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r); ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}
function halfDome(ctx, x, y, w, h, fill) {
  ctx.beginPath(); ctx.moveTo(x, y + h);
  ctx.bezierCurveTo(x, y - h * 0.3, x + w, y - h * 0.3, x + w, y + h); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
/** small repeatable random numbers */
function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(a, rnd = Math.random) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const hash = i => { const v = Math.sin(i) * 43758.5453; return v - Math.floor(v); };

// ============================================================ Chompy the tooth mascot
/** draws Chompy with his top-left at x,y; `size` is his width (height is size * 1.15) */
function drawMascot(ctx, x, y, size, o, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(size / 200, size / 200);
  const cheer = o.mood === "cheer";
  const bounce = cheer ? Math.abs(Math.sin(t * 6)) * 26 : Math.sin(t * 2.2) * 3;
  const squash = cheer ? 1 + Math.abs(Math.cos(t * 6)) * 0.04 : 1;
  ctx.globalAlpha = 0.22; ell(ctx, 100, 222, (120 - bounce) / 2, 7, "#000"); ctx.globalAlpha = 1;
  ctx.save(); ctx.translate(0, -bounce); ctx.translate(100, 230); ctx.scale(squash, 2 - squash); ctx.translate(-100, -230);
  costumeBack(ctx, o.costume, t);
  arm(ctx, 30, 140, cheer ? 150 + Math.sin(t * 12) * 12 : 25 + Math.sin(t * 2) * 4);
  // tooth body, two-tone shading
  toothPath(ctx, 20, 38, 160, 172); ctx.fillStyle = P.toothShade; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(20, 0, 118, 230); ctx.clip(); toothPath(ctx, 20, 38, 160, 172); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();
  face(ctx, o, t);
  costumeFront(ctx, o.costume, t);
  const wiggle = o.brushing ? Math.sin(t * 16) * 12 : Math.sin(t * 2.4) * 5;
  arm(ctx, 166, 138, cheer ? -160 + Math.sin(t * 12) * 12 : -145 + wiggle, true);
  ctx.restore(); ctx.restore();
}
function toothPath(ctx, x0, y0, w, h) {
  const p = (x, y) => [x0 + x * w, y0 + y * h];
  const segs = [[[0.03, -0.02], [0.36, -0.02], [0.5, 0.1]], [[0.64, -0.02], [0.97, -0.02], [0.94, 0.3]], [[0.92, 0.55], [0.88, 0.66], [0.84, 0.8]],
    [[0.82, 0.92], [0.78, 1], [0.7, 1]], [[0.62, 1], [0.6, 0.86], [0.56, 0.82]], [[0.53, 0.77], [0.47, 0.77], [0.44, 0.82]],
    [[0.4, 0.86], [0.38, 1], [0.3, 1]], [[0.22, 1], [0.18, 0.92], [0.16, 0.8]], [[0.12, 0.66], [0.08, 0.55], [0.06, 0.3]]];
  ctx.beginPath(); ctx.moveTo(...p(0.06, 0.3));
  for (const [a, b, c] of segs) ctx.bezierCurveTo(...p(...a), ...p(...b), ...p(...c));
  ctx.closePath();
}
function arm(ctx, x, y, deg, withBrush) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rad(deg));
  rrect(ctx, -10, -4, 20, 52, 10); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = P.toothShade; ctx.stroke();
  if (withBrush) { ctx.translate(0, 70); ctx.rotate(Math.PI); drawBrush(ctx, 22, 84, P.blue); }
  ctx.restore();
}
/** flat toothbrush centered at the origin: bristles at the top, handle down */
function drawBrush(ctx, w, h, color) {
  ctx.save(); ctx.translate(-w / 2, -h / 2);
  fillRR(ctx, -0.25 * w, 0, 0.9 * w, 0.16 * h, 3, "#9BE7FF");
  fillRR(ctx, 0.225 * w, 0.05 * h, 0.55 * w, 0.95 * h, 0.275 * w, color);
  ctx.globalAlpha = 0.35; fillRR(ctx, 0.33 * w, 0.3 * h, 0.14 * w, 0.55 * h, 0.07 * w, "#fff"); ctx.globalAlpha = 1;
  ctx.restore();
}
function face(ctx, o, t) {
  ctx.globalAlpha = 0.75; circ(ctx, 50, 138, 11, P.cheek); circ(ctx, 150, 138, 11, P.cheek); ctx.globalAlpha = 1;
  const blink = (t % 3.7) < 0.12 && o.mood !== "wow";
  const sy = blink ? 0.1 : (o.mood === "wow" ? 1.15 : 1);
  const look = o.look || 0;
  const px = look * 6 + (look === 0 ? Math.sin(t * 0.7) * 2 : 0), py = o.mood === "cheer" ? -4 : 3;
  for (const ex of [72, 128]) {
    ctx.save(); ctx.translate(ex, 108); ctx.scale(1, sy);
    ell(ctx, 0, 0, 18, 21, "#fff"); ctx.lineWidth = 3; ctx.strokeStyle = P.toothShade; ctx.stroke();
    circ(ctx, px, py, 9, P.pupil); circ(ctx, px + 3, py - 4, 3, "#fff");
    ctx.restore();
  }
  if (o.mood === "wow") {
    ell(ctx, 100, 150, 14, 17, P.mouth); ell(ctx, 100, 156, 8, 5, P.tongue);
    return;
  }
  const open = o.talking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 14)) : (o.mood === "cheer" ? 1 : 0.55);
  const w = 48, h = Math.max(8, 34 * open), x = 76, y = 133, c = Math.min(h * 0.3, 8);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.quadraticCurveTo(x + w, y, x + w, y + c);
  ctx.bezierCurveTo(x + w, y + h * 1.3, x, y + h * 1.3, x, y + c); ctx.quadraticCurveTo(x, y, x + c, y); ctx.closePath();
  ctx.fillStyle = P.mouth; ctx.fill(); ctx.clip();
  circ(ctx, x + w - 18, y + h - 4, 12, P.tongue);
  ctx.restore();
}
function costumeBack(ctx, c, t) {
  if (c === "dinoHood") {
    for (let i = 0; i < 4; i++) tri(ctx, 58 + i * 28, 42 - (i === 1 || i === 2 ? 8 : 0), 30, 34, i % 2 === 0 ? P.green : P.greenLip, (i - 2) * 14 + 7);
    tri(ctx, 18, 190, 40, 60, P.green, -70 + Math.sin(t * 3) * 8);
  } else if (c === "unicorn") {
    [[72, 34], [50, 42], [34, 60], [26, 84], [24, 110]].forEach(([x, y], i) => circ(ctx, x, y, 19, i % 2 === 0 ? P.pink : P.purple));
  } else if (c === "snorkel") {
    capsule(ctx, 100, 104, 176, 10, P.orange);
  } else if (c === "robot") {
    capsule(ctx, 100, 40, 7, 34, P.border);
    ctx.globalAlpha = 0.6 + 0.4 * Math.abs(Math.sin(t * 3)); circ(ctx, 100, 22, 10, P.red);
    ctx.globalAlpha *= 0.5; circ(ctx, 97, 19, 3, "#fff"); ctx.globalAlpha = 1;
  } else if (c === "helmet") {   // jetpack with flickering flames
    for (const x of [16, 184]) {
      const f = 0.8 + 0.25 * Math.abs(Math.sin(t * 18 + x));
      tri(ctx, x, 178 + 17 * f, 22, 34 * f, P.orange, 180);
      tri(ctx, x, 176 + 10 * f, 12, 20 * f, P.yellow, 180);
      fillRR(ctx, x - 15, 98, 30, 76, 12, "#B9C7D1");
      ctx.save(); rrect(ctx, x - 15, 98, 30, 76, 12); ctx.clip(); ctx.fillStyle = P.blue; ctx.fillRect(x - 15, 148, 30, 12); ctx.restore();
    }
  }
}
function costumeFront(ctx, c, t) {
  if (c === "helmet") {
    capsule(ctx, 100, 34, 7, 30, P.border);
    sparkle(ctx, 100, 16, 30, P.yellow, Math.sin(t * 2) * 15);
  } else if (c === "snorkel") {
    rrect(ctx, 41, 79, 118, 58, 22); ctx.fillStyle = "rgba(155,231,255,0.35)"; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = P.orange; ctx.stroke();
    capsule(ctx, 176, 76, 13, 86, P.yellow); capsule(ctx, 176, 34, 17, 14, P.orange);
  } else if (c === "unicorn") {
    tri(ctx, 100, 22, 30, 58, P.yellow);
    for (let i = 0; i < 3; i++) capsule(ctx, 100, 22 + 14 - i * 13, 16 - i * 4, 4, P.yellowLip, -18);
  } else if (c === "robot") {
    for (const x of [14, 186]) { fillRR(ctx, x - 8, 97, 16, 30, 5, P.border); circ(ctx, x, 112, 3.5, P.orange); }
  } else if (c === "propeller") {
    ctx.save(); ctx.beginPath(); ctx.moveTo(44, 59); ctx.bezierCurveTo(44, -6, 156, -6, 156, 59); ctx.closePath(); ctx.clip();
    ctx.fillStyle = P.red; ctx.fillRect(40, 0, 120, 60);
    ctx.fillStyle = P.blue; ctx.fillRect(44, 0, 22, 60); ctx.fillRect(134, 0, 22, 60);
    ctx.fillStyle = P.yellow; ctx.fillRect(87, 0, 26, 60); ctx.restore();
    capsule(ctx, 100, 59, 120, 12, P.redLip); capsule(ctx, 100, 4, 5, 16, P.border);
    ctx.save(); ctx.translate(100, -4); ctx.scale(Math.cos(t * 18) || 0.01, 1);
    ell(ctx, -15, 0, 15, 5, P.green); ell(ctx, 15, 0, 15, 5, P.purple); ctx.restore();
    circ(ctx, 100, -4, 4.5, P.yellow);
  } else if (c === "headphones") {
    ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.strokeStyle = "#2B3440";
    ctx.beginPath(); ctx.arc(100, 96, 84, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.lineCap = "butt";
    for (const x of [18, 182]) { fillRR(ctx, x - 15, 78, 30, 48, 12, "#2B3440"); fillRR(ctx, x - 11, 84, 22, 36, 9, P.yellow); circ(ctx, x, 102, 5, P.yellowLip); }
  } else if (c === "hardHat") {
    halfDome(ctx, 42, 4, 116, 54, P.yellow);
    ctx.fillStyle = P.yellowLip; ctx.fillRect(93, 2, 14, 52); fillRR(ctx, 93, 0, 14, 10, 4, P.yellowLip);
    capsule(ctx, 100, 58, 136, 12, P.yellowLip); capsule(ctx, 100, 56, 136, 10, P.yellow);
    ctx.globalAlpha = 0.5; capsule(ctx, 66, 30, 8, 22, "#fff", 25); ctx.globalAlpha = 1;
  } else if (c === "sunHat") {
    ell(ctx, 100, 58, 84, 15, "#E0A905"); ell(ctx, 100, 55, 84, 13, P.yellow);
    halfDome(ctx, 48, 6, 104, 48, P.yellow);
    ctx.fillStyle = P.teal; ctx.fillRect(48, 43, 104, 10); circ(ctx, 140, 46, 9, P.pink);
  } else if (c === "beret") {
    ctx.save(); ctx.translate(92, 40); ctx.rotate(rad(-10));
    ell(ctx, 0, 4, 65, 23, P.purpleLip); ell(ctx, 0, 0, 65, 23, P.purple); capsule(ctx, 0, -28, 6, 16, P.purpleLip);
    ctx.restore();
  }
}

// ============================================================ mouth picture (where to brush)
const mouthState = { bx: null, by: null };
function drawMouth(ctx, w, h, zoneIdx, theme, t) {
  const zone = ZONES[zoneIdx];
  const oh = h * 0.92, ow = Math.min(w * 0.9, oh * 1.75), lip = h * 0.11;
  const iw = ow - lip * 2, ih = oh - lip * 2, cx = w / 2, cy = h / 2;
  ell(ctx, cx, cy + 5, ow / 2, oh / 2, "#D94F78");
  ell(ctx, cx, cy, ow / 2, oh / 2, "#FF6F96");
  // inside: throat, uvula, tongue
  ctx.save(); ell(ctx, cx, cy, iw / 2, ih / 2); ctx.clip();
  ell(ctx, cx, cy, iw / 2, ih / 2, "#9E2342");
  ell(ctx, cx, cy - ih * 0.02, iw * 0.21, ih * 0.25, "#5C0F25");
  capsule(ctx, cx, cy - ih * 0.2, iw * 0.035, ih * 0.2, "#9E2342");
  const glow = zoneIdx === 7, ts = glow ? 1 + 0.03 * Math.sin(t * 8) : 1, ty = cy + ih * 0.3;
  ell(ctx, cx, ty + 4, iw * 0.25 * ts, ih * 0.26 * ts, "#E86F8C");
  ell(ctx, cx, ty, iw * 0.25 * ts, ih * 0.26 * ts, glow ? theme.light : "#FF8FA8");
  ctx.globalAlpha = 0.08; capsule(ctx, cx, ty - ih * 0.04, 3, ih * 0.18, "#000");
  ctx.globalAlpha = 0.35; capsule(ctx, cx + iw * 0.1, ty - ih * 0.06, iw * 0.08, ih * 0.05, "#fff"); ctx.globalAlpha = 1;
  ctx.restore();
  // lip shine
  for (const [deg, len, op] of [[238, 0.22, 0.5], [60, 0.14, 0.35]]) {
    const a = rad(deg), rx = ow / 2 - lip / 2, ry = oh / 2 - lip / 2;
    ctx.globalAlpha = op;
    capsule(ctx, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, ow * len, lip * 0.3, "#fff", Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180 / Math.PI);
    ctx.globalAlpha = 1;
  }
  // teeth, spaced evenly around each half
  const N = 10, R = 0.84, rx = iw / 2 * R, ry = ih / 2 * R;
  const top = evenAngles(N, Math.PI, Math.PI * 2, rx, ry), bot = evenAngles(N, Math.PI, 0, rx, ry);
  const tw = top.len / N * 0.9;
  for (const isTop of [true, false]) {
    const angles = isTop ? top.angles : bot.angles;
    for (let i = 0; i < N; i++) {
      const a = angles[i];
      const sec = i <= 2 ? "left" : (i <= 6 ? "front" : "right");
      const active = zone.top === isTop && (zone.sec === null || zone.sec === sec);
      const inside = active && zone.sec === null;
      const front = i >= 3 && i <= 6, th = tw * (front ? 1.2 : 1), r = tw * 0.3;
      const rot = Math.atan2(Math.sin(a) / (ih / 2), Math.cos(a) / (iw / 2)) + Math.PI / 2;
      const sc = active ? 1.08 + 0.05 * Math.sin(t * 9 + i) : 1;
      ctx.save(); ctx.translate(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); ctx.rotate(rot); ctx.scale(sc, sc);
      fillRR(ctx, -tw / 2, -th / 2 + 3, tw, th, r, active ? theme.lip : P.toothShade);
      fillRR(ctx, -tw / 2, -th / 2, tw, th, r, active ? theme.primary : "#fff");
      if (inside) { rrect(ctx, -tw / 2, -th / 2, tw, th, r); ctx.setLineDash([3, 3]); ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
    }
  }
  // the toothbrush scrubs over the spot to brush
  const angles = zone.top ? top.angles : bot.angles;
  const a = zone.sec === "left" ? angles[1] : zone.sec === "right" ? angles[N - 2] : (zone.top ? -Math.PI / 2 : Math.PI / 2);
  const sc = zone.sec === null ? 0.45 : 1.15;
  const tx = cx + Math.cos(a) * iw / 2 * sc, tyy = cy + Math.sin(a) * ih / 2 * sc;
  if (mouthState.bx == null) { mouthState.bx = tx; mouthState.by = tyy; }
  mouthState.bx += (tx - mouthState.bx) * 0.12; mouthState.by += (tyy - mouthState.by) * 0.12;
  const tilt = zone.sec === "left" ? (zone.top ? 45 : 135) : zone.sec === "right" ? (zone.top ? -45 : -135) : 90;
  ctx.save(); ctx.translate(mouthState.bx + Math.sin(t * 14) * 10, mouthState.by + Math.cos(t * 7) * 3); ctx.rotate(rad(tilt));
  drawBrush(ctx, h * 0.13, h * 0.5, theme.primary); ctx.restore();
}
const evenCache = {};
function evenAngles(n, a0, a1, rx, ry) {
  const key = [n, a0, a1, rx.toFixed(1), ry.toFixed(1)].join();
  if (evenCache[key]) return evenCache[key];
  const steps = 240, L = [0]; let px = Math.cos(a0) * rx, py = Math.sin(a0) * ry;
  for (let s = 1; s <= steps; s++) {
    const a = a0 + (a1 - a0) * s / steps, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
    L.push(L[s - 1] + Math.hypot(x - px, y - py)); px = x; py = y;
  }
  const len = L[steps], angles = [];
  for (let k = 0; k < n; k++) { const target = len * (k + 0.5) / n; let i = 0; while (i < steps && L[i] < target) i++; angles.push(a0 + (a1 - a0) * i / steps); }
  return (evenCache[key] = { angles, len });
}

// ============================================================ timers
// ---- big countdown ring with Chompy inside
function drawRing(ctx, w, h, sess, t) {
  const th = sess.theme, d = Math.min(w, h - 2, 340), cx = w / 2, cy = h / 2;
  const line = d * 0.085, r = (d - line) / 2, rem = 1 - sess.progress;
  const hurry = sess.remaining <= 10, color = hurry ? P.red : th.primary, lip = hurry ? P.redLip : th.lip;
  ctx.globalAlpha = 0.28; circ(ctx, cx, cy, d / 2 - line / 2, "#000"); ctx.globalAlpha = 1;
  ctx.lineWidth = line; ctx.strokeStyle = P.border; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = rad(-90 + i * 45); ctx.globalAlpha = 0.35; circ(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, line * 0.14, "#fff"); }
  ctx.globalAlpha = 1;
  const a0 = -Math.PI / 2, a1 = a0 + rem * Math.PI * 2;
  if (rem > 0.002) {
    ctx.lineCap = "round";
    ctx.strokeStyle = lip; ctx.beginPath(); ctx.arc(cx, cy + line * 0.14, r, a0, a1); ctx.stroke();
    ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
    ctx.lineWidth = line * 0.18; ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.arc(cx, cy, r + line * 0.26, a0, a1); ctx.stroke();
    ctx.lineCap = "butt";
    circ(ctx, cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, line * 0.45, "#fff");
    ctx.lineWidth = line * 0.18; ctx.strokeStyle = color; ctx.stroke();
  }
  const ms = d * 0.5;
  drawMascot(ctx, cx - ms / 2, cy - ms * 1.15 / 2 - d * 0.03, ms,
    { costume: th.costume, mood: sess.countdown ? "wow" : "happy", talking: AudioEngine.speaking, look: ZONES[sess.zone].look, brushing: true }, t);
  return cy + d / 2;      // where the time pill should sit
}

// ---- Marble Drop: plinko board that is exactly full when time runs out
// The marbles come to rest as a picture. Each one is painted flat on a 100 x 100 square (y runs a little past
// both ends on tall boards), then every marble takes the main color of the spot it lands on.
const MARBLE_PICS = {
  icecream: { bg: "#1E5F8C", draw(c) {
    poly(c, [[28, 52], [72, 52], [50, 100]], "#E8A04C"); poly(c, [[44, 52], [56, 52], [50, 84]], "#C97F2E");
    circ(c, 34, 42, 17, "#FF7EB6"); circ(c, 66, 42, 17, "#7FE0C3"); circ(c, 50, 24, 18, "#FFF4D6"); circ(c, 50, 4, 7, "#FF4B4B"); } },
  ladybug: { bg: "#2F8F3A", draw(c) {
    for (const k of [-1, 1]) { capsule(c, 50 + k * 15, 7, 6, 20, "#1F2B33", k * 35); for (const y of [45, 64, 82]) capsule(c, 50 + k * 42, y, 18, 6, "#1F2B33", 0); }
    circ(c, 50, 24, 19, "#1F2B33"); ell(c, 50, 60, 38, 36, "#FF4B4B"); c.fillStyle = "#1F2B33"; c.fillRect(47, 26, 6, 70);
    for (const k of [-1, 1]) { circ(c, 50 + k * 19, 46, 7.5, "#1F2B33"); circ(c, 50 + k * 21, 70, 7.5, "#1F2B33"); circ(c, 50 + k * 9, 19, 4.5, "#FFFFFF"); } } },
  rainbow: { bg: "#2C6FB5", draw(c) {
    ["#FF4B4B", "#FF9600", "#FFD900", "#58CC02", "#49C0F8", "#B066F0"].forEach((col, i) => { c.beginPath(); c.arc(50, 74, 49 - i * 6.5, Math.PI, 0); c.closePath(); c.fillStyle = col; c.fill(); });
    c.beginPath(); c.arc(50, 74, 10, Math.PI, 0); c.fillStyle = "#2C6FB5"; c.fill();
    for (const x of [17, 83]) { circ(c, x - 9, 80, 9, "#FFFFFF"); circ(c, x + 9, 80, 9, "#FFFFFF"); circ(c, x, 74, 11, "#FFFFFF"); } } },
  mushroom: { bg: "#3F9B4F", draw(c) {
    fillRR(c, 32, 50, 36, 46, 10, "#FFE3B8"); c.beginPath(); c.ellipse(50, 56, 46, 48, 0, Math.PI, 0); c.closePath(); c.fillStyle = "#FF4B4B"; c.fill();
    circ(c, 50, 26, 10, "#FFFFFF"); circ(c, 22, 44, 8, "#FFFFFF"); circ(c, 78, 44, 8, "#FFFFFF");
    for (const x of [42, 58]) ell(c, x, 70, 3.6, 6, "#1F2B33"); } },
  balloon: { bg: "#49B6EE", draw(c) {
    poly(c, [[26, 56], [74, 56], [60, 78], [40, 78]], "#FF9600"); circ(c, 50, 34, 36, "#FF4B4B"); ell(c, 50, 34, 24, 36, "#FFD900"); ell(c, 50, 34, 10, 36, "#B066F0");
    fillRR(c, 38, 80, 24, 17, 3, "#8B5A2B"); } },
  butterfly: { bg: "#7CCB4B", draw(c) {
    for (const k of [-1, 1]) { ell(c, 50 + k * 26, 32, 23, 27, "#B066F0", k * 0.5); ell(c, 50 + k * 21, 72, 18, 20, "#FF7EB6", -k * 0.4); circ(c, 50 + k * 28, 31, 10, "#FFD900"); circ(c, 50 + k * 22, 73, 7, "#FFFFFF"); capsule(c, 50 + k * 8, 6, 5, 18, "#1F2B33", k * 25); }
    capsule(c, 50, 52, 10, 76, "#1F2B33"); } },
  watermelon: { bg: "#FFC84A", draw(c) {
    c.beginPath(); c.arc(50, 26, 50, 0, Math.PI); c.closePath(); c.fillStyle = "#2F9E36"; c.fill();
    c.beginPath(); c.arc(50, 26, 42, 0, Math.PI); c.closePath(); c.fillStyle = "#D9F7C9"; c.fill();
    c.beginPath(); c.arc(50, 26, 35, 0, Math.PI); c.closePath(); c.fillStyle = "#FF4B5C"; c.fill();
    for (const [x, y] of [[30, 35], [50, 35], [70, 35], [40, 48], [60, 48]]) circ(c, x, y, 4.6, "#1F2B33"); } },
  snowman: { bg: "#2C5FA8", draw(c) {
    circ(c, 50, 76, 27, "#FFFFFF"); circ(c, 50, 38, 20, "#FFFFFF"); c.fillStyle = "#1F2B33"; c.fillRect(28, 17, 44, 7); c.fillRect(36, -4, 28, 22);
    c.fillStyle = "#FF4B4B"; c.fillRect(30, 52, 40, 8); c.fillRect(60, 54, 9, 22); c.fillStyle = "#FF4B4B"; c.fillRect(36, 11, 28, 6);
    for (const x of [41, 59]) circ(c, x, 33, 4.6, "#1F2B33"); circ(c, 50, 43, 4.6, "#FF9600"); for (const y of [72, 86]) circ(c, 48, y, 4.6, "#1F2B33"); } },
};
const MARBLE_ORDER = ["icecream", "ladybug", "rainbow", "mushroom", "balloon", "butterfly", "watermelon", "snowman"];
function poly(ctx, pts, fill) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
/** the color each marble needs: the one covering most of its spot */
function marblePaint(id, slots, w, h, d) {
  const pic = MARBLE_PICS[id], c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h);
  const x = c.getContext("2d", { willReadFrequently: true }), k = Math.min(w * 0.94, h * 0.84) / 100;
  x.fillStyle = pic.bg; x.fillRect(0, 0, w, h);
  x.translate(w / 2 - 50 * k, h * 0.53 - 50 * k); x.scale(k, k); pic.draw(x);
  const px = x.getImageData(0, 0, c.width, c.height).data;
  return slots.map(([sx, sy]) => {
    const votes = {};
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) {
      const u = Math.round(sx + a * d * 0.13), v = Math.round(sy + b * d * 0.13);
      if (u < 0 || v < 0 || u >= c.width || v >= c.height) continue;
      const i = (v * c.width + u) * 4, col = "#" + [px[i], px[i + 1], px[i + 2]].map(n => n.toString(16).padStart(2, "0")).join("");
      votes[col] = (votes[col] || 0) + 1;
    }
    const main = Object.keys(votes).sort((p, q) => votes[q] - votes[p])[0] || pic.bg;
    return [main, shade(main)];
  });
}
let plinkoCache = null;
function plinkoModel(w, h, duration, pet) {
  const key = [Math.round(w), Math.round(h), duration, pet].join();
  if (plinkoCache && plinkoCache.key === key) return plinkoCache;
  const rnd = seeded(42), d = Math.max(14, Math.min(w / 16, h / 15));
  const cols = Math.floor(w / d), x0 = (w - cols * d) / 2 + d / 2, slots = [];
  for (let y = h - d / 2, row = 0; y > d * 0.4; y -= d * 0.866, row++) {
    const n = row % 2 === 0 ? cols : cols - 1, sx = row % 2 === 0 ? x0 : x0 + d / 2;
    const rowSlots = []; for (let c = 0; c < n; c++) rowSlots.push([sx + c * d, y]);
    slots.push(...shuffle(rowSlots, rnd));
  }
  const mx = (w - Math.floor(w / d) * d) / 2, maxM = Math.floor((w - mx) / d), pegRows = [], pegs = [];
  for (let py = d * 1.8, pr = 0; py < h - d * 1.2; py += d * 1.6, pr++) {
    const ms = []; for (let m = 1; m < maxM; m++) if (m % 2 === (pr % 2 === 0 ? 1 : 0)) ms.push(m);
    pegRows.push({ y: py, ms }); ms.forEach(m => pegs.push([mx + m * d, py]));
  }
  const finish = duration * 0.985, marbles = [], paint = marblePaint(pet, slots, w, h, d);
  slots.forEach((slot, i) => {
    const rows = pegRows.filter(r => r.y < slot[1] - d * 0.9);
    let pts;
    if (!rows.length) pts = [[slot[0], -d], slot];
    else {
      const ms = new Array(rows.length), last = rows.length - 1;
      ms[last] = rows[last].ms.reduce((b, m) => Math.abs(mx + m * d - slot[0]) < Math.abs(mx + b * d - slot[0]) ? m : b, rows[last].ms[0]);
      for (let k = last - 1; k >= 0; k--) {
        const opts = rows[k].ms.filter(m => Math.abs(m - ms[k + 1]) === 1);
        ms[k] = opts.length ? opts[Math.floor(rnd() * opts.length)] : rows[k].ms[0];
      }
      pts = [[mx + ms[0] * d, -d], ...rows.map((r, k) => [mx + ms[k] * d, r.y - d * 0.55]), slot];
    }
    let cum = [0];
    for (let k = 1; k < pts.length; k++) {
      const dist = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]) / d;
      cum.push(cum[k - 1] + (k === 1 ? 0.2 + dist * 0.035 : k === pts.length - 1 ? 0.1 + dist * 0.05 : 0.13));
    }
    const land = (i + 1) / slots.length * finish; let fall = cum[cum.length - 1];
    if (fall > land) { cum = cum.map(c => c * land / fall); fall = land; }
    marbles.push({ slot, pts, cum, land, start: land - fall, color: paint[i] });
  });
  return (plinkoCache = { key, d, pegs, marbles, finish });
}
function marblePos(m, e, d) {
  if (e >= m.land) return m.slot;
  const u = e - m.start; let k = 0;
  while (k < m.cum.length - 2 && u >= m.cum[k + 1]) k++;
  const f = Math.min(Math.max((u - m.cum[k]) / Math.max(m.cum[k + 1] - m.cum[k], 1e-4), 0), 1);
  const [ax, ay] = m.pts[k], [bx, by] = m.pts[k + 1], x = ax + (bx - ax) * f;
  return k === 0 ? [x, ay + (by - ay) * f * f] : [x, ay + (by - ay) * f - Math.sin(Math.PI * f) * d * 0.45];
}
function drawMarble(ctx, x, y, r, ci) {
  const [main, lip] = MARBLES[ci % MARBLES.length];
  circ(ctx, x, y, r, lip); circ(ctx, x, y - r * 0.12, r * 0.86, main);
  ctx.globalAlpha = 0.75; circ(ctx, x - r * 0.38, y - r * 0.45, r * 0.24, "#fff"); ctx.globalAlpha = 1;
}
function drawPlinko(ctx, w, h, sess) {
  fillRR(ctx, 0, 5, w, h - 5, 24, P.border); fillRR(ctx, 0, 0, w, h - 5, 24, P.card);
  rrect(ctx, 2, 2, w - 4, h - 9, 22); ctx.lineWidth = 4; ctx.strokeStyle = P.border; ctx.stroke();
  const iw = w - 20, ih = h - 25, m = plinkoModel(iw, ih, sess.duration, sess.pet), e = sess.elapsed;
  ctx.save(); rrect(ctx, 10, 10, iw, ih, 16); ctx.clip(); ctx.translate(10, 10);
  const pr = m.d * 0.17;
  for (const [x, y] of m.pegs) { circ(ctx, x, y + 2, pr, P.border); ctx.globalAlpha = 0.85; circ(ctx, x, y, pr, "#fff"); ctx.globalAlpha = 1; }
  for (const mb of m.marbles) { if (mb.start > e) break; const [x, y] = marblePos(mb, e, m.d); drawMarbleC(ctx, x, y, m.d / 2, mb.color[0], mb.color[1]); }
  ctx.restore();
  const landed = Math.floor(Math.min(Math.max(e / m.finish, 0), 1) * m.marbles.length);
  if (landed > (sess.landed || 0)) AudioEngine.playQuiet("clack", 0.06);
  sess.landed = landed;
  return h - 5;
}

// ---- pet-shaped jars for the sand timers
const JARS = {
  cat: { aspect: 0.85, add: [["e", 0.08, 0.36, 0.92, 1.0], ["e", 0.14, 0.08, 0.86, 0.62], ["p", [[0.18, 0.26], [0.2, 0], [0.4, 0.12]]], ["p", [[0.82, 0.26], [0.8, 0], [0.6, 0.12]]]], cut: [], mouth: 0.5 },
  dog: { aspect: 0.85, add: [["e", 0.12, 0.44, 0.88, 1.0], ["e", 0.2, 0.06, 0.8, 0.58], ["e", 0.04, 0.1, 0.3, 0.5], ["e", 0.7, 0.1, 0.96, 0.5]], cut: [], mouth: 0.5 },
  shark: { aspect: 1.35, add: [["e", 0.02, 0.3, 0.8, 0.88], ["p", [[0.34, 0.36], [0.5, 0.02], [0.6, 0.36]]], ["p", [[0.72, 0.58], [0.98, 0.22], [0.9, 0.58], [0.98, 0.94]]], ["p", [[0.32, 0.8], [0.28, 0.99], [0.5, 0.82]]]], cut: [], mouth: 0.42 },
  bunny: { aspect: 0.75, add: [["e", 0.14, 0.44, 0.86, 1.0], ["e", 0.2, 0.2, 0.8, 0.68], ["e", 0.24, 0.0, 0.42, 0.44], ["e", 0.58, 0.0, 0.76, 0.44]], cut: [], mouth: 0.5 },
  owl: { aspect: 0.8, add: [["e", 0.1, 0.12, 0.9, 1.0], ["p", [[0.12, 0.34], [0.14, 0.0], [0.4, 0.18]]], ["p", [[0.88, 0.34], [0.86, 0.0], [0.6, 0.18]]]], cut: [], mouth: 0.5 },
  turtle: { aspect: 1.4, add: [["e", 0.1, 0.16, 0.8, 0.84], ["e", 0.72, 0.36, 0.98, 0.62], ["e", 0.14, 0.68, 0.32, 0.96], ["e", 0.56, 0.68, 0.74, 0.96], ["p", [[0.12, 0.54], [0.0, 0.6], [0.14, 0.64]]]], cut: [], mouth: 0.45 },
  bear: { aspect: 0.95, add: [["e", 0.08, 0.14, 0.92, 1.0], ["e", 0.04, 0.0, 0.34, 0.32], ["e", 0.66, 0.0, 0.96, 0.32]], cut: [], mouth: 0.5 },
  fish: { aspect: 1.4, add: [["e", 0.02, 0.18, 0.74, 0.86], ["p", [[0.66, 0.52], [1.0, 0.14], [0.9, 0.52], [1.0, 0.9]]], ["p", [[0.28, 0.24], [0.42, 0.02], [0.58, 0.22]]]], cut: [], mouth: 0.4 },
  penguin: { aspect: 0.78, add: [["e", 0.14, 0.04, 0.86, 0.96], ["e", 0.0, 0.38, 0.24, 0.78], ["e", 0.76, 0.38, 1.0, 0.78], ["e", 0.2, 0.88, 0.46, 1.0], ["e", 0.54, 0.88, 0.8, 1.0]], cut: [], mouth: 0.5 },
  pig: { aspect: 1.0, add: [["e", 0.08, 0.14, 0.92, 0.98], ["p", [[0.14, 0.34], [0.1, 0.0], [0.42, 0.18]]], ["p", [[0.86, 0.34], [0.9, 0.0], [0.58, 0.18]]]], cut: [], mouth: 0.5 },
  frog: { aspect: 1.25, add: [["e", 0.04, 0.24, 0.96, 1.0], ["e", 0.1, 0.0, 0.42, 0.42], ["e", 0.58, 0.0, 0.9, 0.42]], cut: [], mouth: 0.5 },
  elephant: { aspect: 1.1, add: [["e", 0.16, 0.06, 0.84, 0.78], ["e", 0.0, 0.08, 0.38, 0.68], ["e", 0.62, 0.08, 1.0, 0.68], ["e", 0.42, 0.5, 0.58, 1.0]], cut: [], mouth: 0.5 },
  fox: { aspect: 0.95, add: [["e", 0.08, 0.24, 0.92, 0.86], ["p", [[0.1, 0.5], [0.08, 0.0], [0.44, 0.3]]], ["p", [[0.9, 0.5], [0.92, 0.0], [0.56, 0.3]]], ["p", [[0.24, 0.72], [0.5, 1.0], [0.76, 0.72]]]], cut: [], mouth: 0.5 },
  mouse: { aspect: 1.15, add: [["e", 0.2, 0.3, 0.8, 0.98], ["e", 0.0, 0.0, 0.42, 0.48], ["e", 0.58, 0.0, 1.0, 0.48]], cut: [], mouth: 0.5 },
  octopus: { aspect: 0.95, add: [["e", 0.14, 0.0, 0.86, 0.66], ["e", 0.04, 0.46, 0.2, 0.98], ["e", 0.22, 0.5, 0.38, 1.0], ["e", 0.42, 0.52, 0.58, 1.0], ["e", 0.62, 0.5, 0.78, 1.0], ["e", 0.8, 0.46, 0.96, 0.98]], cut: [], mouth: 0.5 },
  whale: { aspect: 1.45, add: [["e", 0.0, 0.26, 0.8, 0.98], ["p", [[0.7, 0.62], [0.98, 0.2], [0.9, 0.5], [1.0, 0.36], [0.86, 0.72]]], ["p", [[0.24, 0.3], [0.17, 0.02], [0.28, 0.12], [0.33, 0.0], [0.34, 0.3]]]], cut: [], mouth: 0.42 },
  crab: { aspect: 1.3, add: [["e", 0.2, 0.4, 0.8, 1.0], ["e", 0.01, 0.06, 0.27, 0.44], ["e", 0.73, 0.06, 0.99, 0.44],
    ["p", [[0.26, 0.66], [0.1, 0.42], [0.2, 0.36], [0.34, 0.54]]], ["p", [[0.74, 0.66], [0.9, 0.42], [0.8, 0.36], [0.66, 0.54]]],
    ["e", 0.37, 0.22, 0.47, 0.52], ["e", 0.53, 0.22, 0.63, 0.52], ["e", 0.07, 0.68, 0.27, 0.78], ["e", 0.73, 0.68, 0.93, 0.78], ["e", 0.1, 0.82, 0.3, 0.92], ["e", 0.7, 0.82, 0.9, 0.92]],
    cut: [[[0.14, 0.26], [0.09, 0], [0.2, 0]], [[0.86, 0.26], [0.8, 0], [0.91, 0]]], mouth: 0.5 },
};
function jarShapePath(ctx, spec, list, x, y, w, h) {
  ctx.beginPath();
  for (const s of list) {
    if (s[0] === "e") { const [, x0, y0, x1, y1] = s; ctx.moveTo(x + x1 * w, y + (y0 + y1) / 2 * h); ctx.ellipse(x + (x0 + x1) / 2 * w, y + (y0 + y1) / 2 * h, (x1 - x0) / 2 * w, (y1 - y0) / 2 * h, 0, 0, Math.PI * 2); }
    else { const pts = s[1]; ctx.moveTo(x + pts[0][0] * w, y + pts[0][1] * h); for (const p of pts.slice(1)) ctx.lineTo(x + p[0] * w, y + p[1] * h); ctx.closePath(); }
  }
}
const jarCache = {};
/** offscreen pieces for a jar at a given size: the shape mask, its outline, and how full it is at each height */
function jarAssets(pet, w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2), key = [pet, Math.round(w), Math.round(h), dpr].join();
  if (jarCache[key]) return jarCache[key];
  const spec = JARS[pet], pad = 8;
  const mk = () => { const c = document.createElement("canvas"); c.width = Math.ceil((w + pad * 2) * dpr); c.height = Math.ceil((h + pad * 2) * dpr); const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, x]; };
  const [mask, mctx] = mk();
  mctx.fillStyle = "#fff"; jarShapePath(mctx, spec, spec.add.map(s => s), pad, pad, w, h); mctx.fill("nonzero");
  // the shape is a union of ellipses and triangles; fill each separately so overlaps never cancel out
  for (const s of spec.add) { jarShapePath(mctx, spec, [s], pad, pad, w, h); mctx.fill(); }
  mctx.globalCompositeOperation = "destination-out";
  for (const c of spec.cut) { jarShapePath(mctx, spec, [["p", c]], pad, pad, w, h); mctx.fill(); }
  mctx.globalCompositeOperation = "source-over";
  // outline: grow the mask a few pixels in every direction, then cut the mask back out
  const [outline, octx] = mk();
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; octx.drawImage(mask, Math.cos(a) * 3.2, Math.sin(a) * 3.2, mask.width / dpr, mask.height / dpr); }
  octx.globalCompositeOperation = "destination-out"; octx.drawImage(mask, 0, 0, mask.width / dpr, mask.height / dpr);
  // area below each height, from the mask pixels
  const img = mctx.getImageData(0, 0, mask.width, mask.height).data, rows = [];
  const y0 = Math.round(pad * dpr), y1 = Math.round((pad + h) * dpr);
  for (let y = y0; y < y1; y++) { let n = 0; for (let x = 0; x < mask.width; x += 2) if (img[(y * mask.width + x) * 4 + 3] > 128) n++; rows.push(n); }
  const total = rows.reduce((a, b) => a + b, 0) || 1, cum = [];
  let acc = 0; for (let i = rows.length - 1; i >= 0; i--) { acc += rows[i]; cum.push(acc / total); }
  const level = f => {     // fraction full -> distance from the jar top
    if (f <= 0) return h; if (f >= 1) return 0;
    let i = 0; while (i < cum.length - 1 && cum[i] < f) i++;
    const prev = i ? cum[i - 1] : 0, within = (f - prev) / Math.max(cum[i] - prev, 1e-4);
    return h - (i + within) / cum.length * h;
  };
  const [tmp, tctx] = mk();
  return (jarCache[key] = { mask, outline, tmp, tctx, level, pad, dpr });
}
function jarRect(pet, w, h, top = 26) {
  const a = JARS[pet].aspect, availH = h - top - 6;
  let jw = Math.min(w, availH * a), jh = jw / a;
  if (jh > availH) { jh = availH; jw = jh * a; }
  return { x: (w - jw) / 2, y: top, w: jw, h: jh };
}
function drawJarFace(ctx, pet, x, y, w, h) {
  const e = Math.min(w, h) * 0.07, P_ = (u, v) => [x + u * w, y + v * h];
  const eye = (u, v, s = 1) => { const [cx, cy] = P_(u, v), E = e * s; circ(ctx, cx, cy, E * 0.75, "#fff"); circ(ctx, cx, cy, E / 2, P.pupil); circ(ctx, cx + E * 0.15, cy - E * 0.2, E * 0.17, "#fff"); };
  const smile = (u, v, r, a0 = 0, a1 = Math.PI) => { const [cx, cy] = P_(u, v); ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.lineWidth = Math.max(2, e * 0.25); ctx.lineCap = "round"; ctx.strokeStyle = P.ink; ctx.stroke(); ctx.lineCap = "butt"; };
  if (pet === "cat" || pet === "dog") {
    eye(0.38, 0.3); eye(0.62, 0.3);
    const [nx, ny] = P_(0.5, 0.39); ell(ctx, nx, ny, e * 0.55, e * 0.37, pet === "cat" ? P.pink : P.ink);
    smile(0.5, 0.42, e * 0.7);
  } else if (pet === "crab") {
    eye(0.42, 0.31, 0.8); eye(0.58, 0.31, 0.8); smile(0.5, 0.64, e * 1.1);
    ctx.globalAlpha = 0.7; for (const u of [0.36, 0.64]) { const [cx, cy] = P_(u, 0.68); ell(ctx, cx, cy, e * 0.6, e * 0.35, P.pink); } ctx.globalAlpha = 1;
  } else if (pet === "bunny") {
    eye(0.4, 0.42); eye(0.6, 0.42);
    const [nx, ny] = P_(0.5, 0.5); ell(ctx, nx, ny, e * 0.5, e * 0.34, P.pink); smile(0.5, 0.53, e * 0.6);
  } else if (pet === "owl") {
    for (const u of [0.34, 0.66]) { const [cx, cy] = P_(u, 0.36); circ(ctx, cx, cy, e * 1.6, "rgba(255,255,255,0.85)"); }
    eye(0.34, 0.36, 1.5); eye(0.66, 0.36, 1.5);
    const [bx, by] = P_(0.5, 0.48); tri(ctx, bx, by, e * 1.1, e * 1.1, P.orange, 180);
  } else if (pet === "bear") {
    eye(0.36, 0.46); eye(0.64, 0.46);
    const [mx, my] = P_(0.5, 0.64); ell(ctx, mx, my, e * 1.6, e * 1.15, "rgba(255,255,255,0.75)");
    ell(ctx, mx, my - e * 0.45, e * 0.6, e * 0.4, P.ink); smile(0.5, 0.65, e * 0.55);
  } else if (pet === "penguin") {
    const [bx, by] = P_(0.5, 0.62); ell(ctx, bx, by, w * 0.2, h * 0.24, "rgba(255,255,255,0.28)");
    eye(0.4, 0.28); eye(0.6, 0.28);
    const [kx, ky] = P_(0.5, 0.38); tri(ctx, kx, ky, e * 1.0, e * 0.9, P.orange, 180);
    ctx.globalAlpha = 0.7; for (const u of [0.32, 0.68]) { const [cx, cy] = P_(u, 0.38); ell(ctx, cx, cy, e * 0.5, e * 0.3, P.pink); } ctx.globalAlpha = 1;
  } else if (pet === "pig") {
    eye(0.36, 0.4); eye(0.64, 0.4);
    const [sx, sy] = P_(0.5, 0.6); ell(ctx, sx, sy, e * 1.6, e * 1.1, "rgba(255,170,200,0.9)");
    ell(ctx, sx - e * 0.55, sy, e * 0.25, e * 0.4, P.ink); ell(ctx, sx + e * 0.55, sy, e * 0.25, e * 0.4, P.ink);
    smile(0.5, 0.74, e * 0.6);
  } else if (pet === "frog") {
    eye(0.26, 0.2, 1.4); eye(0.74, 0.2, 1.4);
    smile(0.5, 0.5, e * 3, 0.35, Math.PI - 0.35);
    ctx.globalAlpha = 0.7; for (const u of [0.2, 0.8]) { const [cx, cy] = P_(u, 0.64); ell(ctx, cx, cy, e * 0.8, e * 0.45, P.pink); } ctx.globalAlpha = 1;
  } else if (pet === "elephant") {
    eye(0.38, 0.34); eye(0.62, 0.34);
    ctx.globalAlpha = 0.7; for (const u of [0.3, 0.7]) { const [cx, cy] = P_(u, 0.48); ell(ctx, cx, cy, e * 0.6, e * 0.35, P.pink); } ctx.globalAlpha = 1;
    smile(0.36, 0.5, e * 0.5, 0.3, 2.2);
  } else if (pet === "fox") {
    const [cx, cy] = P_(0.5, 0.78); ell(ctx, cx, cy, w * 0.2, h * 0.12, "rgba(255,255,255,0.55)");
    eye(0.36, 0.54); eye(0.64, 0.54);
    const [nx, ny] = P_(0.5, 0.8); ell(ctx, nx, ny, e * 0.5, e * 0.36, P.ink); smile(0.5, 0.82, e * 0.6);
  } else if (pet === "mouse") {
    for (const u of [0.21, 0.79]) { const [cx, cy] = P_(u, 0.24); circ(ctx, cx, cy, w * 0.11, "rgba(255,170,200,0.6)"); }
    eye(0.4, 0.58); eye(0.6, 0.58);
    const [nx, ny] = P_(0.5, 0.72); circ(ctx, nx, ny, e * 0.45, P.pink); smile(0.5, 0.75, e * 0.55);
    ctx.strokeStyle = P.ink; ctx.lineWidth = Math.max(1.5, e * 0.15); ctx.globalAlpha = 0.6;
    for (const sx of [-1, 1]) for (const dy of [-0.4, 0.4]) { ctx.beginPath(); ctx.moveTo(nx + sx * e * 0.8, ny); ctx.lineTo(nx + sx * e * 2.6, ny + dy * e); ctx.stroke(); }
    ctx.globalAlpha = 1;
  } else if (pet === "octopus") {
    eye(0.38, 0.34); eye(0.62, 0.34); smile(0.5, 0.44, e * 0.8);
    ctx.globalAlpha = 0.7; for (const u of [0.28, 0.72]) { const [cx, cy] = P_(u, 0.46); ell(ctx, cx, cy, e * 0.6, e * 0.35, P.pink); } ctx.globalAlpha = 1;
  } else if (pet === "whale") {
    eye(0.18, 0.56); smile(0.16, 0.64, e * 1.4, 0.3, 2.6);
    ctx.globalAlpha = 0.7; const [cx, cy] = P_(0.3, 0.7); ell(ctx, cx, cy, e * 0.7, e * 0.4, P.pink); ctx.globalAlpha = 1;
  } else if (pet === "turtle") {
    eye(0.88, 0.45, 0.8); smile(0.86, 0.5, e * 0.8, 0.2, 2.4);
  } else if (pet === "fish") {
    eye(0.18, 0.44); smile(0.12, 0.54, e * 1.1, 0.4, 2.6);
  } else {
    eye(0.18, 0.5); smile(0.16, 0.56, e * 1.5, 0.3, 2.8);
    ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const [cx, cy] = P_(0.32 + i * 0.035, 0.55); capsule(ctx, cx, cy, 3, h * 0.1, P.ink); } ctx.globalAlpha = 1;
  }
}
function sandSurface(ctx, x0, x1, y, phase, mound) {
  ctx.beginPath();
  for (let x = x0 - 4, first = true; x <= x1 + 6; x += 6) {
    let yy = y + Math.sin(x / 22 + phase) * 4;
    if (mound != null) yy -= 9 * Math.exp(-(((x - mound) / 22) ** 2));
    first ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); first = false;
  }
}
/** sand jar: `fill` is 0...1; when `live` it pours with a stream and wavy layers (one per zone) */
function drawSandJar(ctx, pet, R, fill, t, opts = {}) {
  const A = jarAssets(pet, R.w, R.h), { pad, dpr } = A, live = !!opts.live;
  const show = opts.show == null ? 1 : opts.show;     // 0 = only the sand is visible (mystery shape)
  const cw = A.mask.width / dpr, chh = A.mask.height / dpr, ox = R.x - pad, oy = R.y - pad;
  // shadow + glass
  const tc = A.tctx; tc.clearRect(0, 0, cw, chh);
  tc.globalCompositeOperation = "source-over"; tc.drawImage(A.mask, 0, 0, cw, chh);
  tc.globalCompositeOperation = "source-in"; tc.fillStyle = "rgba(0,0,0,0.25)"; tc.fillRect(0, 0, cw, chh);
  ctx.globalAlpha = show; ctx.drawImage(A.tmp, ox, oy + 5, cw, chh); ctx.globalAlpha = 1;
  tc.globalCompositeOperation = "source-over"; tc.clearRect(0, 0, cw, chh); tc.drawImage(A.mask, 0, 0, cw, chh);
  tc.globalCompositeOperation = "source-in"; tc.fillStyle = opts.glass || "rgba(255,255,255,0.1)"; tc.fillRect(0, 0, cw, chh);
  ctx.globalAlpha = show; ctx.drawImage(A.tmp, ox, oy, cw, chh); ctx.globalAlpha = 1;
  // sand layers, masked to the jar
  const layers = live ? 8 : 4, cur = live ? Math.min(Math.floor(fill * 8), 7) : layers - 1;
  const streamX = R.x + R.w * (JARS[pet].mouth + (live ? 0.1 * Math.sin(t * 0.5) : 0));
  if (fill > 0) {
    tc.globalCompositeOperation = "source-over"; tc.clearRect(0, 0, cw, chh);
    for (let k = cur; k >= 0; k--) {
      const f = live ? (k === cur ? fill : (k + 1) / 8) : fill * (k + 1) / layers;
      const top = pad + (live ? A.level(f) : R.h * (1 - f));
      if (live) sandSurface(tc, pad, pad + R.w, top, k * 1.7, k === cur && opts.pouring ? streamX - ox : null);
      else { tc.beginPath(); tc.moveTo(0, top); tc.lineTo(cw, top); }
      tc.lineTo(cw, chh); tc.lineTo(0, chh); tc.closePath(); tc.fillStyle = RAINBOW[k]; tc.fill();
      if (live) { sandSurface(tc, pad, pad + R.w, top, k * 1.7, k === cur && opts.pouring ? streamX - ox : null); tc.lineWidth = 3; tc.strokeStyle = "rgba(255,255,255,0.35)"; tc.stroke(); }
    }
    tc.globalCompositeOperation = "destination-in"; tc.drawImage(A.mask, 0, 0, cw, chh);
    tc.globalCompositeOperation = "source-over";
    ctx.drawImage(A.tmp, ox, oy, cw, chh);
  }
  // pouring stream
  if (live && opts.pouring) {
    const level = R.y + A.level(fill), col = RAINBOW[cur];
    fillRR(ctx, streamX - 3, 0, 6, Math.max(level - 4, 0), 3, col);
    for (let g = 0; g < 10; g++) {
      const span = Math.max(level, 1), gy = (t * 260 + g * span / 10) % span;
      circ(ctx, streamX + Math.sin(g * 2.3 + t * 3) * 5, gy, 2, col);
    }
  }
  if (show <= 0) return;
  ctx.globalAlpha = 0.92 * show; ctx.drawImage(A.outline, ox, oy, cw, chh);
  if (live) { ctx.globalAlpha = 0.4 * show; capsule(ctx, R.x + R.w * 0.2, R.y + R.h * 0.62, 9, R.h * 0.22, "#fff", 12); }
  ctx.globalAlpha = show; drawJarFace(ctx, pet, R.x, R.y, R.w, R.h); ctx.globalAlpha = 1;
}
function drawSandTimer(ctx, w, h, sess, t) {
  const R = jarRect(sess.pet, w, h);
  const show = sess.theme.mystery ? Math.min(Math.max((sess.progress - 0.955) / 0.03, 0), 1) : 1;
  drawSandJar(ctx, sess.pet, R, sess.progress, t, { live: true, pouring: sess.progress < 1 && !sess.paused, show });
  return R.y + R.h;
}

// ---- Secret Picture: tiles flip to reveal a cat or puppy
const picCache = {};
function petPicture(pet, w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2), key = [pet, Math.round(w), Math.round(h), dpr].join();
  if (picCache[key]) return picCache[key];
  const c = document.createElement("canvas"); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
  const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bgCol = { cat: "#FFE8A3", dog: "#BDE8FF", bunny: "#D9F7C9", panda: "#FFD6E5", fox: "#CDEBFF", frog: "#FFF1B8" }[pet] || "#FFE8A3";
  const rayCol = { cat: "#FFD36B", dog: "#8FD3FF", bunny: "#B4EC98", panda: "#FFB3CF", fox: "#9FD6FF", frog: "#FFE07A" }[pet] || "#FFD36B";
  x.fillStyle = bgCol; x.fillRect(0, 0, w, h);
  // sunburst rays fill the whole picture
  const cx = w / 2, cy = h * 0.56, R = Math.hypot(w, h);
  x.fillStyle = rayCol;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R, a, a + Math.PI / 16); x.closePath(); x.fill(); }
  // soft glow behind the face
  const glow = x.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.6);
  glow.addColorStop(0, "rgba(255,255,255,0.75)"); glow.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = glow; x.fillRect(0, 0, w, h);
  // hearts and sparkles all around the edges
  for (let i = 0; i < 18; i++) {
    const a = hash(i * 7 + 40), b = hash(i * 13 + 41), cc = hash(i * 17 + 42);
    const px = w * (0.04 + 0.92 * b), py = h * (0.03 + 0.94 * cc);
    if (i % 2 === 0) { x.globalAlpha = 0.8; heart(x, px, py, 16 + a * 18, P.pink); }
    else { x.globalAlpha = 0.9; sparkle(x, px, py, 18 + a * 14, "#fff"); }
  }
  x.globalAlpha = 1;
  // the animal, as big as the picture allows
  const s = Math.min(w * 1.08, h * 0.86);
  drawPetFace(x, pet, cx - s / 2, cy - s / 2, s);
  return (picCache[key] = c);
}
function heart(ctx, cx, cy, s, fill) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s / 20, s / 20); ctx.beginPath();
  ctx.moveTo(0, 6); ctx.bezierCurveTo(-10, -2, -8, -10, 0, -5); ctx.bezierCurveTo(8, -10, 10, -2, 0, 6);
  ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}
function drawPetFace(ctx, pet, x, y, s) {
  const A = (u, v) => [x + u * s, y + v * s];
  const eyes = (v, spread) => { for (const k of [-1, 1]) { const [cx, cy] = A(0.5 + k * spread, v); ell(ctx, cx, cy, s * 0.055, s * 0.07, P.ink); circ(ctx, cx + s * 0.015, cy - s * 0.03, s * 0.02, "#fff"); } };
  const cheeks = v => { ctx.globalAlpha = 0.6; for (const k of [-1, 1]) { const [cx, cy] = A(0.5 + k * 0.25, v); ell(ctx, cx, cy, s * 0.05, s * 0.03, P.pink); } ctx.globalAlpha = 1; };
  if (pet === "bunny") {
    const fur = "#F4F1FA", furLip = "#D9D2E8";
    for (const [u, d] of [[0.36, -8], [0.64, 8]]) { ell(ctx, ...A(u, 0.22), s * 0.09, s * 0.23, fur, rad(d)); ell(ctx, ...A(u, 0.24), s * 0.045, s * 0.16, P.cheek, rad(d)); }
    const [hx, hy] = A(0.5, 0.62); ell(ctx, hx, hy + s * 0.02, s * 0.36, s * 0.3, furLip); ell(ctx, hx, hy, s * 0.36, s * 0.3, fur);
    eyes(0.58, 0.14); cheeks(0.7);
    ell(ctx, ...A(0.5, 0.68), s * 0.04, s * 0.028, P.pink);
    fillRR(ctx, ...A(0.465, 0.73), s * 0.035, s * 0.06, 3, "#fff"); fillRR(ctx, ...A(0.5, 0.73), s * 0.035, s * 0.06, 3, "#fff");
    ctx.lineWidth = s * 0.012; ctx.strokeStyle = P.ink; ctx.lineCap = "round";
    for (const k of [-1, 1]) { const [cx, cy] = A(0.5 + k * 0.03, 0.705); ctx.beginPath(); ctx.arc(cx, cy, s * 0.03, 0.2, Math.PI - 0.2); ctx.stroke(); }
    ctx.lineCap = "butt";
    return;
  }
  if (pet === "panda") {
    const [hx, hy] = A(0.5, 0.58);
    circ(ctx, ...A(0.24, 0.3), s * 0.11, P.ink); circ(ctx, ...A(0.76, 0.3), s * 0.11, P.ink);
    ell(ctx, hx, hy + s * 0.02, s * 0.4, s * 0.34, "#D9DEE2"); ell(ctx, hx, hy, s * 0.4, s * 0.34, "#FFFFFF");
    ell(ctx, ...A(0.35, 0.56), s * 0.09, s * 0.12, P.ink, rad(25)); ell(ctx, ...A(0.65, 0.56), s * 0.09, s * 0.12, P.ink, rad(-25));
    for (const u of [0.36, 0.64]) { circ(ctx, ...A(u, 0.55), s * 0.035, "#fff"); circ(ctx, ...A(u, 0.555), s * 0.022, P.ink); circ(ctx, ...A(u + 0.008, 0.545), s * 0.008, "#fff"); }
    cheeks(0.7);
    ell(ctx, ...A(0.5, 0.67), s * 0.05, s * 0.032, P.ink);
    ctx.lineWidth = s * 0.014; ctx.strokeStyle = P.ink; ctx.lineCap = "round";
    for (const k of [-1, 1]) { const [cx, cy] = A(0.5 + k * 0.035, 0.71); ctx.beginPath(); ctx.arc(cx, cy, s * 0.035, 0, Math.PI); ctx.stroke(); }
    ctx.lineCap = "butt";
    return;
  }
  if (pet === "fox") {
    const fur = "#FF8A3D", furLip = "#E06B22";
    for (const [u, d] of [[0.24, -18], [0.76, 18]]) { tri(ctx, ...A(u, 0.26), s * 0.26, s * 0.34, fur, d); tri(ctx, ...A(u, 0.2), s * 0.11, s * 0.14, P.ink, d); }
    ctx.beginPath(); ctx.moveTo(...A(0.1, 0.42)); ctx.quadraticCurveTo(...A(0.5, 0.18), ...A(0.9, 0.42)); ctx.quadraticCurveTo(...A(0.86, 0.72), ...A(0.5, 0.88)); ctx.quadraticCurveTo(...A(0.14, 0.72), ...A(0.1, 0.42)); ctx.closePath();
    ctx.save(); ctx.translate(0, s * 0.02); ctx.fillStyle = furLip; ctx.fill(); ctx.restore(); ctx.fillStyle = fur; ctx.fill();
    ctx.beginPath(); ctx.moveTo(...A(0.16, 0.56)); ctx.quadraticCurveTo(...A(0.5, 0.52), ...A(0.84, 0.56)); ctx.quadraticCurveTo(...A(0.72, 0.8), ...A(0.5, 0.88)); ctx.quadraticCurveTo(...A(0.28, 0.8), ...A(0.16, 0.56)); ctx.closePath(); ctx.fillStyle = "#FFF4E8"; ctx.fill();
    eyes(0.5, 0.14); cheeks(0.64);
    ell(ctx, ...A(0.5, 0.74), s * 0.045, s * 0.032, P.ink);
    return;
  }
  if (pet === "frog") {
    const g = "#7BD94A", gl = "#5BB42F";
    for (const u of [0.3, 0.7]) { circ(ctx, ...A(u, 0.34), s * 0.14, gl); circ(ctx, ...A(u, 0.33), s * 0.14, g); circ(ctx, ...A(u, 0.33), s * 0.09, "#fff"); circ(ctx, ...A(u, 0.34), s * 0.055, P.ink); circ(ctx, ...A(u + 0.02, 0.31), s * 0.018, "#fff"); }
    const [hx, hy] = A(0.5, 0.62); ell(ctx, hx, hy + s * 0.02, s * 0.44, s * 0.27, gl); ell(ctx, hx, hy, s * 0.44, s * 0.27, g);
    for (const u of [0.32, 0.68]) { const [cx, cy] = A(u, 0.62); ctx.globalAlpha = 0.6; ell(ctx, cx, cy, s * 0.06, s * 0.035, P.pink); ctx.globalAlpha = 1; }
    ctx.lineWidth = s * 0.02; ctx.strokeStyle = "#2F6B18"; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(...A(0.5, 0.6), s * 0.16, 0.35, Math.PI - 0.35); ctx.stroke(); ctx.lineCap = "butt";
    circ(ctx, ...A(0.46, 0.57), s * 0.01, "#2F6B18"); circ(ctx, ...A(0.54, 0.57), s * 0.01, "#2F6B18");
    return;
  }
  if (pet === "cat") {
    const fur = "#FFA94D", furLip = "#E88A2E";
    for (const [u, d] of [[0.24, -14], [0.76, 14]]) { tri(ctx, ...A(u, 0.22), s * 0.3, s * 0.32, fur, d); tri(ctx, ...A(u, 0.26), s * 0.15, s * 0.17, P.cheek, d); }
    const [hx, hy] = A(0.5, 0.6); ell(ctx, hx, hy + s * 0.02, s * 0.42, s * 0.34, furLip); ell(ctx, hx, hy, s * 0.42, s * 0.34, fur);
    for (const k of [-1, 0, 1]) capsule(ctx, ...A(0.5 + k * 0.08, 0.32), s * 0.05, s * 0.12, furLip, k * 18);
    ell(ctx, ...A(0.5, 0.72), s * 0.17, s * 0.11, "#FFF1DE");
    eyes(0.56, 0.15); cheeks(0.68);
    tri(ctx, ...A(0.5, 0.66), s * 0.08, s * 0.06, P.pink, 180);
    ctx.lineWidth = s * 0.014; ctx.lineCap = "round"; ctx.strokeStyle = P.ink;
    for (const k of [-1, 1]) { const [cx, cy] = A(0.5 + k * 0.035, 0.7); ctx.beginPath(); ctx.arc(cx, cy, s * 0.035, 0, Math.PI); ctx.stroke(); }
    ctx.lineCap = "butt"; ctx.globalAlpha = 0.9;
    for (const k of [-1, 1]) for (const tl of [-8, 6]) capsule(ctx, ...A(0.5 + k * 0.3, 0.7), s * 0.2, s * 0.012, "#fff", k * tl);
    ctx.globalAlpha = 1;
  } else {
    const fur = "#E8B07A", furLip = "#C98E55", ear = "#8B5A2B";
    const [hx, hy] = A(0.5, 0.56); ell(ctx, hx, hy + s * 0.02, s * 0.37, s * 0.35, furLip); ell(ctx, hx, hy, s * 0.37, s * 0.35, fur);
    ctx.globalAlpha = 0.55; ell(ctx, ...A(0.66, 0.48), s * 0.1, s * 0.11, ear); ctx.globalAlpha = 1;
    for (const [u, d] of [[0.16, 18], [0.84, -18]]) ell(ctx, ...A(u, 0.48), s * 0.11, s * 0.22, ear, rad(d));
    ell(ctx, ...A(0.5, 0.7), s * 0.19, s * 0.14, "#fff");
    eyes(0.5, 0.14); cheeks(0.66);
    capsule(ctx, ...A(0.5, 0.8), s * 0.1, s * 0.14, P.tongue); capsule(ctx, ...A(0.5, 0.79), s * 0.012, s * 0.06, "#D63F52");
    ell(ctx, ...A(0.5, 0.64), s * 0.065, s * 0.045, P.ink);
    ctx.globalAlpha = 0.5; ell(ctx, ...A(0.48, 0.625), s * 0.02, s * 0.01, "#fff"); ctx.globalAlpha = 1;
  }
}
function drawTileCover(ctx, theme, i, cx, cy, size, scaleX, deg, font = 26, corner = 12, lipOff = 4) {
  const alt = (Math.floor(i / 5) + i % 5) % 2 === 0;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rad(deg)); ctx.scale(Math.max(scaleX, 0.001), 1);
  fillRR(ctx, -size / 2, -size / 2 + lipOff, size, size, corner, theme.lip);
  fillRR(ctx, -size / 2, -size / 2, size, size, corner, alt ? theme.primary : theme.light);
  ctx.font = `900 ${font}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = theme.lip; ctx.fillText("?", 0, 2 + 2); ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fillText("?", 0, 2);
  ctx.restore();
}
/** Which tile flips when: still a surprise each time, but the giveaway parts are kept for the end: eyes late, ears last. */
function tileOrder(pet, bw, bh, cols, rows, rnd) {
  const s = Math.min(bw * 1.08, bh * 0.86), fx = bw / 2 - s / 2, fy = bh * 0.56 - s / 2, tile = bw / cols, when = [];
  // the animal by itself, 10 pixels to a tile, to see which tiles it touches
  const c = document.createElement("canvas"); c.width = cols * 10; c.height = rows * 10;
  const x = c.getContext("2d", { willReadFrequently: true }); x.scale(10 / tile, 10 / tile); drawPetFace(x, pet, fx, fy, s);
  for (let i = 0; i < cols * rows; i++) {
    const col = i % cols, row = Math.floor(i / cols), px = x.getImageData(col * 10, row * 10, 10, 10).data;
    let touch = 0; for (let k = 3; k < px.length; k += 4) if (px[k] > 60) touch++;
    const u = ((col + 0.5) * tile - fx) / s, v = ((row + 0.5) * tile - fy) / s;   // place on the face, 0..1
    const top = v < 0.42, ear = touch > 3 && (top || (pet === "dog" && Math.abs(u - 0.5) > 0.22 && v < 0.74));
    const eyes = Math.abs(v - 0.5) < 0.12 && Math.abs(Math.abs(u - 0.5) - 0.15) < 0.13, nose = Math.hypot(u - 0.5, v - 0.68) < 0.14;
    when.push([i, ear ? 0.85 + rnd() * 0.15 : eyes ? 0.74 + rnd() * 0.24 : top ? 0.3 + rnd() * 0.7 : nose ? 0.45 + rnd() * 0.25 : rnd() * 0.7]);
  }
  return when.sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
function drawTiles(ctx, w, h, sess, t) {
  const cols = 10, rows = 12, n = cols * rows, tile = Math.min(w / cols, (h - 6) / rows);
  const bw = tile * cols, bh = tile * rows, bx = (w - bw) / 2, by = (h - 6 - bh) / 2;
  if (!sess.tileEnds) {
    const order = tileOrder(sess.pet, bw, bh, cols, rows, seeded(sess.seed)), finish = sess.duration * 0.985;
    sess.tileEnds = []; order.forEach((tileIdx, rank) => (sess.tileEnds[tileIdx] = (rank + 1) / n * finish));
  }
  const ends = sess.tileEnds, e = sess.elapsed, FL = 0.45, WB = 0.8, pic = petPicture(sess.pet, bw, bh);
  fillRR(ctx, bx, by + 5, bw, bh, 22, P.border);
  ctx.save(); rrect(ctx, bx, by, bw, bh, 22); ctx.clip(); ctx.fillStyle = P.card; ctx.fillRect(bx, by, bw, bh);
  const dpr = pic.width / bw;
  for (let i = 0; i < n; i++) {
    const f = (e - (ends[i] - FL)) / FL, col = i % cols, row = Math.floor(i / cols);
    const cx = bx + tile * (col + 0.5), cy = by + tile * (row + 0.5);
    if (f >= 0.5) {      // picture side swinging in
      const open = f >= 1 ? 1 : Math.sin((f - 0.5) * Math.PI);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.max(open, 0.001), 1);
      ctx.drawImage(pic, col * tile * dpr, row * tile * dpr, tile * dpr, tile * dpr, -tile / 2, -tile / 2, tile + 0.5, tile + 0.5);
      ctx.restore();
    }
  }
  ctx.restore();
  for (let i = 0; i < n; i++) {
    const f = (e - (ends[i] - FL)) / FL;
    if (f >= 0.5) continue;
    const wob = f <= 0 && e > ends[i] - FL - WB;
    const cx = bx + tile * (i % cols + 0.5), cy = by + tile * (Math.floor(i / cols) + 0.5);
    drawTileCover(ctx, sess.theme, (i % cols + Math.floor(i / cols)) % 2, cx, cy, (tile - 3) * (wob ? 1.06 : 1), Math.cos(Math.max(f, 0) * Math.PI), wob ? Math.sin(t * 30) * 6 : 0, tile * 0.5, tile * 0.2, 2.5);
  }
  rrect(ctx, bx, by, bw, bh, 22); ctx.lineWidth = 5; ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.stroke();
  const flipped = ends.filter(x => x <= e).length;
  if (flipped > (sess.flipped || 0)) { AudioEngine.playQuiet("flip", 0.1); if (flipped % 4 === 0) buzz(8); }
  sess.flipped = flipped;
  return by + bh;
}

// ---- Dino coloring book: a crayon colors in the dinosaur, one part at a time
// Pictures are drawn on a 120 x 90 page. Each region is one closed outline:
// ["M",x,y] move, ["L",x,y] line, ["Q",cx,cy,x,y] curve, ["C",c1x,c1y,c2x,c2y,x,y] curve, ["E",cx,cy,rx,ry] ellipse, ["Z"] close.
const INK = "#2B3A40", PAPER = "#FFFDF6";
const SCENE_GROUND = { color: "#F2C27B", d: [["M", 0, 80], ["Q", 30, 72, 62, 79], ["Q", 92, 86, 120, 76], ["L", 120, 90], ["L", 0, 90], ["Z"]] };
const SCENE_SUN = { color: P.yellow, d: [["E", 15, 14, 9, 9]] };
const DINOS = {
  trex: { name: "T. rex", eye: [88, 18], mouth: [[92, 27], [103, 25]], regions: [
    { color: P.greenLip, d: [["M", 47, 60], ["L", 58, 60], ["L", 60, 79], ["Q", 54, 81, 49, 79], ["Z"]] },
    { color: P.greenLip, d: [["M", 60, 61], ["L", 70, 61], ["L", 71, 79], ["Q", 65, 81, 60, 79], ["Z"]] },
    { color: P.green, d: [["M", 4, 60], ["Q", 24, 50, 42, 44], ["C", 54, 40, 62, 38, 68, 30], ["L", 80, 33], ["C", 80, 45, 77, 56, 70, 63], ["C", 63, 70, 50, 71, 41, 69], ["Q", 24, 67, 4, 60], ["Z"]] },
    { color: P.green, d: [["M", 66, 24], ["C", 67, 12, 84, 8, 97, 12], ["C", 106, 15, 108, 22, 105, 27], ["L", 91, 29], ["C", 90, 34, 84, 36, 77, 36], ["C", 69, 35, 65, 31, 66, 24], ["Z"]] },
    { color: P.yellow, d: [["M", 30, 62], ["C", 42, 66, 58, 66, 70, 57], ["C", 67, 66, 57, 70, 46, 69], ["Q", 37, 68, 30, 62], ["Z"]] },
    { color: P.orange, d: [["M", 24, 52], ["L", 28, 44], ["L", 32, 49], ["L", 37, 41], ["L", 41, 46], ["L", 47, 38], ["L", 50, 43], ["L", 56, 36], ["L", 58, 41], ["Q", 42, 46, 24, 52], ["Z"]] },
    { color: P.greenLip, d: [["M", 74, 42], ["Q", 82, 42, 84, 48], ["L", 81, 50], ["Q", 79, 46, 74, 47], ["Z"]] },
  ] },
  triceratops: { name: "Triceratops", eye: [89, 45], mouth: [[98, 56], [106, 54]], regions: [
    { color: P.purpleLip, d: [["M", 30, 62], ["L", 40, 62], ["L", 40, 80], ["Q", 35, 82, 30, 80], ["Z"]] },
    { color: P.purpleLip, d: [["M", 62, 62], ["L", 72, 62], ["L", 72, 80], ["Q", 67, 82, 62, 80], ["Z"]] },
    { color: P.purpleLip, d: [["M", 18, 66], ["L", 28, 66], ["L", 28, 80], ["Q", 23, 82, 18, 80], ["Z"]] },
    { color: P.purpleLip, d: [["M", 50, 66], ["L", 60, 66], ["L", 60, 80], ["Q", 55, 82, 50, 80], ["Z"]] },
    { color: P.purple, d: [["M", 6, 56], ["Q", 14, 52, 22, 50], ["C", 30, 34, 62, 32, 76, 42], ["C", 80, 52, 78, 64, 68, 68], ["C", 52, 72, 32, 72, 22, 64], ["Q", 14, 60, 6, 56], ["Z"]] },
    { color: P.pink, d: [["M", 70, 46], ["C", 66, 30, 74, 18, 84, 22], ["C", 92, 26, 92, 40, 88, 48], ["Q", 80, 52, 70, 46], ["Z"]] },
    { color: P.purple, d: [["M", 76, 44], ["C", 84, 38, 98, 42, 106, 50], ["Q", 112, 56, 106, 60], ["C", 98, 63, 86, 62, 80, 58], ["C", 74, 55, 72, 48, 76, 44], ["Z"]] },
    { color: "#FFF4D6", d: [["M", 86, 40], ["Q", 92, 28, 106, 24], ["Q", 98, 34, 92, 42], ["Z"]] },
    { color: "#FFF4D6", d: [["M", 104, 50], ["Q", 112, 42, 116, 38], ["Q", 114, 46, 108, 53], ["Z"]] },
  ] },
  stego: { name: "Stegosaurus", eye: [97, 50], mouth: [[99, 57], [106, 56]], regions: [
    { color: P.orange, d: [["M", 30, 40], ["L", 34, 24], ["L", 42, 36], ["L", 48, 18], ["L", 56, 34], ["L", 64, 20], ["L", 70, 36], ["L", 78, 28], ["L", 80, 44], ["Z"]] },
    { color: P.blueLip, d: [["M", 32, 62], ["L", 42, 62], ["L", 42, 80], ["Q", 37, 82, 32, 80], ["Z"]] },
    { color: P.blueLip, d: [["M", 66, 62], ["L", 76, 62], ["L", 76, 80], ["Q", 71, 82, 66, 80], ["Z"]] },
    { color: P.blueLip, d: [["M", 20, 66], ["L", 30, 64], ["L", 31, 80], ["Q", 26, 82, 21, 80], ["Z"]] },
    { color: P.blueLip, d: [["M", 54, 66], ["L", 64, 66], ["L", 64, 80], ["Q", 59, 82, 54, 80], ["Z"]] },
    { color: P.blue, d: [["M", 2, 50], ["L", 12, 48], ["Q", 26, 34, 52, 34], ["C", 74, 34, 86, 42, 92, 50], ["C", 98, 46, 108, 48, 110, 54], ["C", 110, 60, 100, 62, 92, 60], ["C", 84, 68, 64, 70, 48, 68], ["Q", 26, 66, 12, 56], ["L", 2, 50], ["Z"]] },
    { color: "#A6F04A", d: [["M", 24, 60], ["C", 40, 66, 66, 66, 84, 60], ["C", 72, 68, 50, 70, 36, 66], ["Z"]] },
    { color: "#FFF4D6", d: [["M", 2, 50], ["L", 0, 42], ["L", 7, 48], ["L", 4, 38], ["L", 11, 47], ["Z"]] },
  ] },
  longneck: { name: "Long-neck", eye: [101, 14], mouth: [[104, 19], [110, 18]], regions: [
    { color: P.tealLip, d: [["M", 30, 62], ["L", 40, 62], ["L", 40, 80], ["Q", 35, 82, 30, 80], ["Z"]] },
    { color: P.tealLip, d: [["M", 62, 62], ["L", 72, 62], ["L", 72, 80], ["Q", 67, 82, 62, 80], ["Z"]] },
    { color: P.tealLip, d: [["M", 20, 64], ["L", 30, 64], ["L", 30, 80], ["Q", 25, 82, 20, 80], ["Z"]] },
    { color: P.tealLip, d: [["M", 52, 66], ["L", 62, 66], ["L", 62, 80], ["Q", 57, 82, 52, 80], ["Z"]] },
    { color: P.teal, d: [["M", 2, 62], ["Q", 14, 54, 24, 50], ["C", 32, 38, 60, 36, 72, 44], ["C", 80, 34, 84, 20, 92, 12], ["C", 98, 6, 110, 8, 112, 14], ["C", 114, 20, 106, 22, 100, 22], ["C", 92, 30, 88, 46, 80, 58], ["C", 72, 70, 44, 72, 28, 66], ["Q", 14, 64, 2, 62], ["Z"]] },
    { color: P.yellow, d: [["M", 30, 64], ["C", 44, 68, 64, 66, 76, 58], ["C", 70, 68, 50, 72, 36, 68], ["Z"]] },
    { color: P.pink, d: [["E", 40, 46, 5, 3.5], ], },
    { color: P.pink, d: [["E", 54, 43, 5, 3.5]] },
    { color: P.pink, d: [["E", 66, 47, 4.5, 3]] },
  ] },
};
const DINO_ORDER = ["trex", "triceratops", "stego", "longneck"];
function regionPath(ctx, d, ox, oy, k) {
  ctx.beginPath();
  for (const c of d) {
    const X = v => ox + v * k;
    if (c[0] === "M") ctx.moveTo(X(c[1]), oy + c[2] * k);
    else if (c[0] === "L") ctx.lineTo(X(c[1]), oy + c[2] * k);
    else if (c[0] === "Q") ctx.quadraticCurveTo(X(c[1]), oy + c[2] * k, X(c[3]), oy + c[4] * k);
    else if (c[0] === "C") ctx.bezierCurveTo(X(c[1]), oy + c[2] * k, X(c[3]), oy + c[4] * k, X(c[5]), oy + c[6] * k);
    else if (c[0] === "E") { ctx.moveTo(X(c[1] + c[3]), oy + c[2] * k); ctx.ellipse(X(c[1]), oy + c[2] * k, c[3] * k, c[4] * k, 0, 0, Math.PI * 2); }
    else if (c[0] === "Z") ctx.closePath();
  }
}
function regionBox(d) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const add = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  for (const c of d) {
    if (c[0] === "E") { add(c[1] - c[3], c[2] - c[4]); add(c[1] + c[3], c[2] + c[4]); }
    else for (let i = 1; i + 1 < c.length; i += 2) add(c[i], c[i + 1]);
  }
  return { x0, y0, x1, y1 };
}
/** the order things get colored in: the dinosaur's parts first, then the ground, then the sun */
function coloringPlan(dinoId) {
  const dino = DINOS[dinoId];
  const regions = [...dino.regions, SCENE_GROUND, SCENE_SUN].map(r => {
    const b = regionBox(r.d);
    return { ...r, box: b, weight: Math.pow(Math.max((b.x1 - b.x0) * (b.y1 - b.y0), 20), 0.55) };
  });
  const total = regions.reduce((a, r) => a + r.weight, 0);
  let acc = 0;
  regions.forEach(r => { r.start = acc / total; acc += r.weight; r.end = acc / total; });
  return { dino, regions, drawOrder: [SCENE_SUN, SCENE_GROUND, ...dino.regions].map(src => regions.find(r => r.d === src.d)) };
}
/** zig-zag crayon path that covers a region's box; returns points in page units */
function scribble(box, spacing) {
  const pts = [], pad = spacing * 0.6;
  let left = true;
  for (let y = box.y0 - pad; y <= box.y1 + pad + spacing; y += spacing) {
    pts.push(left ? [box.x0 - pad, y] : [box.x1 + pad, y + spacing * 0.5]);
    left = !left;
  }
  return pts;
}
function polyPrefix(pts, f) {
  const lens = [0];
  for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const target = lens[lens.length - 1] * Math.min(Math.max(f, 0), 1), out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (lens[i] <= target) { out.push(pts[i]); continue; }
    const u = (target - lens[i - 1]) / Math.max(lens[i] - lens[i - 1], 1e-6);
    out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u]);
    break;
  }
  return out;
}
function drawCrayon(ctx, x, y, color, lip, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rad(-35 + Math.sin(t * 20) * 4));
  // tip at the origin, crayon body up and to the right
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(7, -12); ctx.lineTo(-7, -12); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  fillRR(ctx, -8, -52, 16, 42, 4, lip); fillRR(ctx, -8, -54, 14, 42, 4, color);
  ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillRect(-8, -40, 14, 12);
  ctx.globalAlpha = 0.35; fillRR(ctx, -5, -52, 3, 38, 1.5, "#fff"); ctx.globalAlpha = 1;
  ctx.restore();
}
/** draws the coloring page into a box; `p` 0...1 is how much is colored in */
function drawColoringPage(ctx, dinoId, x, y, w, h, p, t, live) {
  const plan = coloringPlan(dinoId), k = w / 120;
  // paper card with a chunky edge
  const cr = Math.min(22, w * 0.1);
  fillRR(ctx, x, y + 5, w, h, cr, P.border); fillRR(ctx, x, y, w, h, cr, PAPER);
  ctx.save(); rrect(ctx, x, y, w, h, cr); ctx.clip();
  const lw = Math.max(2, 1.6 * k), spacing = 4.2;
  let tip = null;
  for (const r of plan.drawOrder) {
    regionPath(ctx, r.d, x, y, k); ctx.fillStyle = PAPER; ctx.fill();
    const f = (p - r.start) / (r.end - r.start);
    if (f >= 1) { ctx.fillStyle = r.color; ctx.fill(); }
    else if (f > 0) {
      const pts = scribble(r.box, spacing), part = polyPrefix(pts, f);
      ctx.save(); regionPath(ctx, r.d, x, y, k); ctx.clip();
      ctx.beginPath(); part.forEach(([px, py], i) => i ? ctx.lineTo(x + px * k, y + py * k) : ctx.moveTo(x + px * k, y + py * k));
      ctx.lineWidth = spacing * k * 1.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = r.color; ctx.stroke();
      ctx.restore();
      const last = part[part.length - 1]; tip = { x: x + last[0] * k, y: y + last[1] * k, color: r.color };
    }
    regionPath(ctx, r.d, x, y, k); ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.strokeStyle = INK; ctx.stroke();
  }
  // eye and smile are printed on the page
  const d = plan.dino, [ex, ey] = d.eye;
  circ(ctx, x + ex * k, y + ey * k, 3.2 * k, "#fff"); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  circ(ctx, x + (ex + 0.6) * k, y + ey * k, 1.7 * k, INK); circ(ctx, x + (ex + 1.1) * k, y + (ey - 0.7) * k, 0.6 * k, "#fff");
  ctx.beginPath(); ctx.moveTo(x + d.mouth[0][0] * k, y + d.mouth[0][1] * k);
  ctx.quadraticCurveTo(x + (d.mouth[0][0] + d.mouth[1][0]) / 2 * k, y + (Math.max(d.mouth[0][1], d.mouth[1][1]) + 3) * k, x + d.mouth[1][0] * k, y + d.mouth[1][1] * k);
  ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineCap = "butt";
  ctx.restore();
  rrect(ctx, x, y, w, h, cr); ctx.lineWidth = 3; ctx.strokeStyle = P.border; ctx.stroke();
  if (live && tip && p < 1) drawCrayon(ctx, tip.x, tip.y, tip.color, shade(tip.color), t);
}
function shade(hex) {
  const n = parseInt(hex.slice(1), 16), f = 0.8;
  return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v * f).toString(16).padStart(2, "0")).join("");
}
function drawColoringTimer(ctx, w, h, sess, t) {
  const aspect = 120 / 90; let bw = w, bh = bw / aspect;
  if (bh > h - 8) { bh = h - 8; bw = bh * aspect; }
  const bx = (w - bw) / 2, by = (h - 8 - bh) / 2;
  drawColoringPage(ctx, sess.pet, bx, by, bw, bh, sess.progress, t, !sess.paused);
  return by + bh;
}

// ---- Rocket Brush: a rocket flies from Earth past planets to its destination
const ROUTE = [
  { name: "Earth", u: 0, kind: "earth" },
  { name: "Moon", u: 0.25, kind: "moon" },
  { name: "Mars", u: 0.5, kind: "mars" },
  { name: "Jupiter", u: 0.75, kind: "jupiter" },
  { name: "Planet Zoom", u: 1, kind: "dest" },
];
let routeCache = null;
function routeModel(w, h) {
  const key = Math.round(w) + "x" + Math.round(h);
  if (routeCache && routeCache.key === key) return routeCache;
  const m = Math.min(w, h), rEnd = m * 0.11, top = rEnd + 22, bottom = h - m * 0.1 - 6;
  const cx = w / 2, amp = Math.min(w * 0.3, 120);
  const at = u => [cx - amp * Math.cos(2 * Math.PI * u), bottom - u * (bottom - top)];
  const N = 240, pts = [], lens = [0];
  for (let i = 0; i <= N; i++) { pts.push(at(i / N)); if (i) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); }
  return (routeCache = { key, pts, lens, total: lens[N], m, at, cx });
}
/** point + direction at a fraction of the route's length */
function routeAt(R, f) {
  const target = R.total * Math.min(Math.max(f, 0), 1);
  let i = 1; while (i < R.lens.length - 1 && R.lens[i] < target) i++;
  const u = (target - R.lens[i - 1]) / Math.max(R.lens[i] - R.lens[i - 1], 1e-6);
  const a = R.pts[i - 1], b = R.pts[i];
  return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, ang: Math.atan2(b[1] - a[1], b[0] - a[0]), i };
}
/** route fraction (by length) where each planet sits */
function stopFraction(R, u) { const i = Math.round(u * (R.pts.length - 1)); return R.lens[i] / R.total; }
function drawPlanet(ctx, kind, x, y, r, t) {
  if (kind === "earth") {
    circ(ctx, x, y + r * 0.08, r, "#1A6FB0"); circ(ctx, x, y, r, "#2E9BEA");
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    ell(ctx, x - r * 0.35, y - r * 0.2, r * 0.45, r * 0.3, P.green, 0.4); ell(ctx, x + r * 0.4, y + r * 0.35, r * 0.4, r * 0.25, P.green, -0.3);
    ctx.restore();
  } else if (kind === "moon") {
    circ(ctx, x, y + r * 0.08, r, "#9AA7B0"); circ(ctx, x, y, r, "#D5DDE2");
    circ(ctx, x - r * 0.3, y - r * 0.25, r * 0.22, "#B6C2CA"); circ(ctx, x + r * 0.35, y + r * 0.2, r * 0.16, "#B6C2CA"); circ(ctx, x - r * 0.1, y + r * 0.45, r * 0.12, "#B6C2CA");
  } else if (kind === "mars") {
    circ(ctx, x, y + r * 0.08, r, "#C2410C"); circ(ctx, x, y, r, "#F26B3A");
    circ(ctx, x + r * 0.3, y - r * 0.3, r * 0.2, "#D9542A"); circ(ctx, x - r * 0.35, y + r * 0.25, r * 0.25, "#D9542A");
  } else if (kind === "jupiter") {
    circ(ctx, x, y + r * 0.08, r, "#C98E55"); circ(ctx, x, y, r, "#F2C27B");
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    for (const [dy, c] of [[-0.45, "#E39A57"], [-0.05, "#E8B07A"], [0.35, "#E39A57"]]) { ctx.fillStyle = c; ctx.fillRect(x - r, y + dy * r, r * 2, r * 0.22); }
    ell(ctx, x + r * 0.35, y + r * 0.42, r * 0.2, r * 0.12, "#D9542A");
    ctx.restore();
  } else {   // destination: ringed planet with a flag
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
    ctx.lineWidth = r * 0.16; ctx.strokeStyle = "#FFE46B";
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.65, r * 0.5, 0, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.restore();
    circ(ctx, x, y + r * 0.08, r, P.purpleLip); circ(ctx, x, y, r, P.purple);
    circ(ctx, x - r * 0.3, y - r * 0.3, r * 0.18, "#D8B4FF");
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
    ctx.lineWidth = r * 0.16; ctx.strokeStyle = "#FFE46B";
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.65, r * 0.5, 0, 0, Math.PI); ctx.stroke();
    ctx.restore();
    // flag on top
    fillRR(ctx, x - 1.5, y - r * 1.75, 3, r * 0.85, 1.5, "#fff");
    const wave = Math.sin(t * 4) * r * 0.06;
    ctx.beginPath(); ctx.moveTo(x + 1.5, y - r * 1.75); ctx.lineTo(x + r * 0.75, y - r * 1.55 + wave); ctx.lineTo(x + 1.5, y - r * 1.35); ctx.closePath();
    ctx.fillStyle = P.red; ctx.fill();
  }
}
function drawRocket(ctx, x, y, size, ang, t, flame = true) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2); ctx.scale(size / 100, size / 100);
  if (flame) {
    const f = 0.8 + 0.3 * Math.abs(Math.sin(t * 22));
    tri(ctx, 0, 48 + 16 * f, 26, 34 * f, P.orange, 180); tri(ctx, 0, 46 + 10 * f, 14, 20 * f, P.yellow, 180);
  }
  // fins
  ctx.fillStyle = P.redLip;
  ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(-30, 40); ctx.lineTo(-14, 38); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, 10); ctx.lineTo(30, 40); ctx.lineTo(14, 38); ctx.closePath(); ctx.fill();
  // body
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.bezierCurveTo(22, -30, 20, 20, 16, 42); ctx.lineTo(-16, 42); ctx.bezierCurveTo(-20, 20, -22, -30, 0, -50); ctx.closePath();
  ctx.fillStyle = "#fff"; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = "#D6E2EA"; ctx.fillRect(6, -60, 30, 110);
  ctx.fillStyle = P.red; ctx.fillRect(-30, -60, 60, 26); ctx.restore();
  circ(ctx, 0, -6, 11, "#fff"); circ(ctx, 0, -6, 8, P.blue); circ(ctx, -3, -9, 2.5, "#fff");
  ctx.fillStyle = P.red; ctx.beginPath(); ctx.moveTo(-4, 20); ctx.lineTo(4, 20); ctx.lineTo(3, 44); ctx.lineTo(-3, 44); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawRocketRoute(ctx, w, h, p, t, opts = {}) {
  const R = routeModel(w, h), m = R.m, here = routeAt(R, p);
  // stars twinkling along the way
  for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * (0.6 + hash(i) * 1.5) + i)); circ(ctx, hash(i * 3.1) * w, hash(i * 7.7) * h, 1 + hash(i * 5.3) * 1.6, "#fff"); }
  ctx.globalAlpha = 1;
  // the way still to go: dots
  ctx.save(); ctx.beginPath();
  for (let i = here.i - 1; i < R.pts.length; i++) i === here.i - 1 ? ctx.moveTo(here.x, here.y) : ctx.lineTo(R.pts[i][0], R.pts[i][1]);
  ctx.setLineDash([1, 12]); ctx.lineCap = "round"; ctx.lineWidth = 5; ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.stroke(); ctx.restore();
  // the way already traveled: a thick glowing trail
  const trail = () => { ctx.beginPath(); for (let i = 0; i < here.i; i++) i ? ctx.lineTo(R.pts[i][0], R.pts[i][1]) : ctx.moveTo(R.pts[0][0], R.pts[0][1]); ctx.lineTo(here.x, here.y); };
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.save(); ctx.translate(0, 3); trail(); ctx.lineWidth = 9; ctx.strokeStyle = P.blueLip; ctx.stroke(); ctx.restore();
  trail(); ctx.lineWidth = 9; ctx.strokeStyle = P.blue; ctx.stroke();
  trail(); ctx.lineWidth = 2.5; ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.stroke();
  ctx.lineCap = "butt";
  // planets along the route, with a check once the rocket has passed them
  for (const stop of ROUTE) {
    const [x, y] = R.at(stop.u), f = stopFraction(R, stop.u), passed = p >= f && stop.u > 0;
    const r = stop.kind === "dest" ? m * 0.11 : stop.kind === "earth" ? m * 0.085 : m * 0.065;
    ctx.globalAlpha = passed || stop.u === 0 || p >= f - 0.02 ? 1 : 0.85;
    drawPlanet(ctx, stop.kind, x, y, r, t); ctx.globalAlpha = 1;
    if (!opts.mini) {
      const right = x <= R.cx, lx = right ? x + r + 10 : x - r - 10;
      ctx.font = `900 ${Math.max(12, m * 0.045)}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = right ? "left" : "right"; ctx.textBaseline = "middle";
      ctx.fillStyle = passed ? P.green : "rgba(255,255,255,0.85)"; ctx.fillText(stop.name, lx, y);
    }
    if (passed && stop.kind !== "dest") { circ(ctx, x + r * 0.75, y - r * 0.75, r * 0.38, "#fff"); circ(ctx, x + r * 0.75, y - r * 0.75, r * 0.3, P.green);
      ctx.lineWidth = Math.max(2, r * 0.09); ctx.strokeStyle = "#fff"; ctx.lineCap = "round"; ctx.beginPath();
      ctx.moveTo(x + r * 0.62, y - r * 0.75); ctx.lineTo(x + r * 0.72, y - r * 0.63); ctx.lineTo(x + r * 0.9, y - r * 0.87); ctx.stroke(); ctx.lineCap = "butt"; }
  }
  // the rocket
  const bob = opts.mini ? 0 : Math.sin(t * 6) * 1.5;
  drawRocket(ctx, here.x, here.y + bob, m * (opts.mini ? 0.2 : 0.14), here.ang, t, p < 1);
  return h;
}

// ---- Rocket Brush cockpit: planets grow closer and fly past the window, with a distance gauge
const FLYBYS = [
  { kind: "moon", name: "Moon", from: 0.0, to: 0.3, side: -1, dy: -0.15 },
  { kind: "mars", name: "Mars", from: 0.17, to: 0.55, side: 1, dy: 0.1 },
  { kind: "jupiter", name: "Jupiter", from: 0.42, to: 0.8, side: -1, dy: 0.05 },
];
const cockpitStates = {};
function cockpitState(key) {
  if (!cockpitStates[key]) {
    const rnd = seeded(7), stars = [];
    for (let i = 0; i < 90; i++) stars.push({ x: rnd() * 2 - 1, y: rnd() * 2 - 1, z: rnd() * 0.95 + 0.05, c: ["#fff", "#fff", "#BDE8FF", "#FFE46B", "#FFC2E8"][i % 5] });
    cockpitStates[key] = { stars, last: null };
  }
  return cockpitStates[key];
}
// ---- little things that live on the planets (drawn standing on the planet's edge)
/** run `draw` at angle `deg` on the planet's rim, standing upright, in units where the planet radius is 100 */
function onLimb(ctx, x, y, r, deg, draw) {
  const a = rad(deg);
  ctx.save(); ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.rotate(a + Math.PI / 2); ctx.scale(r / 100, r / 100);
  draw(); ctx.restore();
}
function drawAlien(ctx, t, color, lip, phase = 0, eyes = 2) {
  // feet at the origin, about 34 tall
  capsule(ctx, -5, -3, 5, 8, lip); capsule(ctx, 5, -3, 5, 8, lip);
  fillRR(ctx, -9, -22, 18, 18, 8, color);
  // waving arm + resting arm
  ctx.save(); ctx.translate(8, -17); ctx.rotate(rad(-120 + Math.sin(t * 7 + phase) * 28)); fillRR(ctx, -2, 0, 4, 13, 2, color); ctx.restore();
  ctx.save(); ctx.translate(-8, -17); ctx.rotate(rad(25)); fillRR(ctx, -2, 0, 4, 11, 2, color); ctx.restore();
  circ(ctx, 0, -29, 10, lip); circ(ctx, 0, -30, 10, color);
  // antenna
  fillRR(ctx, -1, -46, 2, 8, 1, lip); circ(ctx, 0, -47, 3, P.yellow);
  const blink = ((t + phase) % 3.1) < 0.12;
  if (eyes === 1) { ell(ctx, 0, -31, 5, blink ? 0.8 : 5, "#fff"); if (!blink) circ(ctx, 1, -31, 2.4, P.pupil); }
  else for (const ex of [-4, 4]) { ell(ctx, ex, -31, 3.2, blink ? 0.6 : 3.6, "#fff"); if (!blink) circ(ctx, ex + 0.6, -31, 1.6, P.pupil); }
  ctx.lineWidth = 1.4; ctx.strokeStyle = P.pupil; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(0, -27, 3.4, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.lineCap = "butt";
}
function drawCrashedSaucer(ctx, t) {
  ctx.save(); ctx.rotate(rad(24));
  ell(ctx, 0, -7, 26, 8, "#7F8C99"); ell(ctx, 0, -9, 26, 8, "#B9C7D1");
  ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(0, -11, 11, Math.PI, 0); ctx.closePath(); ctx.fillStyle = "#8FE9FF"; ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = "#2B3A40"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-3, -21); ctx.lineTo(1, -16); ctx.lineTo(-2, -12); ctx.stroke();   // cracked dome
  for (const lx of [-16, -5, 6, 17]) circ(ctx, lx, -8, 2, (Math.floor(t * 3 + lx) % 2) ? P.yellow : "#7F8C99");
  ctx.restore();
  // smoke puffs drifting up
  for (let i = 0; i < 4; i++) { const u = ((t * 0.5 + i * 0.25) % 1); ctx.globalAlpha = 0.5 * (1 - u); circ(ctx, 8 + Math.sin(i * 2 + t) * 4, -22 - u * 34, 4 + u * 7, "#DDE5EA"); }
  ctx.globalAlpha = 1;
}
function drawFlag(ctx, t, color) {
  fillRR(ctx, -1, -30, 2, 30, 1, "#fff");
  const wv = Math.sin(t * 5) * 2;
  ctx.beginPath(); ctx.moveTo(1, -30); ctx.lineTo(17, -25 + wv); ctx.lineTo(1, -19); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
}
function drawRover(ctx, t) {
  for (const wx of [-9, 0, 9]) { circ(ctx, wx, -4, 4, "#2B3A40"); circ(ctx, wx, -4, 1.6, "#9AA7B0"); }
  fillRR(ctx, -13, -15, 26, 9, 3, "#F4F1FA"); fillRR(ctx, -13, -15, 26, 3, 2, P.orange);
  fillRR(ctx, 4, -24, 2, 10, 1, "#9AA7B0"); fillRR(ctx, 1, -28, 9, 5, 2, "#2B3A40"); circ(ctx, 7.5, -25.5, 1.5, (Math.floor(t * 2) % 2) ? P.red : "#7F1D1D");
  fillRR(ctx, -11, -21, 2, 7, 1, "#9AA7B0"); ell(ctx, -10, -22, 5, 2, "#B9C7D1");
}
function drawVolcano(ctx, t) {
  ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-7, -26); ctx.lineTo(7, -26); ctx.lineTo(24, 2); ctx.closePath(); ctx.fillStyle = "#8C2F12"; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-7, -26); ctx.lineTo(7, -26); ctx.lineTo(4, -17); ctx.lineTo(0, -21); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fillStyle = P.yellow; ctx.fill();
  for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i * 0.25) % 1; ctx.globalAlpha = 0.8 * (1 - u); circ(ctx, Math.sin(i * 3 + t * 2) * 5, -28 - u * 30, 3 + u * 6, i % 2 ? P.orange : "#FFD98A"); }
  ctx.globalAlpha = 1;
}
function drawDomeCity(ctx, t) {
  // three glass domes with tiny lit buildings inside
  for (const [dx, dr] of [[-30, 15], [0, 22], [30, 15]]) {
    for (let i = -1; i <= 1; i++) { const bh = dr * (0.45 + 0.3 * Math.abs(Math.sin(dx + i * 2))); fillRR(ctx, dx + i * dr * 0.42 - dr * 0.15, -bh, dr * 0.3, bh, 1.5, i ? "#7C5CD6" : "#9B7BFF");
      circ(ctx, dx + i * dr * 0.42, -bh * 0.6, 1.2, (Math.floor(t * 2 + i + dx) % 2) ? P.yellow : "#FFF4B0"); }
    ctx.beginPath(); ctx.arc(dx, 0, dr, Math.PI, 0); ctx.closePath(); ctx.fillStyle = "rgba(143,233,255,0.3)"; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.stroke();
  }
}
/** detailed planets for the cockpit window; everything scales with the radius */
function drawBigPlanet(ctx, kind, x, y, r, t) {
  const disc = (fill, lip) => { circ(ctx, x, y + r * 0.05, r, lip); circ(ctx, x, y, r, fill); };
  const shade = () => {   // soft shadow on the lower right + a thin atmosphere glow
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip(); ctx.globalAlpha = 0.2; circ(ctx, x + r * 0.55, y + r * 0.5, r * 1.05, "#000");
    ctx.globalAlpha = 0.16; circ(ctx, x - r * 0.45, y - r * 0.5, r * 0.5, "#fff"); ctx.restore(); ctx.globalAlpha = 1;
  };
  const glow = c => { ctx.globalAlpha = 0.35; ctx.lineWidth = Math.max(1.5, r * 0.06); ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(x, y, r * 1.04, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; };
  const crater = (u, v, k) => { const cx2 = x + u * r, cy2 = y + v * r, cr = k * r; ell(ctx, cx2, cy2 + cr * 0.15, cr, cr * 0.8, "rgba(0,0,0,0.18)"); ell(ctx, cx2, cy2, cr, cr * 0.8, "rgba(0,0,0,0.12)"); ell(ctx, cx2 - cr * 0.15, cy2 - cr * 0.2, cr * 0.5, cr * 0.3, "rgba(255,255,255,0.14)"); };
  if (kind === "moon") {
    glow("#DDE9F2"); disc("#D5DDE2", "#9AA7B0");
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    [[-0.35, -0.3, 0.2], [0.3, 0.1, 0.26], [-0.15, 0.45, 0.16], [0.5, -0.45, 0.12], [-0.62, 0.15, 0.1], [0.05, -0.6, 0.09]].forEach(c => crater(...c));
    ctx.restore(); shade();
    onLimb(ctx, x, y, r, -118, () => drawAlien(ctx, t, P.green, P.greenLip, 0, 1));
    onLimb(ctx, x, y, r, -96, () => drawFlag(ctx, t, P.red));
    onLimb(ctx, x, y, r, -52, () => drawCrashedSaucer(ctx, t));
  } else if (kind === "mars") {
    glow("#FFB38A"); disc("#F26B3A", "#C2410C");
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    ell(ctx, x - r * 0.3, y - r * 0.15, r * 0.5, r * 0.22, "rgba(140,47,18,0.35)", -0.3); ell(ctx, x + r * 0.35, y + r * 0.4, r * 0.45, r * 0.18, "rgba(140,47,18,0.35)", 0.4);
    [[0.35, -0.35, 0.16], [-0.45, 0.35, 0.2], [0.1, 0.1, 0.1]].forEach(c => crater(...c));
    // ice cap
    ell(ctx, x, y - r * 0.93, r * 0.5, r * 0.16, "rgba(255,255,255,0.85)");
    // two shy aliens peeking out of a crater
    const peek = Math.max(0, Math.sin(t * 1.3)) * r * 0.1;
    for (const k of [-1, 1]) { const ax = x - r * 0.45 + k * r * 0.07, ay = y + r * 0.33 - peek; circ(ctx, ax, ay, r * 0.06, P.pink); circ(ctx, ax - r * 0.02, ay - r * 0.01, r * 0.014, P.pupil); circ(ctx, ax + r * 0.02, ay - r * 0.01, r * 0.014, P.pupil); }
    ell(ctx, x - r * 0.45, y + r * 0.4, r * 0.2, r * 0.07, "#C2410C");
    ctx.restore(); shade();
    onLimb(ctx, x, y, r, -140, () => drawVolcano(ctx, t));
    onLimb(ctx, x, y, r, -105 + Math.sin(t * 0.5) * 9, () => drawRover(ctx, t));
    onLimb(ctx, x, y, r, -68, () => drawAlien(ctx, t, P.pink, P.pinkLip, 1.3));
  } else if (kind === "jupiter") {
    glow("#FFE0A8"); disc("#F2C27B", "#C98E55");
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    [[-0.72, 0.16, "#E39A57"], [-0.42, 0.1, "#FBE3BE"], [-0.18, 0.2, "#D98A4E"], [0.16, 0.12, "#FBE3BE"], [0.4, 0.2, "#E39A57"], [0.72, 0.14, "#D98A4E"]].forEach(([v, hh, c], i) => {
      ctx.beginPath();
      for (let k = 0; k <= 20; k++) { const xx = x - r + k * r / 10, yy = y + v * r + Math.sin(k * 0.9 + t * 0.6 + i) * r * 0.025; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      for (let k = 20; k >= 0; k--) { const xx = x - r + k * r / 10, yy = y + (v + hh) * r + Math.sin(k * 0.9 + t * 0.6 + i + 1) * r * 0.025; ctx.lineTo(xx, yy); }
      ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    });
    // the great red spot, slowly swirling
    ctx.save(); ctx.translate(x + r * 0.3, y + r * 0.3); ctx.rotate(t * 0.4); ell(ctx, 0, 0, r * 0.22, r * 0.13, "#C2410C"); ell(ctx, 0, 0, r * 0.13, r * 0.07, "#F26B3A"); ctx.restore();
    ctx.restore(); shade();
    // two little moons and a satellite in orbit
    [[1.35, 0.5, 0.09, "#D5DDE2", 0], [1.6, 0.35, 0.065, "#8FE9FF", 2.2]].forEach(([orb, sp, mr, c, ph]) => {
      const a = t * sp + ph, mx = x + Math.cos(a) * r * orb, my = y + Math.sin(a) * r * orb * 0.32;
      if (Math.sin(a) > 0 || Math.hypot(mx - x, my - y) > r) { circ(ctx, mx, my + r * mr * 0.12, r * mr, "rgba(0,0,0,0.25)"); circ(ctx, mx, my, r * mr, c); }
    });
    onLimb(ctx, x, y, r, -78, () => { ctx.translate(0, -16 + Math.sin(t * 2) * 4); drawAlien(ctx, t, P.purple, P.purpleLip, 2.2);   // floating on a hover-disc
      ell(ctx, 0, 3, 16, 4, "#B9C7D1"); ctx.globalAlpha = 0.5; ell(ctx, 0, 9, 9, 3, "#8FE9FF"); ctx.globalAlpha = 1; });
  } else {   // Planet Zoom: ringed, with a domed alien city and a welcome party
    glow("#E7CBFF");
    const ring = (a0, a1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
      ctx.lineWidth = r * 0.17; ctx.strokeStyle = "#FFE46B"; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.65, r * 0.5, 0, a0, a1); ctx.stroke();
      ctx.lineWidth = r * 0.05; ctx.strokeStyle = "#FFB84D"; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.5, r * 0.44, 0, a0, a1); ctx.stroke(); ctx.restore(); };
    ring(Math.PI, Math.PI * 2);
    disc(P.purple, P.purpleLip);
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    ell(ctx, x - r * 0.2, y + r * 0.3, r * 0.6, r * 0.16, "rgba(255,255,255,0.14)", -0.2); ell(ctx, x + r * 0.3, y - r * 0.25, r * 0.4, r * 0.12, "rgba(123,63,201,0.5)", 0.2);
    [[-0.5, -0.2, 0.12], [0.4, 0.45, 0.16]].forEach(c => crater(...c));
    ctx.restore(); shade();
    ring(0, Math.PI);
    onLimb(ctx, x, y, r, -90, () => drawDomeCity(ctx, t));
    onLimb(ctx, x, y, r, -128, () => drawAlien(ctx, t, P.green, P.greenLip, 0.4));
    onLimb(ctx, x, y, r, -142, () => drawAlien(ctx, t, P.yellow, P.yellowLip, 1.7, 1));
    onLimb(ctx, x, y, r, -52, () => drawAlien(ctx, t, P.blue, P.blueLip, 2.9));
    onLimb(ctx, x, y, r, -38, () => drawFlag(ctx, t, P.red));
  }
}
/** things that drift past the window between planets: comets, asteroids, a UFO, a satellite */
function drawFlyby(ctx, wx, wy, ww, wh, t) {
  const period = 4.2, k = Math.floor(t / period), u = (t - k * period) / 2.6;
  if (u >= 1) return;
  const kind = k % 4, a = hash(k * 3.3), fromLeft = a < 0.5, dir = fromLeft ? 1 : -1;
  const y0 = wy + wh * (0.1 + hash(k * 5.1) * 0.4), x = fromLeft ? wx - 50 + u * (ww + 100) : wx + ww + 50 - u * (ww + 100);
  if (kind === 0) {         // comet
    const y = y0 + u * wh * 0.3, tail = ww * 0.3;
    const tg = ctx.createLinearGradient(x, y, x - dir * tail, y - tail * 0.3);
    tg.addColorStop(0, "rgba(180,240,255,0.95)"); tg.addColorStop(1, "rgba(180,240,255,0)");
    ctx.strokeStyle = tg; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dir * tail, y - tail * 0.3); ctx.stroke(); ctx.lineCap = "butt";
    circ(ctx, x, y, 7, "#fff"); circ(ctx, x, y, 4, "#BDE8FF");
    for (let i = 0; i < 4; i++) sparkle(ctx, x - dir * (14 + i * 14), y - (4 + i * 4) + Math.sin(t * 9 + i) * 3, 7 - i, "#fff");
  } else if (kind === 1) {  // tumbling asteroids
    for (const [dx, dy, sz, sp] of [[0, 0, 22, 1.4], [-46, 26, 13, -2.2], [-24, -30, 9, 3]]) {
      ctx.save(); ctx.translate(x + dir * dx, y0 + dy + u * 20); ctx.rotate(t * sp);
      ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2, rr = sz * (0.75 + 0.3 * hash(i * 7 + sz)); i ? ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : ctx.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      ctx.closePath(); ctx.fillStyle = "#8B6B4E"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#5E4630"; ctx.stroke();
      circ(ctx, -sz * 0.25, -sz * 0.15, sz * 0.22, "#6F543B"); circ(ctx, sz * 0.3, sz * 0.25, sz * 0.14, "#6F543B");
      ctx.restore();
    }
  } else if (kind === 2) {  // flying saucer with an alien pilot
    const y = y0 + Math.sin(t * 5) * 8;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 4) * 0.12);
    ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.moveTo(-10, 6); ctx.lineTo(10, 6); ctx.lineTo(24, 46); ctx.lineTo(-24, 46); ctx.closePath(); ctx.fillStyle = "#8FF0E6"; ctx.fill(); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(0, -4, 15, Math.PI, 0); ctx.closePath(); ctx.fillStyle = "rgba(143,233,255,0.75)"; ctx.fill();
    circ(ctx, 0, -8, 6, P.green); circ(ctx, -2, -9, 1.5, P.pupil); circ(ctx, 2, -9, 1.5, P.pupil);
    ell(ctx, 0, 2, 32, 9, "#7F8C99"); ell(ctx, 0, 0, 32, 9, "#C9D3D9");
    for (let i = -2; i <= 2; i++) circ(ctx, i * 12, 1, 2.6, (Math.floor(t * 6) + i + 9) % 3 === 0 ? P.yellow : P.red);
    ctx.restore();
  } else {                  // satellite
    ctx.save(); ctx.translate(x, y0 + u * wh * 0.15); ctx.rotate(-0.4 + Math.sin(t) * 0.1);
    for (const sx of [-1, 1]) { fillRR(ctx, sx > 0 ? 9 : -37, -8, 28, 16, 2, "#1F6FB5"); ctx.strokeStyle = "#8FD3FF"; ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo((sx > 0 ? 9 : -37) + i * 7, -8); ctx.lineTo((sx > 0 ? 9 : -37) + i * 7, 8); ctx.stroke(); } }
    fillRR(ctx, -9, -11, 18, 22, 4, "#DDE5EA"); fillRR(ctx, -9, -11, 18, 6, 3, P.yellow);
    fillRR(ctx, -1, -22, 2, 11, 1, "#9AA7B0"); circ(ctx, 0, -23, 3, (Math.floor(t * 3) % 2) ? P.red : "#7F1D1D");
    ctx.restore();
  }
}
/** round dial with a swinging needle */
function drawDial(ctx, x, y, r, value, color, label) {
  circ(ctx, x, y + 2, r, "#10233A"); circ(ctx, x, y, r, "#0B1A2C");
  ctx.lineWidth = r * 0.16; ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(255,255,255,0.15)"; ctx.beginPath(); ctx.arc(x, y, r * 0.72, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke();
  ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(x, y, r * 0.72, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * value)); ctx.stroke(); ctx.lineCap = "butt";
  const a = Math.PI * (0.8 + 1.4 * value);
  ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1.5, r * 0.09); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6); ctx.stroke(); ctx.lineCap = "butt";
  circ(ctx, x, y, r * 0.14, "#fff");
  if (label) { ctx.font = `900 ${Math.max(6, r * 0.34)}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#8FD3FF"; ctx.fillText(label, x, y + r * 0.5); }
}
function drawCockpit(ctx, w, h, p, t, opts = {}) {
  const mini = !!opts.mini, st = cockpitState(mini ? "mini" : "main");
  const dt = st.last == null ? 0 : Math.min(t - st.last, 0.1); st.last = t;
  const moving = opts.moving !== false && p < 1;
  // layout: switches along the top, window on the left, distance gauge on the right, console along the bottom
  const top = mini ? 0 : h * 0.065;
  const gw = mini ? w * 0.2 : Math.max(58, w * 0.18), gap = mini ? 3 : 8;
  const winX = mini ? 3 : 8, winY = top + (mini ? 3 : 4), winW = w - gw - gap - winX * 2, consoleTop = h * (mini ? 0.78 : 0.7);
  const winH = consoleTop - winY + h * 0.05, wr = mini ? 10 : 28;
  // cockpit walls
  fillRR(ctx, 0, 0, w, h, mini ? 12 : 22, "#1B3550");
  if (!mini) {
    // overhead panel: toggle switches and status lights
    fillRR(ctx, 0, 0, w, top + 6, 14, "#27496E"); ctx.fillStyle = "#1B3550"; ctx.fillRect(0, top, w, 8);
    const n = 13;
    for (let i = 0; i < n; i++) {
      const x = w * 0.06 + i * (w * 0.88 / (n - 1)), cy0 = top * 0.5;
      if (i % 3 === 1) { fillRR(ctx, x - 3, cy0 - 5, 6, 10, 3, "#0B1A2C"); const up = Math.floor(t * 0.7 + i) % 2 === 0; circ(ctx, x, cy0 + (up ? -3 : 3), 3, "#DDE5EA"); }
      else { const on = (Math.floor(t * (1.5 + (i % 4) * 0.4) + i * 1.7) % 3) !== 0; ctx.globalAlpha = on ? 1 : 0.3; circ(ctx, x, cy0, 3.2, [P.green, P.yellow, P.red, "#4FE3FF", P.orange][i % 5]); ctx.globalAlpha = 1; }
    }
  }
  // ---- the window
  ctx.save(); rrect(ctx, winX, winY, winW, winH, wr); ctx.clip();
  const g = ctx.createLinearGradient(0, winY, 0, winY + winH);
  g.addColorStop(0, "#150E45"); g.addColorStop(0.55, "#33248F"); g.addColorStop(1, "#2B5FC2");
  ctx.fillStyle = g; ctx.fillRect(winX, winY, winW, winH);
  const cx = winX + winW / 2, cy = winY + winH * 0.42;
  // nebula clouds
  for (const [nx, ny, nr, c] of [[0.25, -0.12, 0.55, "255,138,210"], [-0.3, 0.2, 0.5, "79,227,255"], [0.05, 0.3, 0.4, "184,118,255"]]) {
    const neb = ctx.createRadialGradient(cx + winW * nx, cy + winH * ny, 0, cx + winW * nx, cy + winH * ny, winW * nr);
    neb.addColorStop(0, `rgba(${c},0.2)`); neb.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = neb; ctx.fillRect(winX, winY, winW, winH);
  }
  // stars streaming toward us
  const speed = moving ? 0.22 : 0;
  for (const s of st.stars) {
    const z0 = s.z; s.z -= speed * dt;
    if (s.z <= 0.04) { s.z = 1; s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; continue; }
    const k = winW * 0.35, x1 = cx + s.x / s.z * k, y1 = cy + s.y / s.z * k, x0 = cx + s.x / z0 * k, y0 = cy + s.y / z0 * k;
    if (x1 < winX - 10 || x1 > winX + winW + 10 || y1 < winY - 10 || y1 > winY + winH + 10) { s.z = 1; continue; }
    const size = Math.max(0.6, (1 - s.z) * (mini ? 1.6 : 3.2));
    ctx.globalAlpha = Math.min(1, (1 - s.z) * 1.6);
    ctx.strokeStyle = s.c; ctx.lineWidth = size; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + (x1 - x0) * 0.4, y1 + (y1 - y0) * 0.4); ctx.stroke();
  }
  ctx.globalAlpha = 1; ctx.lineCap = "butt";
  // planets: tiny and far away, then growing faster and faster until they whoosh past
  const base = winH * 0.95, planet = mini ? drawPlanet : drawBigPlanet;
  for (const f of FLYBYS) {
    if (p < f.from || p > f.to) continue;
    const u = (p - f.from) / (f.to - f.from), zz = Math.pow(14, 1 - u);
    const r = base / zz, x = cx + f.side * winW * 0.8 / zz * (1 + u * 0.6), y = cy + f.dy * winH / zz + winH * 0.12 * u;
    planet(ctx, f.kind, x, y, r, t);
    if (!mini && u < 0.55) {
      ctx.font = `900 13px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillText(f.name, x, y + r * 1.08 + 6);
    }
  }
  // destination: grows from a dot to filling the window as we arrive
  if (p > 0.66) {
    const u = Math.min((p - 0.66) / 0.34, 1), zz = Math.pow(12, 1 - u) * 1.9;
    const r = base * 0.75 / zz, x = cx, y = cy + winH * 0.2 * u;
    planet(ctx, "dest", x, y, r, t);
    if (!mini && u < 0.6) { ctx.font = `900 14px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillStyle = "#FFE46B"; ctx.fillText("Planet Zoom", x, y + r * 1.1 + 6); }
    // welcome fireworks just before landing
    if (!mini && u > 0.8) for (let i = 0; i < 3; i++) { const fu = (t * 0.9 + i * 0.33) % 1, fx = winX + winW * (0.2 + i * 0.3), fy = winY + winH * (0.18 + 0.1 * (i % 2));
      ctx.globalAlpha = 1 - fu; for (let k = 0; k < 10; k++) { const an = k / 10 * Math.PI * 2; circ(ctx, fx + Math.cos(an) * fu * 26, fy + Math.sin(an) * fu * 26, 2.2, [P.yellow, P.pink, "#4FE3FF"][i]); } ctx.globalAlpha = 1; }
  }
  if (!mini && moving) drawFlyby(ctx, winX, winY, winW, winH, t);
  // glass shine
  ctx.globalAlpha = 0.1; ctx.fillStyle = "#fff";
  ctx.beginPath(); ctx.moveTo(winX, winY + winH * 0.55); ctx.lineTo(winX + winW * 0.35, winY); ctx.lineTo(winX + winW * 0.5, winY); ctx.lineTo(winX, winY + winH * 0.8); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(winX + winW * 0.62, winY); ctx.lineTo(winX + winW * 0.68, winY); ctx.lineTo(winX + winW * 0.3, winY + winH); ctx.lineTo(winX + winW * 0.24, winY + winH); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();
  // window frame: dark outer band, glowing inner edge, rivets
  rrect(ctx, winX, winY, winW, winH, wr); ctx.lineWidth = mini ? 4 : 10; ctx.strokeStyle = "#2C4F73"; ctx.stroke();
  rrect(ctx, winX, winY, winW, winH, wr); ctx.lineWidth = mini ? 2 : 3.5; ctx.strokeStyle = "#4FE3FF"; ctx.stroke();
  if (!mini) {
    for (let i = 0; i <= 6; i++) { const rx = winX + wr + i * (winW - wr * 2) / 6; circ(ctx, rx, winY - 1, 2, "#8FB4D6"); }
    for (let i = 0; i <= 4; i++) { const ry = winY + wr + i * (consoleTop - winY - wr * 1.2) / 4; circ(ctx, winX - 1, ry, 2, "#8FB4D6"); circ(ctx, winX + winW + 1, ry, 2, "#8FB4D6"); }
  }
  // ---- console along the bottom
  const ct = consoleTop, ch = h - ct;
  ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, ct + h * 0.06); ctx.quadraticCurveTo(w * 0.04, ct, w * 0.12, ct); ctx.lineTo(w * 0.88, ct); ctx.quadraticCurveTo(w * 0.96, ct, w, ct + h * 0.06); ctx.lineTo(w, h); ctx.closePath();
  ctx.fillStyle = "#2C4F73"; ctx.fill();
  ctx.fillStyle = "#3E6A94"; ctx.fillRect(w * 0.1, ct, w * 0.8, mini ? 2 : 4);
  if (!mini) {
    ctx.fillStyle = "#234466"; ctx.fillRect(0, ct + ch * 0.62, w, ch * 0.38);
    const sy = ct + ch * 0.14, sh = ch * 0.42;
    // left screen: wobbly signal line
    const lx = w * 0.035, lw = w * 0.19;
    fillRR(ctx, lx, sy, lw, sh, 7, "#145A32"); fillRR(ctx, lx + 3, sy + 3, lw - 6, sh - 6, 5, "#3BD16F");
    ctx.strokeStyle = "rgba(10,60,30,0.65)"; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 14; i++) { const xx = lx + 6 + i * (lw - 12) / 14, yy = sy + sh / 2 + Math.sin(i * 0.9 + t * 3) * sh * 0.22 * Math.sin(i * 0.4 + t); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
    // radar with a sweeping line and blips
    const rx = w * 0.31, ry = sy + sh / 2, rr = sh * 0.56;
    circ(ctx, rx, ry + 2, rr + 3, "#10233A"); circ(ctx, rx, ry, rr, "#0E3B24");
    ctx.strokeStyle = "rgba(59,209,111,0.5)"; ctx.lineWidth = 1; for (const k of [0.4, 0.75]) { ctx.beginPath(); ctx.arc(rx, ry, rr * k, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(rx - rr, ry); ctx.lineTo(rx + rr, ry); ctx.moveTo(rx, ry - rr); ctx.lineTo(rx, ry + rr); ctx.stroke();
    const sw = t * 2.2;
    ctx.save(); ctx.beginPath(); ctx.moveTo(rx, ry); ctx.arc(rx, ry, rr, sw - 0.7, sw); ctx.closePath(); ctx.fillStyle = "rgba(59,209,111,0.35)"; ctx.fill(); ctx.restore();
    ctx.strokeStyle = "#7CFFB0"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + Math.cos(sw) * rr, ry + Math.sin(sw) * rr); ctx.stroke();
    for (const [ba, bd] of [[0.6, 0.55], [2.4, 0.8], [4.4, 0.35]]) { const fade = 1 - (((sw - ba) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2); ctx.globalAlpha = fade; circ(ctx, rx + Math.cos(ba) * rr * bd, ry + Math.sin(ba) * rr * bd, 2.2, "#C8FFD9"); ctx.globalAlpha = 1; }
    // middle: two rows of blinking buttons
    const bx0 = w * 0.41, bw = w * 0.18, cols = 5;
    for (let row = 0; row < 2; row++) for (let i = 0; i < cols; i++) {
      const bx = bx0 + i * bw / (cols - 1), byy = sy + sh * (0.22 + row * 0.5), on = (Math.floor(t * (1 + ((i + row) % 3) * 0.6) + i * 1.3 + row) % 2) === 0;
      const col = [P.red, P.yellow, P.green, "#4FE3FF", P.orange, P.pink][(i + row * 2) % 6];
      fillRR(ctx, bx - 5, byy - 4 + 2, 10, 8, 3, "#10233A"); ctx.globalAlpha = on ? 1 : 0.4; fillRR(ctx, bx - 5, byy - 4, 10, 8, 3, col); ctx.globalAlpha = 1;
    }
    // dials: speed and fuel
    const dr = Math.min(sh * 0.5, w * 0.06);
    drawDial(ctx, w * 0.685, sy + sh / 2, dr, moving ? 0.72 + Math.sin(t * 5) * 0.06 : 0.05, "#4FE3FF", "SPEED");
    drawDial(ctx, w * 0.685 + dr * 2.3, sy + sh / 2, dr, Math.max(0.06, 1 - p * 0.9), p > 0.8 ? P.red : P.green, "FUEL");
    // right screen: bouncing bar meters
    const qx = w * 0.865, qw = w * 0.105;
    fillRR(ctx, qx, sy, qw, sh, 7, "#145A32"); fillRR(ctx, qx + 3, sy + 3, qw - 6, sh - 6, 5, "#0E3B24");
    for (let i = 0; i < 4; i++) { const bh = (sh - 12) * (0.3 + 0.6 * Math.abs(Math.sin(t * (2 + i * 0.7) + i))); fillRR(ctx, qx + 6 + i * (qw - 12) / 4, sy + sh - 6 - bh, (qw - 12) / 4 - 2, bh, 1.5, i === 3 ? P.yellow : "#3BD16F"); }
    // lower strip: sliders, vents and a keypad (the time pill sits over the middle)
    const ly = ct + ch * 0.74;
    for (let i = 0; i < 3; i++) { const sx = w * (0.05 + i * 0.055); fillRR(ctx, sx, ly, 5, ch * 0.2, 2.5, "#0B1A2C"); const k = 0.5 + 0.45 * Math.sin(t * (0.8 + i * 0.3) + i * 2); fillRR(ctx, sx - 3, ly + (ch * 0.2 - 6) * k, 11, 6, 2, [P.orange, "#4FE3FF", P.green][i]); }
    for (let i = 0; i < 4; i++) fillRR(ctx, w * 0.24, ly + i * ch * 0.055, w * 0.09, 2.5, 1, "#10233A");
    for (let i = 0; i < 6; i++) fillRR(ctx, w * (0.7 + (i % 3) * 0.035), ly + Math.floor(i / 3) * ch * 0.11, w * 0.026, ch * 0.08, 2, i === ((Math.floor(t * 2)) % 6) ? "#fff" : "#8FB4D6");
    ctx.globalAlpha = (Math.floor(t * 1.5) % 2) ? 1 : 0.35; fillRR(ctx, w * 0.85, ly, w * 0.11, ch * 0.19, 4, p > 0.9 ? P.green : P.red); ctx.globalAlpha = 1;
    ctx.font = `900 ${Math.max(6, ch * 0.09)}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.fillText(p > 0.9 ? "LAND" : "WARP", w * 0.905, ly + ch * 0.1);
  }
  // ---- distance gauge
  const gx = w - gw - (mini ? 3 : 6), gy = winY, gh = consoleTop - winY - (mini ? 4 : 10);
  fillRR(ctx, gx, gy + 4, gw, gh, mini ? 8 : 16, "#10233A"); fillRR(ctx, gx, gy, gw, gh, mini ? 8 : 16, "#234466");
  if (!mini) { rrect(ctx, gx + 2, gy + 2, gw - 4, gh - 4, 14); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(79,227,255,0.5)"; ctx.stroke(); }
  const labelH = mini ? 0 : 40, tubeX = gx + gw * 0.5 - (mini ? 5 : 9), tubeW = mini ? 10 : 18;
  const tubeTop = gy + labelH + (mini ? 10 : 30), tubeBot = gy + gh - (mini ? 8 : 16), tubeH = tubeBot - tubeTop;
  if (!mini) {
    ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillStyle = "#8FD3FF"; ctx.font = "900 10px Nunito, ui-rounded, system-ui, sans-serif";
    ctx.fillText("MILES LEFT", gx + gw / 2, gy + 7);
    ctx.fillStyle = "#fff"; ctx.font = `900 ${Math.min(20, gw * 0.34)}px Nunito, ui-rounded, system-ui, sans-serif`;
    ctx.fillText(String(Math.ceil((1 - p) * 1000)), gx + gw / 2, gy + 20);
  }
  fillRR(ctx, tubeX, tubeTop, tubeW, tubeH, tubeW / 2, "#0B1A2C");
  const fillH = Math.max(tubeW, tubeH * p);
  const fg = ctx.createLinearGradient(0, tubeBot, 0, tubeTop); fg.addColorStop(0, P.blue); fg.addColorStop(1, "#4FE3FF");
  rrect(ctx, tubeX, tubeBot - fillH, tubeW, fillH, tubeW / 2); ctx.fillStyle = fg; ctx.fill();
  ctx.globalAlpha = 0.45; fillRR(ctx, tubeX + tubeW * 0.2, tubeBot - fillH + 4, tubeW * 0.22, Math.max(fillH - 8, 0), 3, "#fff"); ctx.globalAlpha = 1;
  if (!mini && moving) for (let i = 0; i < 3; i++) { const bu = (t * 0.5 + i * 0.33) % 1; ctx.globalAlpha = 0.6 * (1 - bu); circ(ctx, tubeX + tubeW * (0.35 + 0.3 * (i % 2)), tubeBot - 4 - bu * Math.max(fillH - 10, 0), 2, "#fff"); ctx.globalAlpha = 1; }
  for (let i = 1; i < 10; i++) { const yy = tubeBot - tubeH * i / 10; ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(tubeX - (mini ? 3 : 6), yy - 0.5, mini ? 2 : 4, 1); }
  // planets along the gauge: they light up when passed
  for (const [kind, u] of [["earth", 0], ["moon", 0.25], ["mars", 0.5], ["jupiter", 0.75], ["dest", 1]]) {
    const yy = tubeBot - tubeH * u, px = tubeX + tubeW + (mini ? 6 : 12), pr = mini ? 3.5 : (kind === "dest" ? 8 : 6.5);
    ctx.globalAlpha = p >= u - 0.001 ? 1 : 0.4; drawPlanet(ctx, kind, px, yy, pr, t); ctx.globalAlpha = 1;
  }
  // rocket marker riding the gauge
  drawRocket(ctx, tubeX + tubeW / 2, tubeBot - fillH + tubeW / 2 - (mini ? 6 : 12), mini ? 13 : 26, -Math.PI / 2, t, moving);
  return h;
}
function drawRocketTimer(ctx, w, h, sess, t) { return drawCockpit(ctx, w, h, sess.progress, t, { moving: !sess.paused }); }

// ---- Brick Builder: toy bricks drop in and click together into a picture
const BRICK_COLORS = { R: P.red, O: P.orange, Y: P.yellow, G: P.green, B: P.blue, P: P.purple, K: P.pink, W: "#FFFFFF", D: "#3C4A52", L: "#B9C7D1", T: P.teal, N: "#A9713F" };
const BUILDS = {
  unicorn: ["...........Y..", "..........YW..", ".K.......WWWW.", "KK.......WWDW.", "KK......WWWWWK", ".K.PPWWWWWWW..", ".KWWPWWWWWW...", "..WWWWWWWWW...", "..WWWWWWWWW...", "..WW.WW.WWW...", "..WW....WW....", "..WW....WW....", "..YY....YY...."],
  car: ["................", ".....BBBBBB.....", "....BWWBBWWB....", "....BWWBBWWB....", ".RRRRRRRRRRRRRR.", "YRRRRRRRRRRRRRRO", ".RDDRRRRRRRRDDR.", "..DD........DD.."],
  castle: ["..R........R..", "..D........D..", "L.L.L....L.L.L", "LLLLL.LL.LLLLL", "LLLLLLLLLLLLLL", "LBLLLLLLLLLLBL", "LLLLLLNNLLLLLL", "LLLLLNNNNLLLLL", "LLLLLNNNNLLLLL", "GGGGGNNNNGGGGG"],
  robot: [".....RR.....", ".....DD.....", "..LLLLLLLL..", "..LBBLLBBL..", "..LLLLLLLL..", "..LLRRRRLL..", "....DDDD....", ".YTTTTTTTTY.", ".YTTOOTTTTY.", ".YTTTTTTTTY.", "...TT..TT...", "..DDD..DDD.."],
  rocket: ["....RR....", "...RRRR...", "...WWWW...", "..WWWWWW..", "..WWBBWW..", "..WWBBWW..", "..WWWWWW..", "..WWWWWW..", ".RWWWWWWR.", "RRWWWWWWRR", "RR.DDDD.RR", "...OYYO...", "....YY...."],
  duck: ["....YYYY....", "...YYDYY....", "...YYYYOOO..", "...YYYY.....", "YY.YYYYYY...", "YYYYYYYYYY..", "YYYYWWYYYY..", ".YYYYYYYYY..", "..YYYYYYY...", "...OO.OO...."],
};
const BUILD_ORDER = ["unicorn", "car", "castle", "robot", "rocket", "duck"];
const buildCache = {};
/** split a picture into bricks (runs of one color, up to 4 studs wide), bottom row first */
function buildPlan(id) {
  if (buildCache[id]) return buildCache[id];
  const rows = BUILDS[id], H = rows.length, W = rows[0].length, bricks = [], rnd = seeded(id.length * 31 + H);
  for (let r = H - 1; r >= 0; r--) {
    let c = 0;
    while (c < W) {
      const ch = rows[r][c];
      if (ch === ".") { c++; continue; }
      let n = 1; const max = 2 + Math.floor(rnd() * 3);
      while (n < max && c + n < W && rows[r][c + n] === ch) n++;
      bricks.push({ r, c, n, color: BRICK_COLORS[ch] });
      c += n;
    }
  }
  return (buildCache[id] = { W, H, bricks });
}
function drawBrick(ctx, x, y, cell, n, color) {
  const w = cell * n, lip = shade(color), sw = cell * 0.52, sh = cell * 0.2;
  for (let i = 0; i < n; i++) {          // studs on top
    fillRR(ctx, x + i * cell + (cell - sw) / 2, y - sh, sw, sh + 2, sh * 0.5, lip);
    fillRR(ctx, x + i * cell + (cell - sw) / 2, y - sh, sw, sh * 0.75, sh * 0.5, color);
  }
  fillRR(ctx, x + 0.5, y, w - 1, cell, cell * 0.14, lip);
  fillRR(ctx, x + 0.5, y, w - 1, cell * 0.82, cell * 0.14, color);
  ctx.globalAlpha = 0.3; fillRR(ctx, x + cell * 0.12, y + cell * 0.1, w - cell * 0.24, cell * 0.13, cell * 0.06, "#fff"); ctx.globalAlpha = 1;
  rrect(ctx, x + 0.5, y, w - 1, cell, cell * 0.14); ctx.lineWidth = Math.max(1, cell * 0.06); ctx.strokeStyle = "rgba(20,40,60,0.35)"; ctx.stroke();
}
/** `p` 0...1 is how much is built; bricks drop in one after another */
function drawBrickBuild(ctx, id, x, y, w, h, p, t, live) {
  const plan = buildPlan(id), cr = Math.min(22, w * 0.1);
  // sky card with clouds and a green baseplate
  fillRR(ctx, x, y + 5, w, h, cr, P.border);
  ctx.save(); rrect(ctx, x, y, w, h, cr); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "#8FD3FF"); g.addColorStop(1, "#D9F1FF"); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.globalAlpha = 0.9;
  for (const [u, v, k] of [[0.18, 0.16, 1], [0.72, 0.1, 0.8], [0.9, 0.3, 0.6]]) { const cx = x + w * u + (live ? Math.sin(t * 0.2 + u * 9) * 6 : 0), cy = y + h * v, cs = w * 0.07 * k; circ(ctx, cx, cy, cs, "#fff"); circ(ctx, cx + cs, cy + cs * 0.2, cs * 0.8, "#fff"); circ(ctx, cx - cs, cy + cs * 0.25, cs * 0.7, "#fff"); }
  ctx.globalAlpha = 1;
  const baseH = h * 0.1, cell = Math.min((w * 0.9) / plan.W, (h - baseH - h * 0.08) / (plan.H + 0.4));
  const ox = x + (w - cell * plan.W) / 2, floor = y + h - baseH;
  ctx.fillStyle = P.greenLip; ctx.fillRect(x, floor, w, baseH); ctx.fillStyle = P.green; ctx.fillRect(x, floor, w, baseH * 0.7);
  for (let sx = x + cell * 0.3; sx < x + w; sx += cell) { fillRR(ctx, sx, floor - cell * 0.16, cell * 0.5, cell * 0.2, cell * 0.08, P.green); }
  // bricks: the ones already placed, then the one dropping in
  const N = plan.bricks.length, fi = Math.min(p / 0.985, 1) * N, DROP = 0.9;
  for (let i = 0; i < N; i++) {
    const b = plan.bricks[i], u = fi - i;       // 0 = starts falling, 1 = lands (in "bricks" of time)
    if (u <= 0) break;
    const bx = ox + b.c * cell, by = floor - (plan.H - b.r) * cell;
    let dy = 0;
    if (u < DROP) { const k = u / DROP; dy = -(1 - k * k) * (by - y + cell * 2); }
    else if (u < DROP + 0.5) dy = -Math.sin((u - DROP) / 0.5 * Math.PI) * cell * 0.12;     // tiny settle bounce
    drawBrick(ctx, bx, by + dy, cell, b.n, b.color);
  }
  ctx.restore();
  rrect(ctx, x, y, w, h, cr); ctx.lineWidth = 3; ctx.strokeStyle = P.border; ctx.stroke();
  return Math.floor(Math.max(fi - DROP, 0));      // how many have landed
}
function drawBrickTimer(ctx, w, h, sess, t) {
  const landed = drawBrickBuild(ctx, sess.pet, 0, 0, w, h - 8, sess.progress, t, true);
  if (landed > (sess.landed || 0)) { AudioEngine.playQuiet("clack", 0.1); buzz(6); }
  sess.landed = landed;
  return h - 8;
}

// ---- Marble Run: marbles roll down a snaking tube and line up into a picture
const TUBE_BG = "#5B6F80";
const TUBE_PICS = {
  heart: [".........", ".RR...RR.", "RRRR.RRRR", "RRRRRRRRR", ".RRRRRRR.", "..RRRRR..", "...RRR...", "....R...."],
  smiley: ["..YYYYY..", ".YYYYYYY.", "YYDYYYDYY", "YYYYYYYYY", "YDYYYYYDY", "YYDDDDDYY", ".YYYYYYY.", "..YYYYY.."],
  robot: ["....R....", ".LLLLLLL.", ".LBBLBBL.", ".LLLLLLL.", ".LDRDRDL.", ".LLLLLLL.", "..TT.TT..", "........."],
  star: ["....Y....", "....Y....", "YYYYYYYYY", ".YYYYYYY.", "..YYYYY..", "..YYYYY..", ".YYY.YYY.", ".Y.....Y."],
  fish: [".........", "...OOO...", "O.OOOOOO.", "OOOOOODO.", "OOOOOOOOO", "OOOOWWOO.", "O.OOOOOO.", "...OOO..."],
  flower: ["...KKK...", "..KKKKK..", "..KKYKK..", "..KKKKK..", "...KKK...", "....G....", ".GG.G.GG.", "..GGGGG.."],
};
const TUBE_ORDER = ["heart", "smiley", "robot", "star", "fish", "flower"];
function tubeGeometry(x, y, w, h) {
  const C = 9, R = 8, d = Math.min(w * 0.95 / (C + 1.273), h * 0.94 / ((R - 1) * 1.273 + 1.25)), s = d * 4 / Math.PI;   // bend arc = exactly 2 marbles
  const xl = x + (w - (C - 1) * d) / 2, xr = xl + (C - 1) * d, y0 = y + (h - ((R - 1) * s)) / 2;
  const startX = x - d, lead = xl - startX, rowLen = (C + 1) * d;
  const N = R * C + (R - 1), total = lead + (R - 1) * rowLen + (C - 1) * d;
  const pos = dist => {
    if (dist < lead) return [startX + dist, y0];
    const u = dist - lead, r = Math.min(Math.floor(u / rowLen), R - 1), v = u - r * rowLen, even = r % 2 === 0, yr = y0 + r * s;
    if (v <= (C - 1) * d || r === R - 1) { const vv = Math.min(v, (C - 1) * d); return [even ? xl + vv : xr - vv, yr]; }
    const a = (v - (C - 1) * d) / (2 * d) * Math.PI;
    return [even ? xr + Math.sin(a) * s / 2 : xl - Math.sin(a) * s / 2, yr + s / 2 - Math.cos(a) * s / 2];
  };
  /** distance along the tube for slot k (0 = first spot after the entrance) */
  const slotDist = k => { const r = Math.floor(k / (C + 1)), j = k - r * (C + 1); return lead + r * rowLen + j * d; };
  const path = ctx => {
    ctx.beginPath(); ctx.moveTo(startX, y0);
    for (let r = 0; r < R; r++) {
      const even = r % 2 === 0, yr = y0 + r * s;
      ctx.lineTo(even ? xr : xl, yr);
      if (r < R - 1) ctx.arc(even ? xr : xl, yr + s / 2, s / 2, -Math.PI / 2, Math.PI / 2, !even);
    }
  };
  return { C, R, d, s, N, total, pos, slotDist, path };
}
function drawMarbleC(ctx, x, y, r, main, lip) {
  circ(ctx, x, y, r, lip); circ(ctx, x, y - r * 0.1, r * 0.87, main);
  ctx.globalAlpha = 0.7; circ(ctx, x - r * 0.36, y - r * 0.42, r * 0.24, "#fff"); ctx.globalAlpha = 1;
}
const tubeColorCache = {};
function tubeColors(id, G) {
  if (tubeColorCache[id]) return tubeColorCache[id];
  const pic = TUBE_PICS[id], out = [];
  for (let k = 0; k < G.N; k++) {
    const r = Math.floor(k / (G.C + 1)), j = k - r * (G.C + 1);
    const ch = j >= G.C ? "." : pic[r][r % 2 === 0 ? j : G.C - 1 - j];
    const main = ch === "." ? TUBE_BG : BRICK_COLORS[ch];
    out.push([main, shade(main)]);
  }
  return (tubeColorCache[id] = out);
}
/** `e` seconds elapsed of `duration`; marbles are timed so the tube is exactly full at the end */
function drawMarbleTube(ctx, id, x, y, w, h, e, duration, t) {
  const cr = Math.min(22, w * 0.1);
  fillRR(ctx, x, y + 5, w, h, cr, P.border); fillRR(ctx, x, y, w, h, cr, "#16242C");
  ctx.save(); rrect(ctx, x, y, w, h, cr); ctx.clip();
  const G = tubeGeometry(x, y, w, h), colors = tubeColors(id, G), d = G.d;
  // the glass tube: outer wall, dark inside
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  G.path(ctx); ctx.lineWidth = d * 1.22; ctx.strokeStyle = "#7FA6C4"; ctx.stroke();
  G.path(ctx); ctx.lineWidth = d * 1.06; ctx.strokeStyle = "#0E1A21"; ctx.stroke();
  // marbles: marble i ends in slot N-1-i, so the tube fills from the bottom end backward
  // A steady stream at a gentle rolling speed: the first marble takes a while to wind down to the bottom,
  // then the rest keep arriving one after another until the tube is full.
  const finish = duration * 0.985, firstTrip = Math.min(duration * 0.2, 14), speed = G.slotDist(G.N - 1) / firstTrip;
  const gapTime = (finish - firstTrip) / (G.N - 1);
  let landed = 0;
  for (let i = 0; i < G.N; i++) {
    const k = G.N - 1 - i, target = G.slotDist(k), land = firstTrip + i * gapTime, enter = land - target / speed;
    if (e < enter) break;
    const dist = Math.min((e - enter) * speed, target);
    if (e >= land) landed++;
    const [mx, my] = G.pos(dist);
    drawMarbleC(ctx, mx, my, d / 2 * 0.94, colors[k][0], colors[k][1]);
  }
  // glass shine over everything
  G.path(ctx); ctx.lineWidth = d * 1.06; ctx.strokeStyle = "rgba(255,255,255,0.07)"; ctx.stroke();
  ctx.save(); ctx.translate(0, -d * 0.3); G.path(ctx); ctx.lineWidth = d * 0.1; ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.stroke(); ctx.restore();
  ctx.lineCap = "butt";
  ctx.restore();
  rrect(ctx, x, y, w, h, cr); ctx.lineWidth = 3; ctx.strokeStyle = P.border; ctx.stroke();
  return landed;
}
function drawTubeTimer(ctx, w, h, sess, t) {
  const landed = drawMarbleTube(ctx, sess.pet, 0, 0, w, h - 8, sess.elapsed, sess.duration, t);
  
  if (landed > (sess.landed || 0)) AudioEngine.playQuiet("clack", 0.07);
  sess.landed = landed;
  return h - 8;
}

// ---- Block Drop: falling four-square blocks fill the whole well and make a pixel picture
const BLOCK_COLORS = { R: "#FF4B4B", O: "#FF9A0A", Y: "#FFD23D", G: "#5BCB0C", T: "#2EC4B6", B: "#1FB2F5", P: "#9B6BFF", K: "#FF7AC6",
  W: "#FFFFFF", D: "#2B3440", N: "#A9713F", S: "#8FD3FF", L: "#CDEBFF", V: "#24306B", M: "#C04BD9" };
const BLOCK_PICS = {
  rainbow: ["SSSSSSSSSS", "SSRRRRRRSS", "SRROOOORRS", "RROOYYOORR", "ROOYGGYOOR", "ROYGBBGYOR", "OYGBPPBGYO", "OYGBSSBGYO",
    "YGBPSSPBGY", "YGBSSSSBGY", "WWWSSSSWWW", "WWWWSSWWWW", "GGGGGGGGGG", "GGGGGGGGGG"],
  heart: ["LLLLLLLLLL", "LRRRLLRRRL", "RRWRRRRRRR", "RWRRRRRRRR", "RRRRRRRRRR", "RRRRRRRRRR", "LRRRRRRRRL", "LLRRRRRRLL",
    "LLLRRRRLLL", "LLLLRRLLLL", "LLLLLLLLLL", "GGGGGGGGGG", "GYGGKGGPGG", "GGGGGGGGGG"],
  smiley: ["SSSSSSSSSS", "SSSYYYYSSS", "SSYYYYYYSS", "SYYDYYDYYS", "SYYDYYDYYS", "SYYYYYYYYS", "SYDYYYYDYS", "SYYDDDDYYS",
    "SSYYYYYYSS", "SSSYYYYSSS", "SSSSSSSSSS", "GGGGGGGGGG", "NNNNNNNNNN", "NNNNNNNNNN"],
  rocket: ["VVVVVWVVVV", "VVVVRRVVVV", "VWVRRRRVVV", "VVVWWWWVVV", "VVVWBBWVVW", "VVVWBBWVVV", "VVVWWWWVVV", "VVRWWWWRVV",
    "VRRWWWWRRV", "VRRDDDDRRV", "VVVOYYOVVV", "VVVVOOVVVV", "VWVVVVVVWV", "VVVVVVVVVV"],
  cat: ["PPPPPPPPPP", "POPPPPPPOP", "POOPPPPOOP", "POOOOOOOOP", "OODDOODDOO", "OOWDOOWDOO", "OOOOKKOOOO", "OOOODDOOOO",
    "ODOOOOOODO", "POOODDOOOP", "PPOOOOOOPP", "PPPOOOOPPP", "MMMMMMMMMM", "MMMMMMMMMM"],
};
const BLOCK_ORDER = ["rainbow", "heart", "smiley", "rocket", "cat"];
const BLOCK_W = 10, BLOCK_H = 14;
const blockPlans = {};
/** every rotation of the seven four-square shapes, as [col,row] offsets from the piece's lowest-left square */
const TETRO_ORIENTS = (() => {
  const base = [[[0,0],[1,0],[2,0],[3,0]], [[0,0],[1,0],[0,1],[1,1]], [[0,0],[1,0],[2,0],[1,1]], [[0,0],[1,0],[1,1],[2,1]],
    [[1,0],[2,0],[0,1],[1,1]], [[0,0],[1,0],[2,0],[0,1]], [[0,0],[1,0],[2,0],[2,1]]];
  const out = [], seen = new Set();
  for (const shape of base) {
    let cells = shape;
    for (let k = 0; k < 4; k++) {
      cells = cells.map(([c, r]) => [r, -c]);
      const a = cells.slice().sort((p, q) => p[1] - q[1] || p[0] - q[0])[0];
      const norm = cells.map(([c, r]) => [c - a[0], r - a[1]]).sort((p, q) => p[1] - q[1] || p[0] - q[0]);
      const key = JSON.stringify(norm); if (!seen.has(key)) { seen.add(key); out.push(norm); }
    }
  }
  return out;
})();
/** plan a gap-free stack: fill the well bottom-up so every piece rests on what's below it (so it can drop straight in) */
function blockPlan(id) {
  if (blockPlans[id]) return blockPlans[id];
  const W = BLOCK_W, H = BLOCK_H;
  for (let attempt = 0; attempt < 60; attempt++) {
    const rnd = seeded(id.length * 977 + attempt * 31 + 7), owner = new Array(W * H).fill(-1), pieces = [];
    let nodes = 0;
    const solve = () => {
      if (++nodes > 40000) return false;
      const first = owner.indexOf(-1); if (first < 0) return true;
      const c0 = first % W, r0 = Math.floor(first / W);
      for (const o of shuffle(TETRO_ORIENTS.slice(), rnd)) {
        const cells = o.map(([dc, dr]) => [c0 + dc, r0 + dr]);
        if (cells.some(([c, r]) => c < 0 || c >= W || r >= H || owner[r * W + c] !== -1)) continue;
        // every square must sit on the floor, a placed block, or another square of this same piece
        const has = (c, r) => cells.some(q => q[0] === c && q[1] === r);
        if (cells.some(([c, r]) => r > 0 && owner[(r - 1) * W + c] === -1 && !has(c, r - 1))) continue;
        const idx = pieces.length; cells.forEach(([c, r]) => owner[r * W + c] = idx); pieces.push(cells);
        if (solve()) return true;
        pieces.pop(); cells.forEach(([c, r]) => owner[r * W + c] = -1);
      }
      return false;
    };
    if (solve()) {
      const pic = BLOCK_PICS[id], drift = seeded(id.length * 13 + 5);
      const list = pieces.map(cells => ({ cells, colors: cells.map(([c, r]) => BLOCK_COLORS[pic[H - 1 - r][c]] || "#888"),
        minR: Math.min(...cells.map(q => q[1])), dx: Math.round((drift() - 0.5) * 6) }));
      return (blockPlans[id] = { W, H, owner, pieces: list });
    }
  }
  return null;
}
function drawBlockCell(ctx, x, y, s, color) {
  ctx.fillStyle = color; ctx.fillRect(x, y, s, s);
  const b = Math.max(2, s * 0.14);
  ctx.fillStyle = "rgba(255,255,255,0.38)"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s - b, y + b); ctx.lineTo(x + b, y + b); ctx.lineTo(x + b, y + s - b); ctx.lineTo(x, y + s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x + s, y + s); ctx.lineTo(x, y + s); ctx.lineTo(x + b, y + s - b); ctx.lineTo(x + s - b, y + s - b); ctx.lineTo(x + s - b, y + b); ctx.closePath(); ctx.fill();
}
/** `e` seconds of `duration`; returns how many pieces have landed */
function drawBlockDrop(ctx, id, x, y, w, h, e, duration, t, live = true) {
  const plan = blockPlan(id); if (!plan) return 0;
  const { W, H, pieces } = plan, N = pieces.length, cr = Math.min(20, w * 0.08);
  const cell = Math.floor(Math.min((w - 16) / W, (h - 16) / H)), bw = cell * W, bh = cell * H;
  const ox = x + (w - bw) / 2, oy = y + (h - bh) / 2;
  fillRR(ctx, ox - 8, oy - 8 + 5, bw + 16, bh + 16, cr, P.border); fillRR(ctx, ox - 8, oy - 8, bw + 16, bh + 16, cr, "#0E171B");
  ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, bw, bh); ctx.clip();
  ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.lineWidth = 1;
  for (let c = 1; c < W; c++) { ctx.beginPath(); ctx.moveTo(ox + c * cell, oy); ctx.lineTo(ox + c * cell, oy + bh); ctx.stroke(); }
  for (let r = 1; r < H; r++) { ctx.beginPath(); ctx.moveTo(ox, oy + r * cell); ctx.lineTo(ox + bw, oy + r * cell); ctx.stroke(); }
  const finish = duration * 0.985, gap = finish / N, fall = Math.min(1.1, Math.max(0.45, gap * 1.3));
  const px = (c) => ox + c * cell, py = (r) => oy + (H - 1 - r) * cell;
  let landed = 0;
  const rowDone = new Array(H).fill(0);
  for (let i = 0; i < N; i++) {
    const pc = pieces[i], land = (i + 1) * gap, start = land - fall;
    if (e < start) break;
    let dRows = 0, dCols = 0;
    if (e < land) {          // still falling: drop a row at a time, sliding sideways into its column on the way
      const u = (e - start) / fall, startRows = H - pc.minR + 1;
      dRows = Math.ceil(startRows * (1 - u));
      dCols = Math.round(pc.dx * Math.max(0, 1 - u * 1.8));
      if (pc.cells.some(([c]) => c + dCols < 0 || c + dCols >= W)) dCols = 0;
    } else { landed++; pc.cells.forEach(([, r]) => rowDone[r] = Math.max(rowDone[r], land)); }
    pc.cells.forEach(([c, r], k) => drawBlockCell(ctx, px(c + dCols), py(r + dRows), cell, pc.colors[k]));
    // dark seams between different pieces, so you can see each block
    ctx.strokeStyle = "rgba(0,0,0,0.38)"; ctx.lineWidth = 1.6;
    pc.cells.forEach(([c, r]) => {
      const X = px(c + dCols), Y = py(r + dRows), same = (cc, rr) => pc.cells.some(q => q[0] === cc && q[1] === rr);
      ctx.beginPath();
      if (!same(c, r + 1)) { ctx.moveTo(X, Y); ctx.lineTo(X + cell, Y); }
      if (!same(c, r - 1)) { ctx.moveTo(X, Y + cell); ctx.lineTo(X + cell, Y + cell); }
      if (!same(c - 1, r)) { ctx.moveTo(X, Y); ctx.lineTo(X, Y + cell); }
      if (!same(c + 1, r)) { ctx.moveTo(X + cell, Y); ctx.lineTo(X + cell, Y + cell); }
      ctx.stroke();
    });
    const since = e - land;
    if (since >= 0 && since < 0.18) { ctx.globalAlpha = 0.6 * (1 - since / 0.18); pc.cells.forEach(([c, r]) => { ctx.fillStyle = "#fff"; ctx.fillRect(px(c), py(r), cell, cell); }); ctx.globalAlpha = 1; }
  }
  // a row glows for a moment when it's completely filled
  if (live) for (let r = 0; r < H; r++) {
    if (!rowDone[r]) continue;
    const full = plan.owner.slice(r * W, r * W + W).every(idx => idx < landed);
    if (!full) continue;
    const done = Math.max(...plan.owner.slice(r * W, r * W + W).map(idx => (idx + 1) * gap)), since = e - done;
    if (since >= 0 && since < 0.6) {
      const k = since / 0.6, sx = ox + bw * k;
      const g = ctx.createLinearGradient(sx - cell * 3, 0, sx + cell, 0);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.8, "rgba(255,255,255,0.65)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.fillRect(ox, py(r), bw, cell);
    }
  }
  ctx.restore();
  return landed;
}
function drawBlockTimer(ctx, w, h, sess, t) {
  const landed = drawBlockDrop(ctx, sess.pet, 0, 0, w, h - 6, sess.elapsed, sess.duration, t);
  if (landed > (sess.landed || 0)) { AudioEngine.playQuiet("clack", 0.1); buzz(6); }
  sess.landed = landed;
  return h - 6;
}

// ---- small pictures on the home screen theme tiles
/** big white question mark with a soft shadow, for mystery previews */
function drawMystery(ctx, w, h, y = 0.5, size = 0.5) {
  ctx.font = `900 ${h * size}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillText("?", w / 2, h * y + 3); ctx.fillStyle = "#fff"; ctx.fillText("?", w / 2, h * y);
}
function drawThemeIcon(ctx, w, h, theme, t) {
  if (theme.timer === "ring") { const s = Math.min(w / 1.05, h / 1.2); drawMascot(ctx, w / 2 - s / 2, h / 2 - s * 0.6, s, { costume: theme.costume }, t); return; }
  if (theme.timer === "plinko") {
    const S = Math.min(w, h), x = (w - S) / 2, y = (h - S) / 2, d = S / 6, rnd = seeded(11);
    ctx.save(); rrect(ctx, x, y, S, S, 14); ctx.fillStyle = P.card; ctx.fill(); ctx.clip();
    for (let yy = S - d / 2, row = 0; yy > -d / 2; yy -= d * 0.866, row++) {
      const n = row % 2 === 0 ? 6 : 7, x0 = row % 2 === 0 ? d / 2 : 0;
      for (let c = 0; c < n; c++) drawMarble(ctx, x + x0 + c * d, y + yy, d / 2, Math.floor(rnd() * 7));
    }
    ctx.restore(); rrect(ctx, x, y, S, S, 14); ctx.lineWidth = 3; ctx.strokeStyle = P.border; ctx.stroke(); drawMystery(ctx, w, h, 0.5, 0.6); return;
  }
  if (theme.timer === "blocks") {     // a few blocks at the bottom of the well + question mark (no spoilers)
    const id = variants.current(theme), plan = blockPlan(id);
    if (plan) { const keep = plan.pieces.slice(0, 7); const save = plan.pieces; plan.pieces = keep;
      drawBlockDrop(ctx, id, 2, 0, w - 4, h - 4, 1e6, 1, t, false); plan.pieces = save; }
    drawMystery(ctx, w, h, 0.4, 0.55); return;
  }
  if (theme.timer === "tube") { drawMarbleTube(ctx, variants.current(theme), 2, 0, w - 4, h - 6, 0, 60, t); drawMystery(ctx, w, h, 0.5, 0.55); return; }
  if (theme.timer === "bricks") { drawBrickBuild(ctx, variants.current(theme), 2, 0, w - 4, h - 6, 0, t, false); drawMystery(ctx, w, h, 0.44, 0.55); return; }
  if (theme.timer === "rocket") { drawCockpit(ctx, w, h, 0.4, t, { mini: true }); return; }
  if (theme.timer === "coloring") {
    let pw = w, ph = pw * 0.75; if (ph > h) { ph = h; pw = ph / 0.75; }
    // blank page with a crayon: the dinosaur stays a surprise
    const x = (w - pw) / 2, y = (h - ph) / 2 - 2, cr = Math.min(22, pw * 0.1);
    fillRR(ctx, x, y + 5, pw, ph - 4, cr, P.border); fillRR(ctx, x, y, pw, ph - 4, cr, PAPER);
    ctx.font = `900 ${ph * 0.55}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = P.green; ctx.fillText("?", w / 2 - pw * 0.08, y + (ph - 4) * 0.52);
    drawCrayon(ctx, x + pw * 0.72, y + ph * 0.62, P.orange, shade(P.orange), t);
    return;
  }
  if (theme.timer === "sandJar") {
    const pet = variants.current(theme), a = JARS[pet].aspect;
    let jw = w * 0.96, jh = jw / a; if (jh > h * 0.92) { jh = h * 0.92; jw = jh * a; }
    if (theme.mystery) {
      // just a heap of rainbow sand and a question mark: no hint of the animal's shape
      const bx = w / 2, by = h * 0.86, bw = w * 0.42;
      for (let k = 3; k >= 0; k--) {
        const top = by - (k + 1) * h * 0.06;
        ctx.beginPath(); ctx.moveTo(bx - bw, by); ctx.quadraticCurveTo(bx - bw * 0.5, top - h * 0.02, bx, top - h * 0.05);
        ctx.quadraticCurveTo(bx + bw * 0.5, top - h * 0.02, bx + bw, by); ctx.closePath(); ctx.fillStyle = RAINBOW[k]; ctx.fill();
      }
      drawMystery(ctx, w, h, 0.36, 0.52);
    } else drawSandJar(ctx, pet, { x: (w - jw) / 2, y: (h - jh) / 2, w: jw, h: jh }, 0.5, t, {});
    return;
  }
  // tiles: 5x5, all still face down, so the pet stays a secret
  const S = Math.min(w, h), x = (w - S) / 2, y = (h - S) / 2, tl = S / 5;
  ctx.save(); rrect(ctx, x, y, S, S, 14); ctx.clip(); ctx.fillStyle = P.card; ctx.fillRect(x, y, S, S);
  for (let i = 0; i < 25; i++) drawTileCover(ctx, theme, i, x + (i % 5 + 0.5) * tl, y + (Math.floor(i / 5) + 0.5) * tl, tl - 2.5, 1, 0, tl * 0.55, tl * 0.2, 2);
  ctx.restore(); rrect(ctx, x, y, S, S, 14); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.stroke();
}

// ============================================================ background + confetti
function drawBackground(ctx, w, h, theme, t, speed = 1) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, theme.bg[0]); g.addColorStop(1, theme.bg[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const span = h + 120;
  for (let i = 0; i < 18; i++) {
    const a = hash(i * 12.99 + 1), b = hash(i * 78.23 + 2), c = hash(i * 37.71 + 3), d = hash(i * 93.98 + 4), e = hash(i * 51.12 + 5);
    const y = h + 60 - ((t * (14 + a * 30) * speed + b * 5000) % span), x = c * w + Math.sin(t * (0.4 + d * 0.6) + a * 10) * 18;
    const s = 10 + e * 26, col = theme.shapes[i % theme.shapes.length];
    ctx.globalAlpha = 0.12 + 0.22 * d;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.35 * (a - 0.5));
    if (i % 3 === 0) circ(ctx, 0, 0, s / 2, col);
    else if (i % 3 === 1) sparkle(ctx, 0, 0, s * 1.4, col);
    else fillRR(ctx, -s / 2, -s / 2, s, s, s * 0.25, col);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
const particles = [];
function burst(x, y, colors, big = true, firework = false) {
  const n = big ? 160 : 40;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (big ? 260 : 120) + Math.random() * (big ? 420 : 200);
    particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (big ? 120 : 60), rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12,
      shape: i % 3, color: colors[i % colors.length], life: big ? 3.5 + Math.random() : 1.4 + Math.random() * 0.6, age: 0,
      size: (big ? 9 : 7) * (0.7 + Math.random() * 0.6), g: firework ? 160 : 420 });
  }
}
function drawParticles(ctx, dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.age += dt; if (p.age > p.life) { particles.splice(i, 1); continue; }
    p.vy += p.g * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    ctx.globalAlpha = Math.min(1, (p.life - p.age) * 1.5);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.shape === 0) fillRR(ctx, -p.size, -p.size / 2.5, p.size * 2, p.size / 1.25, 2, p.color);
    else if (p.shape === 1) circ(ctx, 0, 0, p.size * 0.7, p.color);
    else sparkle(ctx, 0, 0, p.size * 2, p.color);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/** flat gift box centered at the origin; `lid` 0...1 pops the lid off */
function drawGift(ctx, g, color, lip, lid) {
  fillRR(ctx, -g * 0.39, -g * 0.065, g * 0.78, g * 0.55, 14, lip);
  fillRR(ctx, -g * 0.39, -g * 0.06, g * 0.78, g * 0.5, 14, color);
  ctx.fillStyle = P.yellow; ctx.fillRect(-g * 0.07, -g * 0.065, g * 0.14, g * 0.55);
  ctx.save(); ctx.translate(lid * g * 0.4, -g * 0.12 - lid * g * 0.8); ctx.rotate(rad(lid * 35)); ctx.globalAlpha = 1 - lid;
  fillRR(ctx, -g * 0.45, -g * 0.1 + 5, g * 0.9, g * 0.2, 12, lip);
  fillRR(ctx, -g * 0.45, -g * 0.1, g * 0.9, g * 0.2, 12, color);
  ctx.fillStyle = P.yellow; ctx.fillRect(-g * 0.07, -g * 0.1, g * 0.14, g * 0.2);
  ell(ctx, -g * 0.13, -g * 0.15, g * 0.13, g * 0.085, P.yellow, rad(-30));
  ell(ctx, g * 0.13, -g * 0.15, g * 0.13, g * 0.085, P.yellow, rad(30));
  circ(ctx, 0, -g * 0.11, g * 0.06, P.yellowLip);
  ctx.restore(); ctx.globalAlpha = 1;
}

// ---- prize wheel
const WHEEL_SEGMENTS = ["sticker", "sticker", "sticker", "grand", "sticker", "sticker", "sticker", "sticker"];
const WHEEL_COLORS = [P.red, P.blue, P.yellow, "#FFD54A", P.green, P.purple, P.orange, P.pink];
const SEG = Math.PI * 2 / WHEEL_SEGMENTS.length;
/** which segment is under the pointer (the pointer is at the top) */
function wheelIndex(rot) { const a = ((-rot) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2); return Math.floor(a / SEG) % WHEEL_SEGMENTS.length; }
function drawPrizeWheel(ctx, w, h, f, th, t) {
  const W = f.wheel, drop = Math.min((t - f.wheelT) / 0.5, 1), ease = 1 - Math.pow(1 - drop, 3);
  const R = Math.min(w * 0.43, h * 0.42, 170), cx = w / 2, cy = h * 0.47 + (1 - ease) * -h * 0.7;
  W.geo = { cx, cy, R };
  const spinning = W.spinT != null && !W.done, won = W.done;
  // stand
  ctx.beginPath(); ctx.moveTo(cx - R * 0.5, cy + R * 1.28); ctx.lineTo(cx - R * 0.14, cy); ctx.lineTo(cx + R * 0.14, cy); ctx.lineTo(cx + R * 0.5, cy + R * 1.28); ctx.closePath(); ctx.fillStyle = "#2C4F73"; ctx.fill();
  fillRR(ctx, cx - R * 0.62, cy + R * 1.2, R * 1.24, R * 0.14, R * 0.07, "#1B3550");
  // outer rim with light bulbs
  circ(ctx, cx, cy + 6, R * 1.13, th.lip); circ(ctx, cx, cy, R * 1.13, th.primary);
  circ(ctx, cx, cy, R * 1.0, "#20303A");
  const bulbs = 20;
  for (let i = 0; i < bulbs; i++) {
    const a = i / bulbs * Math.PI * 2 - Math.PI / 2;
    const on = won ? Math.floor(t * 8) % 2 === 0 : spinning ? (Math.floor(t * 16) + i) % 4 === 0 : (Math.floor(t * 2.5) + i) % 2 === 0;
    const bx = cx + Math.cos(a) * R * 1.065, by = cy + Math.sin(a) * R * 1.065;
    if (on) { ctx.globalAlpha = 0.35; circ(ctx, bx, by, R * 0.07, "#FFF7C2"); ctx.globalAlpha = 1; }
    circ(ctx, bx, by, R * 0.04, on ? "#FFFBE0" : "#B38A1D");
  }
  // the spinning disc
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(W.rot - Math.PI / 2);
  const n = WHEEL_SEGMENTS.length, hit = wheelIndex(W.rot);
  for (let i = 0; i < n; i++) {
    const kind = f.segments[i].kind, a0 = i * SEG, a1 = a0 + SEG;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R * 0.96, a0, a1); ctx.closePath();
    ctx.fillStyle = WHEEL_COLORS[i]; ctx.fill();
    if (kind === "grand") {   // shimmering gold stripes
      ctx.save(); ctx.clip(); ctx.globalAlpha = 0.35; ctx.fillStyle = "#fff";
      for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(0, 0, R * (0.3 + k * 0.2 + ((t * 0.25) % 0.2)), a0, a1); ctx.arc(0, 0, R * (0.24 + k * 0.2 + ((t * 0.25) % 0.2)), a1, a0, true); ctx.closePath(); ctx.fill(); }
      ctx.restore(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R * 0.96, a0, a1); ctx.closePath();
    }
    if (won && i === hit && Math.floor(t * 6) % 2 === 0) { ctx.globalAlpha = 0.35; ctx.fillStyle = "#fff"; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.lineWidth = 3; ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.stroke();
    // icon + label, reading outward from the hub
    ctx.save(); ctx.rotate(a0 + SEG / 2);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `${R * 0.2}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    const seg = f.segments[i];
    ctx.save(); ctx.translate(R * 0.7, 0); ctx.rotate(Math.PI / 2);
    // a picture of the real 3D trophy; the emoji stands in until it's ready (or if there's no 3D)
    const pic = seg.sticker && TrophyThumbs.icons[seg.sticker.id];
    if (pic) { const z = R * 0.57; ctx.drawImage(pic, -z / 2, -z / 2, z, z); }
    else { ctx.fillStyle = "#fff"; ctx.fillText(seg.icon, 0, 0); }      // solid color: Safari can paint emoji with a leftover gradient
    ctx.restore();
    ctx.font = `900 ${R * 0.065}px Nunito, ui-rounded, system-ui, sans-serif`; ctx.fillStyle = kind === "grand" ? "#5A3D00" : "rgba(255,255,255,0.95)";
    ctx.save(); ctx.translate(R * 0.37, 0); ctx.rotate(Math.PI / 2); ctx.fillText(kind === "grand" ? "GRAND" : kind === "show" ? "SHOW" : "TROPHY", 0, 0); ctx.restore();
    ctx.restore();
  }
  for (let i = 0; i < n; i++) { const a = i * SEG; circ(ctx, Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9, R * 0.03, "#fff"); }   // pegs
  ctx.restore();
  // hub
  circ(ctx, cx, cy + 3, R * 0.17, th.lip); circ(ctx, cx, cy, R * 0.17, "#fff"); sparkle(ctx, cx, cy, R * 0.22, P.yellow, t * 40);
  // pointer at the top: it flicks as each peg goes by
  const frac = (((-W.rot) % SEG) + SEG) % SEG / SEG, flick = spinning ? Math.max(0, 1 - frac * 5) * -28 * (W.dir || 1) : 0;
  ctx.save(); ctx.translate(cx, cy - R * 1.1); ctx.rotate(rad(flick));
  ctx.beginPath(); ctx.moveTo(-R * 0.1, -R * 0.08); ctx.lineTo(R * 0.1, -R * 0.08); ctx.lineTo(0, R * 0.2); ctx.closePath(); ctx.fillStyle = P.redLip; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-R * 0.08, -R * 0.1); ctx.lineTo(R * 0.08, -R * 0.1); ctx.lineTo(0, R * 0.16); ctx.closePath(); ctx.fillStyle = P.red; ctx.fill();
  circ(ctx, 0, -R * 0.07, R * 0.045, "#fff");
  ctx.restore();
  // hint: a hand that swipes across the wheel until it has been spun
  if (W.spinT == null && !W.dragging) {
    const u = (t * 0.7) % 1, k = Math.min(u / 0.6, 1), e2 = 1 - Math.pow(1 - k, 2);
    const hx = cx - R * 0.55 + e2 * R * 1.1, hy = cy - R * 0.55 + Math.sin(e2 * Math.PI) * -R * 0.08;
    ctx.globalAlpha = u < 0.6 ? 0.9 : Math.max(0, 0.9 - (u - 0.6) * 4);
    ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath(); ctx.moveTo(cx - R * 0.55, cy - R * 0.55); ctx.lineTo(hx, hy); ctx.stroke(); ctx.lineCap = "butt";
    ctx.font = `${R * 0.3}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("👆", hx + R * 0.05, hy + R * 0.14);
    ctx.globalAlpha = 1;
  }
}

// ---- 3D prize shows (three.js)
const SHOWS = [
  { id: "rocket", title: "Rocket launch!", icon: "🚀" }, { id: "disco", title: "Disco party!", icon: "🪩" },
  { id: "fireworks", title: "Fireworks show!", icon: "🎆" }, { id: "robot", title: "Robot dance!", icon: "🕺" },
];
const Show3D = {
  renderer: null, scene: null, camera: null, update: null, t0: 0,
  available() { return typeof THREE !== "undefined"; },
  start(kind, canvas, t) {
    this.stop();
    canvas = freshCanvas(canvas);
    const T = THREE;
    try { this.renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch (e) { this.renderer = null; return false; }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(50, 1, 0.1, 100); this.camera.position.set(0, 0, 9);
    this.scene.add(new T.AmbientLight(0xffffff, 0.75));
    const sun = new T.DirectionalLight(0xffffff, 0.8); sun.position.set(3, 5, 6); this.scene.add(sun);
    this.t0 = t; this.update = SHOW_BUILDERS[kind](T, this.scene, this.camera);
    return true;
  },
  render(t) {
    if (!this.renderer) return;
    const c = this.renderer.domElement, w = c.clientWidth, h = c.clientHeight;
    if (w && h) { this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
    this.update(t - this.t0);
    this.renderer.render(this.scene, this.camera);
  },
  stop() {
    if (!this.renderer) return;
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); });
    this.renderer.dispose(); try { this.renderer.forceContextLoss(); } catch (e) {} this.renderer = null; this.scene = null; this.update = null;
  },
};
const SHOW_BUILDERS = {
  // a rocket rumbles on the pad, then blasts off with smoke and stars
  rocket(T, scene, camera) {
    const mat = c => new T.MeshLambertMaterial({ color: c });
    const rocket = new T.Group();
    const body = new T.Mesh(new T.CylinderGeometry(0.6, 0.6, 2.2, 28), mat(0xffffff)); rocket.add(body);
    const nose = new T.Mesh(new T.ConeGeometry(0.6, 1.1, 28), mat(0xff5050)); nose.position.y = 1.65; rocket.add(nose);
    const band = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.3, 28), mat(0xff5050)); band.position.y = -0.7; rocket.add(band);
    const win = new T.Mesh(new T.SphereGeometry(0.28, 20, 16), mat(0x1fb2f5)); win.position.set(0, 0.45, 0.5); rocket.add(win);
    for (let i = 0; i < 3; i++) { const fin = new T.Mesh(new T.BoxGeometry(0.12, 0.9, 0.7), mat(0xd63636)); const a = i / 3 * Math.PI * 2; fin.position.set(Math.sin(a) * 0.75, -0.9, Math.cos(a) * 0.75); fin.rotation.y = a; rocket.add(fin); }
    const flame = new T.Mesh(new T.ConeGeometry(0.42, 1.6, 20), new T.MeshBasicMaterial({ color: 0xff9a0a })); flame.rotation.x = Math.PI; flame.position.y = -1.9; rocket.add(flame);
    const flame2 = new T.Mesh(new T.ConeGeometry(0.22, 1.0, 20), new T.MeshBasicMaterial({ color: 0xffcb05 })); flame2.rotation.x = Math.PI; flame2.position.y = -1.6; rocket.add(flame2);
    scene.add(rocket);
    const pad = new T.Mesh(new T.CylinderGeometry(1.6, 1.9, 0.3, 28), mat(0x37464f)); pad.position.y = -3.6; scene.add(pad);
    const puffs = []; for (let i = 0; i < 26; i++) { const m = new T.Mesh(new T.SphereGeometry(0.4, 12, 10), new T.MeshLambertMaterial({ color: 0xffffff, transparent: true })); scene.add(m); puffs.push(m); }
    const sg = new T.BufferGeometry(), sp = []; for (let i = 0; i < 160; i++) sp.push((hash(i) - 0.5) * 16, (hash(i * 3.3) - 0.5) * 30, -4 - hash(i * 7.1) * 6);
    sg.setAttribute("position", new T.Float32BufferAttribute(sp, 3)); const stars = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 0.09 })); scene.add(stars);
    return tt => {
      const u = tt % 7.5, lift = Math.max(0, u - 1.8), y = -2.3 + lift * lift * 0.5;
      rocket.position.set(u < 1.8 ? Math.sin(u * 60) * 0.05 : 0, y, 0); rocket.rotation.y = tt * 1.5; rocket.rotation.z = Math.sin(tt * 2) * 0.04;
      const f = u < 0.6 ? 0.01 : 0.8 + Math.sin(tt * 40) * 0.2; flame.scale.set(f, f * (lift > 0 ? 1.4 : 0.6), f); flame2.scale.copy(flame.scale);
      puffs.forEach((m, i) => { const a = (u * 1.2 + i * 0.13) % 1.6, ang = i * 2.4, r = a * (1.6 + (i % 4) * 0.5);
        m.visible = u > 0.5; m.position.set(Math.cos(ang) * r, -3.3 + a * 0.5, Math.sin(ang) * r * 0.5); m.scale.setScalar(0.4 + a * 1.1); m.material.opacity = Math.max(0, 0.85 - a * 0.6); });
      stars.position.y = -lift * lift * 0.9; camera.position.y = Math.min(Math.max(y * 0.3, -0.6), 2.5); camera.lookAt(0, Math.min(Math.max(y * 0.6, -1.2), 3.5), 0);
    };
  },
  // a mirror ball spins under colored lights while shapes dance in a ring
  disco(T, scene, camera) {
    const ball = new T.Mesh(new T.IcosahedronGeometry(1.25, 1), new T.MeshPhongMaterial({ color: 0xe6eef5, flatShading: true, shininess: 120, specular: 0xffffff }));
    ball.position.y = 1.3; scene.add(ball);
    scene.children.forEach(l => { if (l.isAmbientLight) l.intensity = 0.3; if (l.isDirectionalLight) l.intensity = 0.25; });   // dim the room so the colored lights show
    const rope = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 4, 6), new T.MeshBasicMaterial({ color: 0xb9c7d1 })); rope.position.y = 4.5; scene.add(rope);
    const lights = [0xff5050, 0x1fb2f5, 0xffcb05, 0xb876ff].map(c => { const l = new T.PointLight(c, 1.6, 14); scene.add(l); return l; });
    const cols = [0xff5050, 0xffcb05, 0x5bcb0c, 0x1fb2f5, 0xb876ff, 0xff8ad2, 0xff9a0a, 0x2ec4b6];
    const dancers = cols.map((c, i) => { const g = i % 2 ? new T.BoxGeometry(0.7, 0.7, 0.7) : new T.SphereGeometry(0.42, 18, 14); const m = new T.Mesh(g, new T.MeshLambertMaterial({ color: c })); scene.add(m); return m; });
    const floor = new T.Mesh(new T.CircleGeometry(4.2, 40), new T.MeshLambertMaterial({ color: 0x2a1e4a })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.6; scene.add(floor);
    camera.position.set(0, 1.2, 9.5); camera.lookAt(0, 0, 0);
    return tt => {
      ball.rotation.y = tt * 1.4; ball.position.y = 1.3 + Math.sin(tt * 2) * 0.12;
      lights.forEach((l, i) => { const a = tt * (1.2 + i * 0.3) + i * 1.6; l.position.set(Math.cos(a) * 4, 2 + Math.sin(a * 1.3) * 1.5, Math.sin(a) * 4 + 2); });
      dancers.forEach((m, i) => { const a = i / dancers.length * Math.PI * 2 + tt * 0.6, hop = Math.abs(Math.sin(tt * 5 + i * 0.8));
        m.position.set(Math.cos(a) * 3, -2.1 + hop * 1.3, Math.sin(a) * 2); m.rotation.set(tt * 2 + i, tt * 3, 0); m.scale.set(1 + (1 - hop) * 0.25, 1 - (1 - hop) * 0.25, 1 + (1 - hop) * 0.25); });
    };
  },
  // colorful bursts, one after another
  fireworks(T, scene, camera) {
    const cols = [0xff5050, 0xffcb05, 0x5bcb0c, 0x1fb2f5, 0xb876ff, 0xff8ad2, 0xffffff, 0xff9a0a], N = 140, bursts = [];
    for (let b = 0; b < 8; b++) {
      const dirs = []; for (let i = 0; i < N; i++) { const th = Math.acos(2 * hash(b * 100 + i) - 1), ph = hash(b * 57 + i * 3.1) * Math.PI * 2, sp = 2.2 + hash(i * 9.7 + b) * 1.6; dirs.push(Math.sin(th) * Math.cos(ph) * sp, Math.cos(th) * sp, Math.sin(th) * Math.sin(ph) * sp); }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(new Float32Array(N * 3), 3));
      const pts = new T.Points(g, new T.PointsMaterial({ color: cols[b], size: 0.26, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
      scene.add(pts); bursts.push({ pts, dirs, at: b * 0.75, ox: (hash(b * 4.4) - 0.5) * 7, oy: 0.5 + hash(b * 8.8) * 3.2 });
    }
    return tt => {
      const u = tt % 6.8;
      for (const B of bursts) {
        const age = u - B.at, pos = B.pts.geometry.attributes.position;
        B.pts.visible = age > 0 && age < 2.2; if (!B.pts.visible) continue;
        const k = 1 - Math.exp(-age * 2.2);
        for (let i = 0; i < N; i++) pos.setXYZ(i, B.ox + B.dirs[i * 3] * k, B.oy + B.dirs[i * 3 + 1] * k - age * age * 0.5, B.dirs[i * 3 + 2] * k);
        pos.needsUpdate = true; B.pts.material.opacity = Math.max(0, 1 - age / 2.2); B.pts.material.size = 0.3 - age * 0.06;
      }
    };
  },
  // a boxy robot busts some moves
  robot(T, scene, camera) {
    const mat = c => new T.MeshLambertMaterial({ color: c }), box = (w, h, d, c) => new T.Mesh(new T.BoxGeometry(w, h, d), mat(c));
    const bot = new T.Group(); scene.add(bot);
    const body = box(1.6, 1.7, 1, 0x2ec4b6); bot.add(body);
    const panel = box(0.9, 0.6, 0.1, 0xffcb05); panel.position.set(0, 0.1, 0.52); bot.add(panel);
    const head = new T.Group(); head.position.y = 1.55; bot.add(head);
    head.add(box(1.3, 1, 1, 0xb9c7d1));
    for (const x of [-0.3, 0.3]) { const e = new T.Mesh(new T.SphereGeometry(0.17, 14, 12), new T.MeshBasicMaterial({ color: 0x1fb2f5 })); e.position.set(x, 0.1, 0.5); head.add(e); }
    const mouth = box(0.6, 0.1, 0.05, 0xff5050); mouth.position.set(0, -0.25, 0.52); head.add(mouth);
    const ant = box(0.08, 0.5, 0.08, 0x37464f); ant.position.y = 0.75; head.add(ant);
    const bulb = new T.Mesh(new T.SphereGeometry(0.14, 12, 10), new T.MeshBasicMaterial({ color: 0xff5050 })); bulb.position.y = 1.05; head.add(bulb);
    const arms = [-1, 1].map(sx => { const g = new T.Group(); g.position.set(sx * 1.0, 0.6, 0); const a = box(0.35, 1.3, 0.35, 0xffcb05); a.position.y = -0.55; g.add(a); const hand = new T.Mesh(new T.SphereGeometry(0.25, 12, 10), mat(0xff9a0a)); hand.position.y = -1.25; g.add(hand); bot.add(g); return g; });
    const legs = [-1, 1].map(sx => { const g = new T.Group(); g.position.set(sx * 0.45, -0.85, 0); const l = box(0.45, 1.1, 0.5, 0x219e92); l.position.y = -0.55; g.add(l); const foot = box(0.6, 0.25, 0.8, 0x37464f); foot.position.set(0, -1.2, 0.12); g.add(foot); bot.add(g); return g; });
    const floor = new T.Mesh(new T.CircleGeometry(3.4, 40), mat(0x1d4350)); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.4; scene.add(floor);
    const spot = [0xff8ad2, 0xffcb05].map((c, i) => { const l = new T.PointLight(c, 1.2, 12); scene.add(l); return l; });
    camera.position.set(0, 0.6, 8.5); camera.lookAt(0, 0, 0);
    return tt => {
      const beat = tt * 6, u = tt % 6;
      bot.position.y = Math.abs(Math.sin(beat)) * 0.35; bot.rotation.y = u > 4.2 && u < 5.4 ? (u - 4.2) / 1.2 * Math.PI * 2 : Math.sin(tt * 1.5) * 0.5;
      head.rotation.z = Math.sin(beat) * 0.18; head.rotation.y = Math.sin(tt * 3) * 0.3; bulb.scale.setScalar(0.8 + Math.abs(Math.sin(tt * 8)) * 0.6);
      arms[0].rotation.z = -1.9 + Math.sin(beat) * 0.9; arms[1].rotation.z = 1.9 + Math.sin(beat + Math.PI) * 0.9; arms[0].rotation.x = arms[1].rotation.x = Math.sin(beat * 0.5) * 0.4;
      legs[0].rotation.x = Math.sin(beat) * 0.35; legs[1].rotation.x = -Math.sin(beat) * 0.35;
      spot.forEach((l, i) => { const a = tt * 2 + i * Math.PI; l.position.set(Math.cos(a) * 4, 3, Math.sin(a) * 3 + 3); });
    };
  },
};

// ---- 3D trophies (three.js): silver, gold, glass and holographic
const Trophy3D = {
  available() { return typeof THREE !== "undefined"; },
  /** a soft studio for the metal to reflect: bright sky, dark floor, a few colored light panels */
  makeEnv(renderer) {
    const T = THREE, env = new T.Scene();
    // sky dome colored per vertex: warm white on top, soft blue at the horizon, dark below
    const skyGeo = new T.SphereGeometry(20, 48, 24), cols = [], pos = skyGeo.attributes.position;
    const top = new T.Color(0xfffaf0), mid = new T.Color(0xb9b2aa), low = new T.Color(0x1a1714), c = new T.Color();
    for (let i = 0; i < pos.count; i++) { const h = pos.getY(i) / 20; if (h > 0) c.copy(mid).lerp(top, Math.pow(h, 0.6)); else c.copy(mid).lerp(low, Math.pow(-h, 0.5)); cols.push(c.r, c.g, c.b); }
    skyGeo.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
    const sky = new T.Mesh(skyGeo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide }));
    env.add(sky);
    const panel = (w, h, color, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color, side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    panel(12, 4, 0xffffff, 0, 9, 8); panel(5, 9, 0xffffff, -11, 2, 4); panel(5, 8, 0xfff0d0, 11, 3, -2); panel(6, 3, 0xffffff, 0, -6, 10);
    panel(3, 5, 0xff8ad2, 8, -1, 9); panel(3, 5, 0x6fe3ff, -8, -1, -9); panel(8, 2, 0xffffff, 0, 3, -13);
    const pm = new T.PMREMGenerator(renderer), tex = pm.fromScene(env, 0.02).texture;
    pm.dispose(); env.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    return tex;
  },
  holoMaterial() {
    const T = THREE;
    return new T.ShaderMaterial({
      uniforms: { time: { value: 0 }, tint: { value: new T.Color(1, 1, 1) } }, transparent: true,
      vertexShader: "varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz;" +
        " vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }",
      fragmentShader: "uniform float time; uniform vec3 tint; varying vec3 vN; varying vec3 vV; varying vec3 vW;" +
        " vec3 hsv(float h,float s,float v){ vec3 k = clamp(abs(mod(h*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0); return v*mix(vec3(1.0),k,s); }" +
        " void main(){ float f = 1.0 - max(dot(vN, vV), 0.0); float h = fract(dot(vN, vec3(0.6,0.9,0.3)) * 0.8 + f * 1.4 + vW.y * 0.35 + time * 0.15);" +
        " vec3 c = mix(hsv(h, 0.55, 1.0), tint, 0.4) + pow(f, 3.0) * 0.6; gl_FragColor = linearToOutputTexel(vec4(c, 0.92)); }" });
  },
  emojiTexture(sticker) {
    const T = THREE, c = document.createElement("canvas"); c.width = c.height = 256;
    const x = c.getContext("2d"), R = RARITY[sticker.rarity];
    const g = x.createRadialGradient(110, 100, 10, 128, 128, 130); g.addColorStop(0, "#ffffff"); g.addColorStop(0.35, R.color); g.addColorStop(1, R.lip);
    x.fillStyle = g; x.beginPath(); x.arc(128, 128, 128, 0, Math.PI * 2); x.fill();
    x.font = '150px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(sticker.emoji, 128, 140);
    const tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; return tex;
  },
  nameTexture(sticker) {
    const T = THREE, c = document.createElement("canvas"); c.width = 512; c.height = 128;
    const x = c.getContext("2d");
    // brushed gold plate with a darker beveled edge
    const g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#FFF1B8"); g.addColorStop(0.35, "#FFD34D"); g.addColorStop(0.7, "#F2B01E"); g.addColorStop(1, "#C98A0C");
    x.fillStyle = "#A8700A"; x.fillRect(0, 0, 512, 128);
    x.fillStyle = g; x.fillRect(8, 8, 496, 112);
    x.globalAlpha = 0.18; x.fillStyle = "#fff"; for (let i = 0; i < 40; i++) x.fillRect(8, 12 + i * 2.7, 496, 1); x.globalAlpha = 1;
    x.fillStyle = "#3A2604"; x.font = "900 64px Nunito, ui-rounded, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    let size = 64; while (x.measureText(sticker.name).width > 470 && size > 30) { size -= 4; x.font = `900 ${size}px Nunito, ui-rounded, system-ui, sans-serif`; }
    x.fillStyle = "rgba(255,248,214,0.85)"; x.fillText(sticker.name, 256, 70);   // light edge under the letters: looks engraved
    x.fillStyle = "#3A2604"; x.fillText(sticker.name, 256, 67);
    const tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; return tex;
  },
  /** builds a 3D emoji figure on its own display stand; returns { group, update(t) } */
  build(sticker) {
    const T = THREE, finish = sticker.finish || "candy", shape = sticker.shape || "star", PI = Math.PI;
    const lin = c => new T.Color(c).convertSRGBToLinear();
    const holo = this.holoMaterial(), cache = {};
    const phys = (o) => new T.MeshPhysicalMaterial(Object.assign({ clearcoat: 1, clearcoatRoughness: 0.08 }, o));
    const metalMat = (c, rough) => phys({ color: lin(c), metalness: 1, roughness: rough, envMapIntensity: 1.5, clearcoat: 0 });
    const gold = metalMat(0xffc23a, 0.14), silver = metalMat(0xe4ebf2, 0.08), rose = metalMat(0xf29a84, 0.14);
    const onyx = phys({ color: 0x15171d, metalness: 0.2, roughness: 0.12 }), pearl = phys({ color: 0xfbfbff, roughness: 0.25 });
    const glass = phys({ color: 0xcfefff, metalness: 0.1, roughness: 0.02, transparent: true, opacity: 0.4, clearcoatRoughness: 0, envMapIntensity: 2.5, depthWrite: false });
    const metal = { gold, silver, rose }[finish] || null, trim = finish === "gold" || finish === "rose" ? silver : gold;
    const candy = (color, o) => phys(Object.assign({ color: lin(color), roughness: 0.38, envMapIntensity: 0.7, transparent: color === 0x6fd3ff, opacity: color === 0x6fd3ff ? 0.85 : 1 }, o));
    /** material for a part: "main" body, "accent" colored detail, "paint" a detail that keeps its color on every finish,
     *  "dark" eyes/mouths, "light" whites, "glow" lights, "flame" see-through fire */
    const M = (role, color) => {
      const key = role + color; if (cache[key]) return cache[key];
      let m;
      if (role === "dark") m = onyx;
      else if (role === "light") m = pearl;
      else if (role === "glow") m = new T.MeshBasicMaterial({ color: lin(color) });
      else if (role === "flame") m = new T.MeshBasicMaterial({ color: lin(color), transparent: true, opacity: 0.8, depthWrite: false });
      else if (role === "paint") m = candy(color);
      else if (finish === "holo") m = role === "main" ? holo : candy(color, { roughness: 0.2 });
      else if (finish === "crystal") m = role === "main" ? phys({ color: lin(color === 0xf5f5ff || color === 0xeef6ff ? 0x8fdcff : color), roughness: 0.05, transparent: true, opacity: 0.72,
        clearcoatRoughness: 0, envMapIntensity: 0.9, depthWrite: false }) : silver;
      else if (metal) m = role === "main" ? metal : trim;
      else if (finish === "neon") m = candy(color, { emissive: lin(color), emissiveIntensity: 0.6, roughness: 0.3, envMapIntensity: 0.4 });
      else if (finish === "glitter") m = candy(color, { roughness: 0.35, envMapIntensity: 0.8 });
      // emoji colors are written as normal (sRGB) colors: convert them so they stay bold after tone mapping
      else m = candy(color);
      return (cache[key] = m);
    };
    // the holographic legendaries are tinted by their own color so no two look alike
    const tints = { cat: 0xffc83d, sun: 0xffb020, rocket: 0xff5a5a, crown: 0xffd23d, trex: 0x5bcb3c, rainbow: 0xff8ad8, robot: 0x4fe3ff, gem: 0x6fd3ff };
    holo.uniforms.tint.value = lin(tints[shape] || 0xffffff);
    const g = new T.Group(), fig = new T.Group(); g.add(fig);
    const add = (geo, mat, x = 0, y = 0, z = 0, parent = fig) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
    const sub = (x = 0, y = 0, z = 0, parent = fig) => { const s2 = new T.Group(); s2.position.set(x, y, z); parent.add(s2); return s2; };
    const sph = (r, sx = 1, sy = 1, sz = 1) => { const geo = new T.SphereGeometry(r, 40, 28); geo.scale(sx, sy, sz); return geo; };
    const cyl = (rt, rb, h, seg = 32) => new T.CylinderGeometry(rt, rb, h, seg);
    const disc = (r, h, seg = 48) => new T.CylinderGeometry(r, r, h, seg).rotateX(PI / 2);   // faces the front
    const tube = (pts, r, seg = 64) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), seg, r, 12, false);
    const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), seg);
    const faceted = geo => { const n = geo.toNonIndexed(); n.computeVertexNormals(); return n; };
    const heartShape = () => { const h = new T.Shape(); h.moveTo(0, -0.9); h.bezierCurveTo(-0.2, -0.7, -1.1, -0.2, -1.0, 0.35); h.bezierCurveTo(-0.95, 0.85, -0.3, 1.0, 0, 0.55); h.bezierCurveTo(0.3, 1.0, 0.95, 0.85, 1.0, 0.35); h.bezierCurveTo(1.1, -0.2, 0.2, -0.7, 0, -0.9); return h; };
    const extrude = (shp, depth, bevel) => { const geo = new T.ExtrudeGeometry(shp, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 6, curveSegments: 32 }); geo.center(); return geo; };
    const rr = (w, h, r) => { const s2 = new T.Shape(); s2.moveTo(-w / 2 + r, -h / 2); s2.lineTo(w / 2 - r, -h / 2); s2.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s2.lineTo(w / 2, h / 2 - r);
      s2.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s2.lineTo(-w / 2 + r, h / 2); s2.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s2.lineTo(-w / 2, -h / 2 + r); s2.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s2; };
    const poly = pts => { const s2 = new T.Shape(); pts.forEach(([x, y], i) => i ? s2.lineTo(x, y) : s2.moveTo(x, y)); s2.closePath(); return s2; };
    const smile = (r, tube_, x, y, z, mat, arc = PI, parent = fig) => { const m = add(new T.TorusGeometry(r, tube_, 10, 32, arc), mat, x, y, z, parent); m.rotation.z = PI + (PI - arc) / 2; return m; };
    /** a pair of eyes; `big` adds whites around the pupils */
    const eyes = (dx, y, z, r = 0.09, big = false, parent = fig, cx = 0) => { for (const sx of [-1, 1]) {
      if (big) { add(sph(r * 1.7, 1, 1, 0.55), M("light", 0), cx + sx * dx, y, z, parent); add(sph(r, 1, 1.15, 0.5), M("dark", 0), cx + sx * dx, y, z + r * 0.85, parent); }
      else { add(sph(r, 1, 1.25, 0.55), M("dark", 0), cx + sx * dx, y, z, parent); add(sph(r * 0.32), M("light", 0), cx + sx * dx + r * 0.3, y + r * 0.4, z + r * 0.45, parent); } } };
    const cheeks = (dx, y, z, parent = fig) => { for (const sx of [-1, 1]) add(sph(0.11, 1.3, 0.8, 0.4), M("paint", 0xff8fb0), sx * dx, y, z, parent); };
    const anim = [];
    if (shape === "heart") {
      const h = add(extrude(heartShape(), 0.5, 0.28), M("main", 0xff4d8d)); h.scale.setScalar(1.05);
      for (const [x, y, s] of [[0.95, 0.85, 0.22], [1.15, 0.5, 0.13], [-0.95, -0.55, 0.15]]) {
        const st = add(extrude(this.starShape(1, 0.38, 4), 0.05, 0.04), M("accent", 0xffd23d), x, y, 0.25); st.scale.setScalar(s); anim.push(t => { st.rotation.z = t * 1.5; });
      }
      anim.push(t => { const k = 1 + Math.sin(t * 4) * 0.03; h.scale.set(1.05 * k, 1.05 * k, 1.05); });
    } else if (shape === "skull") {
      const bone = (rot) => { const b = new T.Group(); fig.add(b); b.rotation.z = rot; b.position.z = -0.45;
        add(new T.CylinderGeometry(0.11, 0.11, 2.3, 16), M("light", 0), 0, 0, 0, b);
        for (const y of [-1.15, 1.15]) for (const x of [-0.11, 0.11]) add(sph(0.16), M("light", 0), x, y, 0, b); };
      bone(0.75); bone(-0.75);
      add(sph(0.9, 1, 0.95, 0.92), M("main", 0xf2efe6), 0, 0.2, 0);
      const jaw = add(new T.CylinderGeometry(0.52, 0.45, 0.5, 32), M("main", 0xf2efe6), 0, -0.5, 0.18);
      for (const x of [-0.34, 0.34]) add(sph(0.25, 1, 1.12, 0.5), M("dark", 0), x, 0.15, 0.73);
      add(sph(0.11, 0.85, 1, 0.5), M("dark", 0), 0, -0.18, 0.86);
      for (const x of [-0.2, 0, 0.2]) add(new T.BoxGeometry(0.03, 0.26, 0.05), M("dark", 0), x, -0.55, 0.64);
      anim.push(t => { jaw.position.y = -0.5 - Math.max(0, Math.sin(t * 3)) * 0.06; });
    } else if (shape === "cat") {
      add(sph(0.95, 1.12, 0.92, 0.86), M("main", 0xffc83d), 0, 0, 0);
      for (const sx of [-1, 1]) {
        const ear = add(new T.ConeGeometry(0.32, 0.55, 32), M("main", 0xffc83d), sx * 0.62, 0.78, 0); ear.rotation.z = -sx * 0.42;
        const inner = add(new T.ConeGeometry(0.17, 0.32, 24), M("accent", 0xff8fb0), sx * 0.6, 0.74, 0.14); inner.rotation.z = -sx * 0.42;
        const eye = add(extrude(heartShape(), 0.25, 0.12), M("paint", 0xff3355), sx * 0.38, 0.12, 0.74); eye.scale.setScalar(0.22);
        anim.push(t => { const k = 0.22 * (1 + Math.abs(Math.sin(t * 3)) * 0.15); eye.scale.set(k, k, 0.22); });
        for (const dy of [-0.05, 0.08]) { const w = add(new T.CylinderGeometry(0.012, 0.012, 0.55, 6), M("dark", 0), sx * 0.85, -0.22 + dy, 0.55); w.rotation.z = Math.PI / 2 + sx * dy * 2; }
      }
      add(sph(0.08, 1.2, 0.8, 0.6), M("accent", 0xff8fb0), 0, -0.13, 0.82);
      smile(0.16, 0.035, -0.15, -0.28, 0.79, M("dark", 0)); smile(0.16, 0.035, 0.15, -0.28, 0.79, M("dark", 0));
    } else if (shape === "alien") {
      const geo = new T.SphereGeometry(1, 48, 32), pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const y = pos.getY(i), k = y < 0 ? 1 + y * 0.48 : 1 + y * 0.05; pos.setXYZ(i, pos.getX(i) * k, y * 1.18, pos.getZ(i) * k * 0.88); }
      geo.computeVertexNormals(); add(geo, M("main", 0x7dff7a), 0, 0.05, 0);
      for (const sx of [-1, 1]) { const e = add(sph(0.33, 1.28, 0.6, 0.42), M("dark", 0), sx * 0.4, 0.05, 0.76); e.rotation.z = sx * 0.5; e.rotation.y = sx * 0.35; }
      add(new T.BoxGeometry(0.16, 0.025, 0.04), M("dark", 0), 0, -0.62, 0.62);
      for (const sx of [-1, 1]) { const a = add(cyl(0.03, 0.03, 0.5, 8), M("main", 0x7dff7a), sx * 0.3, 1.25, 0); a.rotation.z = -sx * 0.4; const b = add(sph(0.09), M("glow", 0xfff36b), sx * 0.41, 1.48, 0);
        anim.push(t => b.scale.setScalar(1 + Math.sin(t * 5 + sx) * 0.25)); }
    } else if (shape === "ghost") {
      const prof = [[0, 1.1], [0.45, 1.03], [0.75, 0.78], [0.88, 0.35], [0.9, -0.3], [0.88, -0.7], [0, -0.7]];
      add(lathe(prof), M("main", 0xf4f6ff));
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(sph(0.24), M("main", 0xf4f6ff), Math.cos(a) * 0.68, -0.72, Math.sin(a) * 0.68); }
      for (const sx of [-1, 1]) { add(sph(0.13, 1, 1.3, 0.6), M("dark", 0), sx * 0.3, 0.42, 0.8); const arm = add(sph(0.22, 1, 0.7, 0.8), M("main", 0xf4f6ff), sx * 0.95, 0.05, 0.1); anim.push(t => { arm.position.y = 0.05 + Math.sin(t * 4 + sx) * 0.08; }); }
      add(sph(0.2, 1, 1.25, 0.5), M("dark", 0), 0, 0.02, 0.86);
      const tongue = add(sph(0.13, 1, 1.2, 0.6), M("paint", 0xff6f91), 0.06, -0.15, 0.9);
      anim.push(t => { fig.rotation.z = Math.sin(t * 1.6) * 0.08; tongue.position.y = -0.15 - Math.abs(Math.sin(t * 3)) * 0.04; });
    } else if (shape === "poop") {
      const brown = M("main", 0x8a5a33);
      for (const [R, tb, y] of [[0.72, 0.34, -0.6], [0.52, 0.3, -0.1], [0.32, 0.24, 0.32]]) { const tr = add(new T.TorusGeometry(R, tb, 24, 48), brown, 0, y, 0); tr.rotation.x = Math.PI / 2; }
      add(sph(0.62, 1, 0.55, 1), brown, 0, -0.6, 0);
      const tip = add(new T.ConeGeometry(0.24, 0.5, 32), brown, 0.04, 0.68, 0); tip.rotation.z = -0.25;
      for (const sx of [-1, 1]) { add(sph(0.17), M("light", 0), sx * 0.24, -0.02, 0.66); add(sph(0.08), M("dark", 0), sx * 0.24, -0.02, 0.81); }
      smile(0.2, 0.05, 0, -0.42, 0.98, M("dark", 0));
      for (let i = 0; i < 3; i++) { const fl = add(sph(0.06), M("dark", 0), 0, 0, 0); anim.push(t => { const a = t * 2.2 + i * 2.1; fl.position.set(Math.cos(a) * 1.05, 0.95 + Math.sin(a * 2) * 0.12, Math.sin(a) * 0.5); }); }
    } else if (shape === "robot") {
      add(extrude(rr(1.8, 1.5, 0.38), 0.85, 0.14), M("main", 0xb9c7d1));
      add(extrude(rr(1.32, 0.95, 0.26), 0.04, 0.03), M("dark", 0), 0, -0.02, 0.58);
      const eyes2 = [-0.32, 0.32].map(x => add(sph(0.15, 1, 1, 0.5), M("glow", 0x4fe3ff), x, 0.1, 0.63));
      add(new T.BoxGeometry(0.5, 0.07, 0.03), M("glow", 0x4fe3ff), 0, -0.24, 0.63);
      add(new T.CylinderGeometry(0.05, 0.05, 0.42, 12), M("accent", 0x7f8c99), 0, 1.0, 0);
      const bulb = add(sph(0.14), M("glow", 0xff5050), 0, 1.25, 0);
      for (const sx of [-1, 1]) { const ear = add(new T.CylinderGeometry(0.2, 0.2, 0.18, 24), M("accent", 0xff9a0a), sx * 1.02, 0.05, 0); ear.rotation.z = Math.PI / 2; }
      anim.push(t => { const on = Math.floor(t * 2) % 2 === 0; bulb.scale.setScalar(on ? 1.15 : 0.85); const blink = (t % 3) < 0.12 ? 0.15 : 1; eyes2.forEach(e => e.scale.y = blink); });
    } else if (shape === "invader") {
      const pix = ["..X.....X..", "...X...X...", "..XXXXXXX..", ".XX.XXX.XX.", "XXXXXXXXXXX", "X.XXXXXXX.X", "X.X.....X.X", "...XX.XX..."];
      const s2 = 0.2, geo = new T.BoxGeometry(s2 * 0.94, s2 * 0.94, 0.38), mat = M("main", 0xff3dd5);
      const cells = []; pix.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === "X") cells.push([c, r]); }));
      const inst = new T.InstancedMesh(geo, mat, cells.length), mtx = new T.Matrix4();
      cells.forEach(([c, r], i) => { mtx.makeTranslation((c - 5) * s2, (3.5 - r) * s2, 0); inst.setMatrixAt(i, mtx); });
      fig.add(inst); fig.scale.setScalar(1.15);
      anim.push(t => { fig.rotation.z = Math.sin(t * 6) * 0.05; });
    } else if (shape === "donut") {
      add(new T.TorusGeometry(0.66, 0.4, 32, 64), M("main", 0xe0a060));
      const icing = add(new T.TorusGeometry(0.66, 0.42, 32, 64), M("accent", 0x9b5de5), 0, 0, 0.1); icing.scale.z = 0.62;
      const cols = [0xffd23d, 0x4fe3ff, 0x5bcb0c, 0xffffff, 0xff7ab8];
      for (let i = 0; i < 22; i++) { const a = hash(i * 3.1) * Math.PI * 2, r = 0.66 + (hash(i * 7.7) - 0.5) * 0.5;
        const sp = add(new T.CylinderGeometry(0.035, 0.035, 0.16, 8), M("paint", cols[i % 5]), Math.cos(a) * r, Math.sin(a) * r, 0.36); sp.rotation.z = hash(i * 5.3) * Math.PI; }
      fig.rotation.x = -0.35;
      anim.push(t => { fig.rotation.z = t * 0.6; });
    } else if (shape === "gem") {
      const crown = faceted(new T.CylinderGeometry(0.62, 0.98, 0.38, 8)), pav = faceted(new T.ConeGeometry(0.98, 1.15, 8));
      add(crown, M("main", 0x6fd3ff), 0, 0.42, 0); const pv = add(pav, M("main", 0x6fd3ff), 0, -0.35, 0); pv.rotation.x = Math.PI;
      anim.push(t => { fig.rotation.y = t * 0.9; });
    } else if (shape === "dice") {
      const d = sub(); d.rotation.set(0.5, -0.65, 0); fig.scale.setScalar(0.85);
      add(extrude(rr(1.35, 1.35, 0.32), 1.29, 0.16), M("main", 0xff4757), 0, 0, 0, d);
      const pipZ = sph(0.13, 1, 1, 0.35), pipY = sph(0.13, 1, 0.35, 1), pipX = sph(0.13, 0.35, 1, 1);
      for (const [x, y] of [[0, 0], [-0.4, -0.4], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4]]) add(pipZ, M("light", 0), x, y, 0.8, d);
      for (const [x, z] of [[-0.4, -0.4], [0, 0], [0.4, 0.4]]) add(pipY, M("light", 0), x, 0.8, z, d);
      for (const [y, z] of [[0.4, -0.4], [-0.4, 0.4]]) add(pipX, M("light", 0), 0.8, y, z, d);
      anim.push(t => { d.rotation.y = -0.65 + Math.sin(t * 0.9) * 0.35; d.rotation.x = 0.5 + Math.sin(t * 0.7) * 0.12; });
    } else if (shape === "eightball") {
      const b = sub(); add(sph(1.0), M("main", 0x1d1f2b), 0, 0, 0, b);
      const cap = new T.SphereGeometry(1.008, 40, 12, 0, PI * 2, 0, 0.46).rotateX(PI / 2);
      add(cap, M("light", 0), 0, 0, 0, b);
      add(new T.TorusGeometry(0.1, 0.038, 10, 28), M("dark", 0), 0, 0.12, 0.99, b);
      add(new T.TorusGeometry(0.13, 0.04, 10, 28), M("dark", 0), 0, -0.12, 0.99, b);
      add(sph(0.16, 0.7, 1, 0.3), M("light", 0), -0.45, 0.5, 0.74, b);
      anim.push(t => { b.rotation.y = Math.sin(t * 0.8) * 0.45; b.rotation.x = Math.sin(t * 0.6) * 0.15; });
    } else if (shape === "lollipop") {
      add(cyl(0.07, 0.07, 1.3, 16), M("light", 0), 0, -0.75, -0.05);
      add(disc(0.85, 0.3, 64), M("main", 0xff5fa8), 0, 0.25, 0);
      const pts = []; for (let k = 0; k <= 90; k++) { const a = k * 0.25, r = 0.06 + k / 90 * 0.72; pts.push([Math.cos(a) * r, 0.25 + Math.sin(a) * r, 0.16]); }
      add(tube(pts, 0.065, 300), M("accent", 0xffffff));
      for (const sx of [-1, 1]) { const bw = add(new T.ConeGeometry(0.16, 0.36, 20), M("paint", 0x4fb8ff), sx * 0.2, -0.62, 0); bw.rotation.z = sx * PI / 2; }
      add(sph(0.08), M("paint", 0x4fb8ff), 0, -0.62, 0);
      anim.push(t => { fig.rotation.z = Math.sin(t * 2) * 0.12; });
    } else if (shape === "cactus") {
      add(cyl(0.6, 0.45, 0.55), M("accent", 0xe07a4f), 0, -0.82, 0); add(cyl(0.66, 0.66, 0.15), M("accent", 0xe07a4f), 0, -0.52, 0);
      add(cyl(0.38, 0.38, 1.2), M("main", 0x4cc35a), 0, 0.12, 0); add(sph(0.38), M("main", 0x4cc35a), 0, 0.72, 0);
      for (const [pts, tip] of [[[[-0.3, 0.05, 0], [-0.68, 0.08, 0], [-0.72, 0.5, 0]], [-0.72, 0.52]], [[[0.3, 0.25, 0], [0.66, 0.28, 0], [0.7, 0.7, 0]], [0.7, 0.72]]]) {
        add(tube(pts, 0.16, 32), M("main", 0x4cc35a)); add(sph(0.16), M("main", 0x4cc35a), tip[0], tip[1], 0); }
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; add(sph(0.1, 1, 1, 0.6), M("paint", 0xff7ab8), Math.cos(a) * 0.13, 1.1 + Math.sin(a) * 0.13, 0.05); }
      add(sph(0.08), M("paint", 0xffd23d), 0, 1.1, 0.1);
      eyes(0.14, 0.38, 0.36, 0.07); smile(0.09, 0.025, 0, 0.24, 0.37, M("dark", 0)); cheeks(0.25, 0.25, 0.33);
      anim.push(t => { fig.rotation.z = Math.sin(t * 2.4) * 0.06; });
    } else if (shape === "shell") {
      const piv = sub(0, -0.75, 0);
      for (let i = 0; i <= 8; i++) { const a = -0.9 + i * 1.8 / 8, geo = sph(0.25, 1, 3.4, 0.55); geo.translate(0, 0.85, 0);
        const rib = add(geo, M(i % 2 ? "accent" : "main", i % 2 ? 0xffd6c2 : 0xffa07a), 0, 0, 0, piv); rib.rotation.z = a; }
      add(sph(0.32, 1.7, 0.7, 0.7), M("main", 0xffa07a), 0, -0.75, 0.05);
      const pr = add(sph(0.2), M("light", 0), 0, -0.3, 0.55);
      eyes(0.25, 0.35, 0.5, 0.08); smile(0.1, 0.025, 0, 0.18, 0.52, M("dark", 0));
      anim.push(t => { pr.scale.setScalar(1 + Math.sin(t * 3) * 0.08); fig.rotation.y = Math.sin(t) * 0.3; });
    } else if (shape === "sun") {
      add(sph(0.75), M("main", 0xffd23d));
      const rays = sub();
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, r = add(new T.ConeGeometry(0.16, 0.4, 16), M("accent", 0xff9f1c), Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0, rays); r.rotation.z = a - PI / 2; }
      for (const sx of [-1, 1]) add(extrude(rr(0.46, 0.3, 0.12), 0.06, 0.04), M("dark", 0), sx * 0.27, 0.12, 0.7);
      add(new T.BoxGeometry(0.2, 0.05, 0.05), M("dark", 0), 0, 0.17, 0.74);
      smile(0.24, 0.04, 0, -0.18, 0.68, M("dark", 0));
      anim.push(t => { rays.rotation.z = t * 0.5; });
    } else if (shape === "crab") {
      add(sph(0.72, 1.3, 0.72, 0.9), M("main", 0xff5a4a), 0, -0.15, 0);
      for (const sx of [-1, 1]) {
        add(cyl(0.05, 0.05, 0.4, 10), M("main", 0xff5a4a), sx * 0.25, 0.5, 0.2);
        add(sph(0.14), M("light", 0), sx * 0.25, 0.75, 0.2); add(sph(0.07), M("dark", 0), sx * 0.25, 0.77, 0.32);
        add(tube([[sx * 0.8, -0.1, 0], [sx * 1.02, 0.25, 0.1], [sx * 0.95, 0.55, 0.2]], 0.08, 24), M("main", 0xff5a4a));
        const cl = sub(sx * 0.95, 0.72, 0.2);
        const top = add(sph(0.2, 1, 1.4, 0.7), M("main", 0xff5a4a), sx * 0.05, 0.12, 0, cl);
        add(sph(0.15, 1, 1.2, 0.7), M("main", 0xff5a4a), -sx * 0.12, 0.05, 0, cl);
        anim.push(t => { top.rotation.z = -sx * (0.2 + Math.abs(Math.sin(t * 4)) * 0.35); });
        for (let k = 0; k < 3; k++) { const l = add(cyl(0.05, 0.04, 0.45, 8), M("main", 0xff5a4a), sx * (0.7 + k * 0.08), -0.5 - k * 0.05, 0.2 - k * 0.25); l.rotation.z = sx * 0.9; }
      }
      smile(0.16, 0.035, 0, -0.12, 0.64, M("dark", 0)); cheeks(0.45, -0.1, 0.55);
      anim.push(t => { fig.position.x = Math.sin(t * 2) * 0.12; });
    } else if (shape === "starfish") {
      for (let i = 0; i < 5; i++) { const geo = sph(0.3, 1, 2.4, 0.6); geo.translate(0, 0.45, 0); const arm = add(geo, M("main", 0xff8a5c)); arm.rotation.z = i / 5 * PI * 2;
        for (const d of [0.55, 0.85]) { const a = i / 5 * PI * 2 + PI / 2; add(sph(0.055), M("light", 0), Math.cos(a) * d, Math.sin(a) * d, 0.17); } }
      add(sph(0.45, 1, 1, 0.6), M("main", 0xff8a5c));
      eyes(0.13, 0.08, 0.27, 0.07); smile(0.1, 0.025, 0, -0.06, 0.27, M("dark", 0));
      anim.push(t => { fig.rotation.z = Math.sin(t) * 0.2; });
    } else if (shape === "dog") {
      add(sph(0.85, 1.1, 0.95, 0.9), M("main", 0xe3a764));
      for (const sx of [-1, 1]) { const ear = add(sph(0.3, 0.8, 1.6, 0.5), M("accent", 0x8a5a33), sx * 0.88, 0.05, 0); anim.push(t => { ear.rotation.z = sx * (0.35 + Math.sin(t * 3) * 0.12); }); }
      add(sph(0.25, 1, 1, 0.35), M("accent", 0x8a5a33), 0.35, 0.45, 0.55);
      add(sph(0.42, 1.2, 0.8, 0.8), M("light", 0), 0, -0.3, 0.52);
      add(sph(0.13, 1.3, 0.9, 0.8), M("dark", 0), 0, -0.15, 0.9);
      const tg = add(sph(0.13, 1, 1.3, 0.4), M("paint", 0xff6f91), 0, -0.6, 0.78);
      eyes(0.3, 0.2, 0.72, 0.1);
      anim.push(t => { tg.scale.y = 1 + Math.abs(Math.sin(t * 6)) * 0.2; });
    } else if (shape === "frog") {
      add(sph(0.95, 1.2, 0.75, 0.85), M("main", 0x5bcb3c), 0, -0.1, 0);
      for (const sx of [-1, 1]) add(sph(0.32), M("main", 0x5bcb3c), sx * 0.45, 0.5, 0.15);
      eyes(0.45, 0.55, 0.38, 0.12, true);
      smile(0.55, 0.045, 0, -0.08, 0.66, M("dark", 0), PI * 0.8); cheeks(0.7, -0.15, 0.5);
      anim.push(t => { fig.scale.set(1, 1 + Math.sin(t * 3) * 0.04, 1); });
    } else if (shape === "panda") {
      add(sph(0.9, 1.1, 0.95, 0.9), M("main", 0xffffff));
      for (const sx of [-1, 1]) { add(sph(0.3), M("dark", 0), sx * 0.7, 0.72, 0); const p = add(sph(0.24, 1, 1.35, 0.5), M("dark", 0), sx * 0.33, 0.1, 0.7); p.rotation.z = sx * -0.5;
        add(sph(0.09, 1, 1, 0.6), M("light", 0), sx * 0.33, 0.14, 0.8); add(sph(0.05), M("dark", 0), sx * 0.33, 0.14, 0.86); }
      add(sph(0.1, 1.3, 0.8, 0.7), M("dark", 0), 0, -0.15, 0.84); smile(0.12, 0.03, 0, -0.28, 0.82, M("dark", 0)); cheeks(0.55, -0.2, 0.68);
      anim.push(t => { fig.rotation.z = Math.sin(t * 1.5) * 0.09; });
    } else if (shape === "pig") {
      add(sph(0.9, 1.1, 0.95, 0.9), M("main", 0xff9ec4));
      for (const sx of [-1, 1]) { const e = add(new T.ConeGeometry(0.26, 0.45, 24), M("main", 0xff9ec4), sx * 0.58, 0.82, 0.1); e.rotation.set(0.3, 0, -sx * 0.5); }
      add(disc(0.3, 0.2), M("accent", 0xff6fa5), 0, -0.2, 0.8);
      for (const sx of [-1, 1]) add(sph(0.06, 1, 1.4, 0.5), M("dark", 0), sx * 0.1, -0.2, 0.91);
      eyes(0.32, 0.22, 0.75, 0.09); smile(0.12, 0.03, 0, -0.5, 0.72, M("dark", 0)); cheeks(0.55, -0.2, 0.66);
      anim.push(t => { fig.rotation.y = Math.sin(t * 1.4) * 0.3; });
    } else if (shape === "bunny") {
      add(sph(0.8, 1.1, 1, 0.9), M("main", 0xf5f5ff), 0, -0.35, 0);
      for (const sx of [-1, 1]) { const ear = sub(sx * 0.3, 0.3, 0); add(sph(0.2, 1, 2.6, 0.6), M("main", 0xf5f5ff), 0, 0.45, 0, ear); add(sph(0.11, 1, 2.3, 0.4), M("accent", 0xff9ec4), 0, 0.45, 0.1, ear);
        anim.push(t => { ear.rotation.z = -sx * (0.18 + Math.max(0, Math.sin(t * 2 + sx)) * 0.15); }); }
      eyes(0.28, -0.15, 0.66, 0.09); add(sph(0.08, 1.2, 0.8, 0.8), M("accent", 0xff9ec4), 0, -0.35, 0.72);
      for (const sx of [-1, 1]) add(new T.BoxGeometry(0.1, 0.15, 0.05), M("light", 0), sx * 0.055, -0.56, 0.68); cheeks(0.5, -0.4, 0.6);
    } else if (shape === "rocket") {
      const R = sub(0, 0.25, 0); R.rotation.z = -0.55; fig.scale.setScalar(0.9);
      add(lathe([[0, -0.9], [0.35, -0.9], [0.45, -0.5], [0.48, 0.1], [0.4, 0.62], [0, 0.62]]), M("main", 0xf4f6ff), 0, 0, 0, R);
      add(new T.ConeGeometry(0.4, 0.6, 40), M("accent", 0xff4757), 0, 0.92, 0, R);
      add(new T.TorusGeometry(0.17, 0.05, 12, 32), M("accent", 0xff4757), 0, 0.2, 0.44, R); add(sph(0.17, 1, 1, 0.3), M("glow", 0x6fe3ff), 0, 0.2, 0.44, R);
      const fin = extrude(poly([[0, 0], [0.45, -0.4], [0.45, -0.75], [0, -0.45]]), 0.06, 0.03);
      for (let i = 0; i < 3; i++) { const fg = sub(0, 0, 0, R); fg.rotation.y = i / 3 * PI * 2 + PI / 2; add(fin, M("accent", 0xff4757), 0.6, -0.6, 0, fg); }
      add(cyl(0.26, 0.32, 0.15), M("dark", 0), 0, -0.97, 0, R);
      const fl = sub(0, -1.05, 0, R);
      const f1 = add(new T.ConeGeometry(0.24, 0.7, 24).rotateX(PI), M("flame", 0xff8a1f), 0, -0.35, 0, fl), f2 = add(new T.ConeGeometry(0.13, 0.45, 20).rotateX(PI), M("flame", 0xfff07a), 0, -0.24, 0, fl);
      f1.renderOrder = 3; f2.renderOrder = 4;
      anim.push(t => { fl.scale.y = 1 + Math.sin(t * 30) * 0.12 + Math.sin(t * 17) * 0.08; });
    } else if (shape === "ufo") {
      const U = sub(); fig.scale.setScalar(0.95);
      add(sph(1.1, 1, 0.28, 1), M("main", 0xa9b8c9), 0, 0, 0, U);
      add(new T.TorusGeometry(1.04, 0.07, 12, 64).rotateX(PI / 2), M("accent", 0x7c5cff), 0, 0, 0, U);
      add(sph(0.25), M("paint", 0x7dff7a), 0, 0.38, 0, U); eyes(0.09, 0.42, 0.21, 0.05, false, U);
      add(new T.SphereGeometry(0.5, 32, 16, 0, PI * 2, 0, PI / 2), glass, 0, 0.18, 0, U);
      const lights = []; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; lights.push(add(sph(0.08), M("glow", [0xff5050, 0xffd23d, 0x4fe3ff][i % 3]), Math.cos(a) * 0.92, -0.08, Math.sin(a) * 0.92, U)); }
      anim.push(t => { U.rotation.y = t * 0.7; fig.rotation.z = Math.sin(t * 2) * 0.1; lights.forEach((l, i) => l.scale.setScalar((Math.floor(t * 6) + i) % 3 === 0 ? 1.3 : 0.8)); });
    } else if (shape === "planet") {
      const pl = sub(); add(sph(0.75), M("main", 0xffa94d), 0, 0, 0, pl);
      for (const y of [-0.3, 0.3]) add(new T.TorusGeometry(Math.sqrt(0.75 * 0.75 - y * y), 0.035, 8, 48).rotateX(PI / 2), M("accent", 0xff6b6b), 0, y, 0, pl);
      eyes(0.22, 0.1, 0.7, 0.08); smile(0.1, 0.025, 0, -0.06, 0.73, M("dark", 0));
      const ring = sub(); ring.rotation.set(PI / 2 - 0.35, 0.25, 0);
      add(new T.TorusGeometry(1.2, 0.08, 12, 96), M("paint", 0xb876ff), 0, 0, 0, ring); add(new T.TorusGeometry(1.0, 0.05, 12, 96), M("light", 0), 0, 0, 0, ring);
      const moonlet = add(sph(0.14), M("light", 0));
      anim.push(t => { pl.rotation.y = t * 0.5; moonlet.position.set(Math.cos(t * 1.4) * 1.35, 0.55 + Math.sin(t * 1.4) * 0.2, Math.sin(t * 1.4) * 0.6); });
    } else if (shape === "moon") {
      const s2 = new T.Shape(); s2.absarc(0, 0, 1, 1.016, 5.267, false); s2.absarc(0.5, 0, 0.85, 4.745, 1.6036, true);
      add(extrude(s2, 0.4, 0.15), M("main", 0xffd84d), 0.2, 0, 0);
      const eye = smile(0.09, 0.025, -0.38, 0.25, 0.37, M("dark", 0)); eye.rotation.z = 0;   // sleepy closed eye
      smile(0.12, 0.028, -0.45, -0.15, 0.37, M("dark", 0)); add(sph(0.09, 1.3, 0.8, 0.4), M("paint", 0xff8fb0), -0.62, -0.02, 0.34);
      for (const [x, y, s] of [[0.75, 0.55, 0.2], [1.0, -0.1, 0.14], [0.65, -0.65, 0.17]]) { const st = add(extrude(this.starShape(1, 0.45, 5), 0.1, 0.05), M("accent", 0xfff3a0), x, y, 0); st.scale.setScalar(s);
        anim.push(t => st.scale.setScalar(s * (1 + Math.sin(t * 3 + x * 5) * 0.25))); }
      anim.push(t => { fig.rotation.z = Math.sin(t * 1.2) * 0.12; });
    } else if (shape === "note") {
      const nm = M("main", 0xb876ff);
      for (const [x, y] of [[-0.53, -0.68], [0.52, -0.43]]) { const h = add(sph(0.3, 1.3, 1, 0.8), nm, x, y, 0); h.rotation.z = 0.35; }
      add(cyl(0.06, 0.06, 1.3, 12), nm, -0.2, 0, 0); add(cyl(0.06, 0.06, 1.3, 12), nm, 0.85, 0.25, 0);
      const beam = add(new T.BoxGeometry(1.12, 0.22, 0.16), nm, 0.33, 0.78, 0); beam.rotation.z = 0.233;
      eyes(0.12, -0.62, 0.22, 0.05, false, fig, -0.53);
      anim.push(t => { fig.rotation.z = Math.sin(t * 4) * 0.1; fig.position.x = 0; });
    } else if (shape === "gamepad") {
      const P2 = sub(); P2.rotation.x = -0.25;
      add(extrude(rr(1.9, 0.85, 0.4), 0.45, 0.15), M("main", 0x6c5ce7), 0, 0, 0, P2);
      for (const sx of [-1, 1]) add(sph(0.42, 1, 1.1, 0.75), M("main", 0x6c5ce7), sx * 0.72, -0.38, 0, P2);
      add(new T.BoxGeometry(0.42, 0.13, 0.1), M("dark", 0), -0.52, 0.02, 0.4, P2); add(new T.BoxGeometry(0.13, 0.42, 0.1), M("dark", 0), -0.52, 0.02, 0.4, P2);
      const btns = [[0, 0.15, 0xffd23d], [0.15, 0, 0xff4757], [-0.15, 0, 0x4fe3ff], [0, -0.15, 0x5bcb0c]].map(([dx, dy, c]) => add(sph(0.085, 1, 1, 0.6), M("paint", c), 0.55 + dx, 0.02 + dy, 0.4, P2));
      for (const sx of [-1, 1]) add(new T.BoxGeometry(0.14, 0.05, 0.04), M("light", 0), sx * 0.11, 0.2, 0.39, P2);
      anim.push(t => { btns.forEach((b, i) => b.position.z = 0.4 - (Math.floor(t * 3) % 4 === i ? 0.04 : 0)); fig.rotation.z = Math.sin(t * 1.8) * 0.08; });
    } else if (shape === "bolt") {
      const b = add(extrude(poly([[0.2, 1.2], [-0.65, 0.0], [-0.08, 0.0], [-0.35, -1.2], [0.65, 0.2], [0.08, 0.2], [0.45, 1.2]]), 0.3, 0.12), M("main", 0xffd23d));
      const sparks = []; for (let i = 0; i < 4; i++) sparks.push(add(extrude(this.starShape(1, 0.3, 4), 0.04, 0.02), M("glow", 0xfff6b0), 0, 0, 0.3));
      anim.push(t => { b.rotation.y = Math.sin(t * 1.5) * 0.4; const on = (t % 1.6) < 0.12; b.scale.setScalar(on ? 1.08 : 1);
        sparks.forEach((s2, i) => { const a = t * 1.2 + i * PI / 2; s2.position.set(Math.cos(a) * 0.95, Math.sin(a * 1.3) * 0.9, 0.3); s2.scale.setScalar(0.08 + Math.abs(Math.sin(t * 4 + i)) * 0.08); }); });
    } else if (shape === "medal") {
      const piv = sub(0, 1.1, 0), body = sub(0, -1.1, 0, piv);
      const r1 = add(new T.BoxGeometry(0.36, 1.1, 0.06), M("paint", 0x4f8bff), -0.22, 0.6, -0.05, body); r1.rotation.z = -0.35;
      const r2 = add(new T.BoxGeometry(0.36, 1.1, 0.06), M("paint", 0xff4757), 0.22, 0.6, -0.08, body); r2.rotation.z = 0.35;
      add(disc(0.62, 0.16, 64), M("main", 0xffc83d), 0, -0.35, 0, body); add(new T.TorusGeometry(0.62, 0.06, 12, 64), M("main", 0xffc83d), 0, -0.35, 0, body);
      add(extrude(this.starShape(0.36, 0.15, 5), 0.05, 0.03), M("accent", 0xfff1a8), 0, -0.35, 0.1, body);
      anim.push(t => { piv.rotation.z = Math.sin(t * 2) * 0.1; });
    } else if (shape === "crown") {
      fig.scale.setScalar(1.05);
      add(new T.TorusGeometry(0.62, 0.12, 12, 48).rotateX(PI / 2), M("paint", 0xd6336c), 0, 0.05, 0);
      add(sph(0.55, 1, 0.45, 1), M("paint", 0xd6336c), 0, 0.05, 0);
      add(cyl(0.85, 0.75, 0.55, 48), M("main", 0xffd23d), 0, -0.4, 0);
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; add(new T.ConeGeometry(0.2, 0.7, 24), M("main", 0xffd23d), Math.sin(a) * 0.76, 0.2, Math.cos(a) * 0.76); add(sph(0.1), M("main", 0xffd23d), Math.sin(a) * 0.76, 0.58, Math.cos(a) * 0.76); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; add(sph(0.1, 1, 1, 0.6).rotateY(a), M("paint", [0xff3355, 0x4fb8ff, 0x5bcb0c][i % 3]), Math.sin(a) * 0.82, -0.4, Math.cos(a) * 0.82); }
      anim.push(t => { fig.rotation.y = t * 0.5; });
    } else if (shape === "mushroom") {
      add(lathe([[0, -1.0], [0.42, -1.0], [0.48, -0.7], [0.4, -0.2], [0.36, 0.1], [0, 0.1]]), M("accent", 0xfff1d6));
      const cap = new T.SphereGeometry(1.0, 48, 24, 0, PI * 2, 0, PI / 2); cap.scale(1, 0.75, 1); add(cap, M("main", 0xff4040), 0, 0.05, 0);
      add(cyl(0.98, 0.98, 0.05, 48), M("accent", 0xfff1d6), 0, 0.05, 0);
      for (const [th, ph] of [[0.3, 1.6], [0.85, 0.9], [0.85, 2.3], [1.1, 0.2], [1.1, 2.9], [0.75, 4.0], [1.15, 1.6]]) add(sph(0.15, 1, 1, 0.5).lookAt(new T.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th) * 0.75, Math.sin(th) * Math.sin(ph))), M("light", 0), Math.sin(th) * Math.cos(ph), 0.05 + Math.cos(th) * 0.75, Math.sin(th) * Math.sin(ph));
      eyes(0.14, -0.4, 0.4, 0.07); smile(0.1, 0.025, 0, -0.55, 0.42, M("dark", 0)); cheeks(0.27, -0.55, 0.36);
      anim.push(t => { const k = Math.sin(t * 3) * 0.03; fig.scale.set(1 + k, 1 - k, 1 + k); });
    } else if (shape === "egg") {
      add(sph(0.8, 1, 1.3, 1), M("main", 0xfff3e0));
      const onEgg = (x, y) => [x, y, 0.8 * Math.sqrt(Math.max(0, 1 - (x / 0.8) ** 2 - (y / 1.04) ** 2))];
      for (const [x, y, r] of [[-0.4, 0.6, 0.14], [0.35, 0.7, 0.11], [0.5, -0.4, 0.15], [-0.45, -0.5, 0.12], [0.05, -0.75, 0.1], [0.62, 0.15, 0.08]]) {
        const p = onEgg(x, y); add(sph(r, 1, 1, 0.4).lookAt(new T.Vector3(x / 0.64, y / 1.08, p[2] / 0.64)), M("accent", 0x7ed957), p[0], p[1], p[2]); }
      add(sph(0.55, 1, 0.24, 0.3), M("dark", 0), 0, 0.12, 0.72);
      const zz = []; for (let i = 0; i <= 10; i++) { const x = -0.62 + i * 0.124, y = 0.12 + (i % 2 ? 0.1 : -0.1) * 1.1; zz.push(onEgg(x, y).map((v, k) => k === 2 ? v + 0.02 : v)); }
      add(tube(zz, 0.025, 80), M("dark", 0));
      const peek = sub(); eyes(0.15, 0.13, 0.82, 0.07, true, peek);
      anim.push(t => { fig.rotation.z = Math.sin(t * 8) * 0.07 * (Math.sin(t * 1.3) > 0.4 ? 1 : 0); peek.position.x = Math.sin(t * 1.1) * 0.08; });
    } else if (shape === "volcano") {
      add(cyl(0.35, 1.05, 1.3, 40), M("main", 0x8d5b3c), 0, -0.45, 0);
      add(cyl(0.36, 0.36, 0.08, 32), M("glow", 0xff5a1f), 0, 0.22, 0);
      const rAt = y => 0.35 + (0.2 - y) / 1.3 * 0.7;
      for (const [a, y] of [[-0.5, 0.0], [0.15, -0.1], [0.6, 0.05]]) add(sph(0.08, 1, 2.6, 1), M("glow", 0xff7a1f), Math.sin(a) * rAt(y), y, Math.cos(a) * rAt(y));
      const puffs = []; for (let i = 0; i < 4; i++) puffs.push(add(sph(0.2), M("light", 0)));
      anim.push(t => puffs.forEach((p, i) => { const u = (t * 0.45 + i / 4) % 1; p.position.set(Math.sin(u * 6 + i) * 0.2, 0.35 + u * 0.95, 0); p.scale.setScalar(0.5 + u * 1.1); }));
      eyes(0.2, -0.35, 0.62, 0.08); smile(0.12, 0.03, 0, -0.52, 0.7, M("dark", 0)); cheeks(0.42, -0.5, 0.68);
    } else if (shape === "meteor") {
      const geo = new T.IcosahedronGeometry(0.72, 3), pos = geo.attributes.position, v = new T.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const n = hash(Math.round(v.x * 4) * 7.1 + Math.round(v.y * 4) * 13.3 + Math.round(v.z * 4) * 3.7); v.multiplyScalar(1 + (n - 0.5) * 0.14); pos.setXYZ(i, v.x, v.y, v.z); }
      geo.computeVertexNormals();
      const rock = sub(-0.3, -0.3, 0); add(geo, M("main", 0x9a7b6a), 0, 0, 0, rock);
      for (const [x, y, z] of [[0.35, 0.4, 0.45], [-0.5, 0.2, 0.45], [0.45, -0.3, 0.5]]) add(sph(0.12, 1, 1, 0.4).lookAt(new T.Vector3(x, y, z).multiplyScalar(3)), M("accent", 0x6b5246), x, y, z, rock);
      eyes(0.18, 0.08, 0.68, 0.07, false, rock); smile(0.1, 0.025, 0, -0.12, 0.7, M("dark", 0), PI, rock);
      const tail = sub(-0.3, -0.3, -0.2); tail.rotation.z = -PI / 4;
      const fl = [[0.55, 1.7, 0xff6a1f], [0.38, 1.3, 0xffb21f], [0.2, 0.9, 0xfff3a0]].map(([r, h, c]) => { const m = add(new T.ConeGeometry(r, h, 24), M("flame", c), 0, h / 2 + 0.25, 0, tail); m.rotation.z = PI; m.renderOrder = r < 0.3 ? 5 : r < 0.5 ? 4 : 3; return m; });
      anim.push(t => { rock.rotation.z = t * 0.6; fl.forEach((m, i) => m.scale.set(1 + Math.sin(t * 20 + i) * 0.06, 1 + Math.sin(t * 13 + i * 2) * 0.1, 1)); });
    } else if (shape === "trex") {
      const D = sub(); D.rotation.y = 0.35; fig.scale.setScalar(0.95);
      const gm = M("main", 0x5bcb3c);
      add(sph(0.6, 1, 1.1, 0.9), gm, 0, -0.45, 0, D);
      const head = sub(0.15, 0.55, 0.2, D); add(sph(0.55, 1.35, 0.85, 1), gm, 0, 0, 0, head);
      eyes(0.22, 0.25, 0.42, 0.08, true, head);
      const jaw = add(sph(0.42, 1.4, 0.45, 0.95), gm, 0.1, -0.32, 0.12, head);
      for (let i = 0; i < 5; i++) { const tth = add(new T.ConeGeometry(0.05, 0.12, 8).rotateX(PI), M("light", 0), -0.25 + i * 0.13, -0.22, 0.48, head); }
      for (const sx of [-1, 1]) { const a = add(cyl(0.07, 0.06, 0.32, 10), gm, sx * 0.32, -0.25, 0.45, D); a.rotation.x = 1.1; }
      for (const sx of [-1, 1]) add(sph(0.25, 1, 1.3, 1), gm, sx * 0.36, -0.98, 0.05, D);
      const tl = add(new T.ConeGeometry(0.32, 1.0, 24), gm, -0.72, -0.7, -0.3, D); tl.rotation.z = 2.0;
      for (const [x, y] of [[-0.35, 0.65], [-0.55, 0.15], [-0.58, -0.35]]) { const sp = add(new T.ConeGeometry(0.11, 0.26, 12), M("accent", 0xffd23d), x, y, -0.1, D); sp.rotation.z = 0.9; }
      anim.push(t => { jaw.position.y = -0.32 - Math.max(0, Math.sin(t * 4)) * 0.1; head.rotation.z = Math.sin(t * 2) * 0.06; });
    } else if (shape === "rainbow") {
      const cols = [0xff4757, 0xff9f1c, 0xffd23d, 0x5bcb3c, 0x4fb8ff, 0x9b5de5];
      cols.forEach((c, i) => add(new T.TorusGeometry(1.05 - i * 0.135, 0.075, 12, 64, PI), M("main", c), 0, -0.4, 0));
      for (const sx of [-1, 1]) for (const [dx, dy, r] of [[0, 0, 0.26], [sx * 0.24, -0.06, 0.2], [-sx * 0.22, -0.08, 0.2]]) add(sph(r), M("light", 0), sx * 0.85 + dx, -0.45 + dy, 0.1);
      eyes(0.12, -0.42, 0.33, 0.045, false, fig, -0.85); eyes(0.12, -0.42, 0.33, 0.045, false, fig, 0.85);
      anim.push(t => { fig.rotation.y = Math.sin(t) * 0.4; });
    } else if (shape === "cupcake") {
      add(faceted(cyl(0.75, 0.52, 0.75, 18)), M("accent", 0x4fb8ff), 0, -0.65, 0);
      for (const [R, tb, y] of [[0.6, 0.24, -0.15], [0.43, 0.21, 0.17], [0.24, 0.17, 0.42]]) add(new T.TorusGeometry(R, tb, 20, 48).rotateX(PI / 2), M("main", 0xff9ed2), 0, y, 0);
      add(sph(0.62, 1, 0.4, 1), M("main", 0xff9ed2), 0, -0.2, 0); add(sph(0.2), M("main", 0xff9ed2), 0, 0.55, 0);
      add(sph(0.17), M("paint", 0xff3355), 0, 0.82, 0); add(tube([[0, 0.95, 0], [0.05, 1.12, 0], [0.16, 1.2, 0]], 0.02, 16), M("dark", 0));
      const cols = [0xffd23d, 0x4fe3ff, 0x5bcb0c, 0xffffff, 0x9b5de5];
      for (let i = 0; i < 14; i++) { const a = hash(i * 4.3) * PI * 2, r = 0.55 + hash(i * 2.1) * 0.15; const sp = add(cyl(0.03, 0.03, 0.12, 6), M("paint", cols[i % 5]), Math.cos(a) * r, -0.05, Math.sin(a) * r); sp.rotation.set(hash(i) * 3, 0, hash(i * 9) * 3); }
      eyes(0.2, -0.55, 0.66, 0.07); smile(0.1, 0.025, 0, -0.68, 0.64, M("dark", 0));
      anim.push(t => { fig.rotation.y = Math.sin(t * 1.2) * 0.35; });
    } else if (shape === "icecream") {
      add(faceted(new T.ConeGeometry(0.5, 1.3, 12).rotateX(PI)), M("accent", 0xe0a060), 0, -0.55, 0);
      add(sph(0.5), M("main", 0xff9ec4), 0, 0.2, 0);
      for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; add(sph(0.12, 1, 1.4, 1), M("main", 0xff9ec4), Math.cos(a) * 0.45, -0.05, Math.sin(a) * 0.45); }
      add(sph(0.4), M("paint", 0x7ee8c5), 0, 0.68, 0); add(sph(0.12), M("paint", 0xff3355), 0, 1.1, 0);
      eyes(0.17, 0.25, 0.46, 0.065); smile(0.1, 0.025, 0, 0.12, 0.48, M("dark", 0)); cheeks(0.3, 0.1, 0.4);
      anim.push(t => { fig.rotation.z = Math.sin(t * 2) * 0.08; });
    } else if (shape === "cloud") {
      const cm = M("main", 0xeef6ff);
      for (const [x, y, r] of [[-0.6, -0.1, 0.48], [0, 0.18, 0.65], [0.6, -0.1, 0.48]]) add(sph(r), cm, x, y, 0);
      add(sph(0.5, 1.8, 0.7, 1), cm, 0, -0.28, 0.05);
      eyes(0.2, 0.05, 0.62, 0.08); smile(0.12, 0.03, 0, -0.1, 0.63, M("dark", 0)); cheeks(0.42, -0.08, 0.55);
      const drops = [-0.5, 0, 0.5].map(x => { const d = sub(x, -0.7, 0.1); add(sph(0.1, 1, 1.2, 1), M("paint", 0x4fb8ff), 0, 0, 0, d); add(new T.ConeGeometry(0.085, 0.16, 16), M("paint", 0x4fb8ff), 0, 0.12, 0, d); return d; });
      anim.push(t => drops.forEach((d, i) => { const u = (t * 0.7 + i * 0.33) % 1; d.position.y = -0.65 - u * 0.55; d.scale.setScalar(1 - u * 0.6); }));
    } else if (shape === "flower") {
      const head = sub(0, 0.3, 0);
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + PI / 2; add(sph(0.36, 1, 1, 0.4), M("main", 0xff8ad8), Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0, head); }
      add(sph(0.34, 1, 1, 0.6), M("accent", 0xffd23d), 0, 0, 0.1, head);
      eyes(0.12, 0.05, 0.3, 0.06, false, head); smile(0.09, 0.022, 0, -0.07, 0.31, M("dark", 0), PI, head);
      add(tube([[0, -0.2, -0.05], [0.1, -0.7, 0], [0, -1.1, 0]], 0.07, 24), M("paint", 0x4cc35a));
      const lf = add(sph(0.22, 1.8, 0.6, 0.4), M("paint", 0x4cc35a), 0.3, -0.75, 0); lf.rotation.z = 0.5;
      anim.push(t => { head.rotation.z = t * 0.4; fig.rotation.z = Math.sin(t * 1.5) * 0.08; });
    } else if (shape === "balloon") {
      add(sph(0.68, 1, 1.2, 1), M("main", 0xff4757), 0, 0.3, 0);
      add(new T.ConeGeometry(0.11, 0.16, 16), M("main", 0xff4757), 0, -0.55, 0);
      add(tube([[0, -0.6, 0], [0.12, -0.8, 0.02], [-0.06, -1.0, 0], [0.08, -1.15, 0]], 0.018, 40), M("light", 0));
      add(sph(0.12, 0.6, 1.1, 0.4), M("light", 0), -0.28, 0.62, 0.55);
      eyes(0.2, 0.3, 0.64, 0.07); smile(0.12, 0.028, 0, 0.12, 0.65, M("dark", 0));
      anim.push(t => { fig.rotation.z = Math.sin(t * 1.5) * 0.12; });
    } else if (shape === "duck") {
      const ym = M("main", 0xffd23d);
      add(sph(0.7, 1.2, 0.9, 1), ym, 0, -0.5, 0); add(sph(0.5), ym, 0.05, 0.32, 0.15);
      add(sph(0.22, 1.3, 0.45, 1), M("accent", 0xff8c1a), 0.08, 0.22, 0.64);
      eyes(0.18, 0.45, 0.55, 0.07, false, fig, 0.05); cheeks(0.36, 0.25, 0.5);
      const tuft = add(new T.ConeGeometry(0.1, 0.3, 12), ym, 0.05, 0.9, 0.1); tuft.rotation.z = -0.3;
      for (const sx of [-1, 1]) { const w = add(sph(0.3, 0.55, 1, 1), ym, sx * 0.8, -0.4, 0); anim.push(t => { w.rotation.z = sx * (0.3 + Math.abs(Math.sin(t * 5)) * 0.35); }); }
      anim.push(t => { fig.rotation.z = Math.sin(t * 4) * 0.07; });
    } else if (shape === "bomb") {
      add(sph(0.85), M("main", 0x2f3542), 0, -0.2, 0);
      const cp = add(cyl(0.25, 0.25, 0.25), M("accent", 0x7f8c99), 0.3, 0.68, 0); cp.rotation.z = -0.4;
      add(tube([[0.38, 0.8, 0], [0.55, 1.05, 0], [0.78, 1.0, 0]], 0.04, 20), M("paint", 0xd9b38c));
      const spark = add(sph(0.1), M("glow", 0xffd23d), 0.8, 1.0, 0), rays = [];
      for (let i = 0; i < 6; i++) { const r = add(new T.BoxGeometry(0.03, 0.18, 0.03), M("glow", 0xffa21f), 0.8, 1.0, 0); r.rotation.z = i / 6 * PI * 2; rays.push(r); }
      eyes(0.25, -0.05, 0.72, 0.09, true); smile(0.14, 0.03, 0, -0.38, 0.76, M("dark", 0));
      add(sph(0.14, 0.7, 1, 0.4), M("light", 0), -0.42, 0.2, 0.62);
      anim.push(t => { const k = 0.8 + Math.abs(Math.sin(t * 13)) * 0.6; spark.scale.setScalar(k); rays.forEach((r, i) => { r.scale.y = 0.6 + Math.abs(Math.sin(t * 11 + i)) * 1.4; }); });
    } else if (shape === "magnet") {
      const U = sub(0, 0.15, 0);
      add(new T.TorusGeometry(0.55, 0.25, 24, 48, PI), M("main", 0xff4040), 0, 0, 0, U);
      for (const sx of [-1, 1]) { add(cyl(0.25, 0.25, 0.6), M("main", 0xff4040), sx * 0.55, -0.3, 0, U); add(cyl(0.255, 0.255, 0.32), M("accent", 0xdfe6ee), sx * 0.55, -0.76, 0, U); }
      eyes(0.18, 0.6, 0.24, 0.06, false, U); smile(0.08, 0.02, 0, 0.5, 0.25, M("dark", 0), PI, U);
      const zap = []; for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) { const z = add(new T.BoxGeometry(0.04, 0.2, 0.04), M("glow", 0x6fe3ff), sx * (0.55 + (k ? 0.18 : -0.18)), -1.15, 0, U); z.rotation.z = k ? 0.5 : -0.5; zap.push(z); }
      anim.push(t => { U.rotation.z = Math.sin(t * 1.5) * 0.15; zap.forEach((z, i) => { z.visible = (Math.floor(t * 8) + i) % 2 === 0; }); });
    } else if (shape === "bulb") {
      const B = sub(0, -0.15, 0);
      add(lathe([[0, -0.35], [0.3, -0.35], [0.32, -0.15], [0.55, 0.25], [0.68, 0.65], [0.62, 1.0], [0.35, 1.22], [0, 1.27]]), M("main", 0xffe066), 0, 0, 0, B);
      for (let i = 0; i < 3; i++) add(new T.TorusGeometry(0.32, 0.07, 12, 32).rotateX(PI / 2), M("accent", 0x9aa5b1), 0, -0.45 - i * 0.14, 0, B);
      add(new T.ConeGeometry(0.2, 0.2, 24).rotateX(PI), M("dark", 0), 0, -0.85, 0, B);
      eyes(0.2, 0.55, 0.64, 0.08, false, B); smile(0.12, 0.03, 0, 0.38, 0.66, M("dark", 0), PI, B); cheeks(0.42, 0.4, 0.58, B);
      const rays = []; for (let i = 0; i < 5; i++) { const a = PI / 2 + (i - 2) * 0.45; const r = add(extrude(rr(0.07, 0.3, 0.03), 0.04, 0.02), M("glow", 0xfff3a0), Math.cos(a) * 1.0, 0.55 + Math.sin(a) * 1.0, 0, B); r.rotation.z = a - PI / 2; rays.push(r); }
      anim.push(t => rays.forEach((r, i) => r.scale.setScalar(0.7 + Math.abs(Math.sin(t * 3 + i * 0.6)) * 0.5)));
    } else {   // star
      add(extrude(this.starShape(1.15, 0.5, 5), 0.38, 0.18), M("main", 0xffd23d));
      for (const sx of [-1, 1]) add(sph(0.1, 0.8, 1.3, 0.5), M("dark", 0), sx * 0.22, 0.08, 0.5);
      smile(0.17, 0.04, 0, -0.12, 0.5, M("dark", 0));
      anim.push(t => { fig.rotation.y = Math.sin(t * 1.3) * 0.5; });
    }
    fig.position.y = 1.65;
    // display stand with a name plate: three styles, colored to match the finish
    const stand = sticker.stand || "box";
    const baseMat = finish === "holo" || finish === "crystal" ? glass : finish === "candy" || finish === "glitter" ? candy(sticker.standColor || 0x4fb8ff, { roughness: 0.3 })
      : finish === "rose" ? pearl : onyx;
    const trimMat = metal ? trim : gold;
    const nameTex = this.nameTexture(sticker);
    const plateMat = new T.MeshPhysicalMaterial({ map: nameTex, emissiveMap: nameTex, emissive: 0xffffff, emissiveIntensity: 0.45, metalness: 0.35, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 });
    if (stand === "round") {
      add(cyl(1.02, 1.02, 0.5, 64), baseMat, 0, 0.25, 0, g);
      add(new T.TorusGeometry(1.02, 0.04, 10, 64).rotateX(PI / 2), trimMat, 0, 0.5, 0, g); add(new T.TorusGeometry(1.02, 0.04, 10, 64).rotateX(PI / 2), trimMat, 0, 0.0, 0, g);
      if (finish === "holo") add(cyl(0.8, 0.8, 0.32, 48), holo, 0, 0.25, 0, g);
      add(new T.CylinderGeometry(1.035, 1.035, 0.36, 48, 1, true, -0.68, 1.36), plateMat, 0, 0.25, 0, g);
      add(cyl(0.66, 0.74, 0.12, 48), trimMat, 0, 0.56, 0, g);
    } else if (stand === "steps") {
      add(new T.BoxGeometry(2.2, 0.4, 1.5), baseMat, 0, 0.2, 0, g);
      add(new T.BoxGeometry(1.5, 0.18, 1.0), baseMat, 0, 0.49, 0, g);
      add(new T.BoxGeometry(1.56, 0.04, 1.06), trimMat, 0, 0.4, 0, g);
      if (finish === "holo") add(new T.BoxGeometry(1.8, 0.24, 1.1), holo, 0, 0.2, 0, g);
      add(new T.PlaneGeometry(1.7, 0.32), plateMat, 0, 0.2, 0.752, g);
      add(cyl(0.58, 0.64, 0.1, 48), trimMat, 0, 0.63, 0, g);
    } else {
      add(new T.BoxGeometry(2.1, 0.5, 1.4), baseMat, 0, 0.25, 0, g);
      if (finish === "holo") add(new T.BoxGeometry(1.7, 0.32, 1.0), holo, 0, 0.25, 0, g);
      add(new T.PlaneGeometry(1.6, 0.4), plateMat, 0, 0.26, 0.711, g);
      add(cyl(0.66, 0.74, 0.12, 48), trimMat, 0, 0.56, 0, g);
    }
    if (finish === "neon") {   // glowing strip around the bottom of the stand
      const nc = { invader: 0xff3dd5, alien: 0x7dff7a, note: 0xb876ff, bulb: 0xffe066 }[shape] || 0x4fe3ff, strip = M("glow", nc);
      if (stand === "round") add(new T.TorusGeometry(1.03, 0.035, 8, 64).rotateX(PI / 2), strip, 0, 0.06, 0, g);
      else { const w = stand === "steps" ? 2.2 : 2.1, d = stand === "steps" ? 1.5 : 1.4; add(new T.BoxGeometry(w + 0.02, 0.05, d + 0.02), strip, 0, 0.05, 0, g); }
    }
    if (finish === "holo" || finish === "glitter") {
      const N = finish === "holo" ? 70 : 45, sg = new T.BufferGeometry(), pos = new Float32Array(N * 3); sg.setAttribute("position", new T.BufferAttribute(pos, 3));
      const sparkles = new T.Points(sg, new T.PointsMaterial({ color: finish === "holo" ? 0xfff3b0 : 0xffc2f0, size: 0.07, transparent: true, opacity: 0.9, blending: T.AdditiveBlending, depthWrite: false }));
      g.add(sparkles);
      anim.push(t => {
        for (let i = 0; i < N; i++) { const a = hash(i) * 6.28 + t * (0.3 + hash(i * 2.7) * 0.5), r = 1.25 + hash(i * 5.1) * 0.6, y = ((hash(i * 3.3) * 3.2 + t * 0.25) % 3.2) + 0.5;
          pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = y; pos[i * 3 + 2] = Math.sin(a) * r; }
        sg.attributes.position.needsUpdate = true; sparkles.material.size = 0.06 + Math.abs(Math.sin(t * 3)) * 0.03;
      });
    }
    anim.push(t => { holo.uniforms.time.value = t; fig.position.y = 1.65 + Math.sin(t * 1.8) * 0.06; });
    // holographic foil over everything: rainbow that sweeps with the angle, a bright sheen streak, and glitter that flashes
    const foil = this.foilMaterial({ candy: 0.18, glitter: 0.45, neon: 0.2, gold: 0.35, silver: 0.4, rose: 0.35, crystal: 0.5, holo: 0.9 }[finish] || 0.3);
    const parts = []; g.traverse(o => { if (o.isMesh && !(o.material && o.material.map) && !(o.material && o.material.isMeshBasicMaterial)) parts.push(o); });
    for (const o of parts) {
      const layer = o.isInstancedMesh ? new T.InstancedMesh(o.geometry, foil, o.count) : new T.Mesh(o.geometry, foil);
      if (o.isInstancedMesh) layer.instanceMatrix = o.instanceMatrix;
      layer.renderOrder = 2; o.add(layer);
    }
    anim.push(t => { foil.uniforms.time.value = t; });
    g.position.y = -1.55;
    return { group: g, update: t => anim.forEach(u => u(t)) };
  },
  /** additive "foil card" layer: everything depends on the viewing angle, so turning the prize makes it shimmer */
  foilMaterial(strength) {
    const T = THREE;
    return new T.ShaderMaterial({
      uniforms: { time: { value: 0 }, strength: { value: strength } },
      // add light only and leave the canvas see-through as it was: writing alpha here turned crystal parts black
      transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4,
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          vec4 lp = vec4(position, 1.0); vec3 ln = normal;
          #ifdef USE_INSTANCING
            lp = instanceMatrix * lp; ln = mat3(instanceMatrix) * ln;
          #endif
          vec4 wp = modelMatrix * lp;
          vN = normalize(mat3(modelMatrix) * ln); vV = normalize(cameraPosition - wp.xyz); vP = lp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `uniform float time; uniform float strength; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        vec3 hsv(float h, float s, float v) { vec3 k = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); return v * mix(vec3(1.0), k, s); }
        float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        void main() {
          vec3 n = normalize(vN), v = normalize(vV), r = reflect(-v, n);
          float fres = pow(1.0 - max(dot(n, v), 0.0), 1.5);
          // rainbow foil: the hue follows where the reflection points, so tilting sweeps the colors across the surface
          // diagonal rainbow bands across the surface; they slide as the reflection angle changes
          float phase = dot(vP, vec3(0.35, 0.55, 0.2)) * 1.8 + r.x * 1.5 + r.y * 1.1;
          float stripe = pow(0.5 + 0.5 * sin(phase * 6.2831), 3.0);
          vec3 rainbow = hsv(fract(phase * 0.5 + time * 0.02), 0.9, 1.0);
          float foil = stripe * (0.35 + 0.6 * fres) + 0.25 * fres;
          // a bright sheen streak that slides over the surface as it turns
          float band = pow(max(dot(r, normalize(vec3(0.55, 0.35, 0.75))), 0.0), 36.0) * 1.3;
          // glitter: tiny flecks, each tilted a little differently, flash when they catch the light
          vec3 cell = floor(vP * 16.0); float rnd = hash(cell);
          vec3 tilt = vec3(hash(cell + 1.3), hash(cell + 2.7), hash(cell + 4.1)) - 0.5;
          float glit = step(0.55, rnd) * pow(max(dot(reflect(-v, normalize(n + tilt * 1.3)), normalize(vec3(0.2, 0.6, 0.8))), 0.0), 50.0) * 3.0;
          vec3 col = (rainbow * foil + vec3(1.0) * band + vec3(1.0, 0.96, 0.88) * glit) * strength;
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
  },
  starShape(r1, r2, n) {
    const s2 = new THREE.Shape();
    for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? r2 : r1; i ? s2.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s2.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    s2.closePath(); return s2;
  },
};
/** swap a canvas for a brand-new copy, so a new 3D renderer never inherits an old one's state */
function freshCanvas(old) { const c = old.cloneNode(false); c.hidden = old.hidden; old.replaceWith(c); return c; }
/** an interactive trophy on a canvas: drag to spin it, it keeps turning slowly on its own */
class TrophyViewer {
  constructor(canvas) {
    const T = THREE;
    this.canvas = canvas;
    this.renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputEncoding = T.sRGBEncoding; this.renderer.toneMapping = T.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.3;
    this.scene = new T.Scene(); this.scene.environment = Trophy3D.makeEnv(this.renderer);
    this.camera = new T.PerspectiveCamera(32, 1, 0.1, 50); this.camera.position.set(0, 0.5, 9.2); this.camera.lookAt(0, 0.1, 0);
    this.scene.add(new T.AmbientLight(0xffffff, 0.25));
    this.glints = [0xffffff, 0xffe3a8, 0xbfe8ff].map((c, i) => { const l = new T.PointLight(c, 1.1, 20); this.scene.add(l); return l; });
    this.yaw = -0.5; this.pitch = 0.08; this.vel = 0.6; this.dragging = false; this.lastTouch = -10; this.pop = 0;
    this.bindPointer(canvas);
  }
  bindPointer(el) {
    let lx = 0, ly = 0, lt = 0;
    this.onDown = e => { this.dragging = true; lx = e.clientX; ly = e.clientY; lt = performance.now(); this.vel = 0; try { el.setPointerCapture(e.pointerId); } catch (err) {} e.preventDefault(); };
    this.onMove = e => {
      if (!this.dragging) return; e.preventDefault();
      const now = performance.now(), dx = e.clientX - lx, dy = e.clientY - ly, dt = Math.max(now - lt, 1) / 1000;
      this.yaw += dx * 0.012; this.pitch = Math.max(-0.5, Math.min(0.6, this.pitch + dy * 0.006));
      this.vel = this.vel * 0.4 + (dx * 0.012 / dt) * 0.6; lx = e.clientX; ly = e.clientY; lt = now;
      if (Math.abs(dx) > 6) buzz(4);
    };
    this.onUp = () => { if (!this.dragging) return; this.dragging = false; this.lastTouch = performance.now() / 1000; if (performance.now() - lt > 120) this.vel = 0; this.vel = Math.max(-14, Math.min(14, this.vel)); };
    el.addEventListener("pointerdown", this.onDown); el.addEventListener("pointermove", this.onMove);
    el.addEventListener("pointerup", this.onUp); el.addEventListener("pointercancel", this.onUp);
  }
  show(sticker) {
    if (this.trophy) { this.scene.remove(this.trophy.group); this.disposeGroup(this.trophy.group); }
    this.trophy = Trophy3D.build(sticker); this.scene.add(this.trophy.group); this.pop = 0;
  }
  render(t) {
    if (!this.trophy) return;
    const c = this.canvas, w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    if (this.w !== w || this.h !== h) {
      this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.w = w; this.h = h;
      // move the camera so the prize (about 3.9 tall and 3.2 wide with its base) fills the view without getting cut off
      const k = 2 * Math.tan(this.camera.fov * Math.PI / 360), fill = 0.92;
      const dist = Math.max(3.9 / (k * fill), 3.2 / (k * this.camera.aspect * fill));
      this.camera.position.set(0, 0.45, dist); this.camera.lookAt(0, 0.25, 0);
    }
    const dt = Math.min(t - (this.lt || t), 0.05); this.lt = t;
    if (!this.dragging) {
      this.yaw += this.vel * dt;
      const idle = 0.55, k = Math.min(dt * 1.5, 1);
      this.vel += (idle - this.vel) * k * (t - this.lastTouch > 1.2 ? 1 : 0.25);
      this.pitch += (0.08 - this.pitch) * Math.min(dt * 1.5, 1);
    }
    this.pop = Math.min(this.pop + dt * 1.8, 1);
    const s = this.pop < 1 ? 1 - Math.pow(1 - this.pop, 3) * Math.cos(this.pop * 9) : 1;
    this.trophy.group.scale.setScalar(Math.max(s, 0.01));
    this.trophy.group.rotation.set(this.pitch, this.yaw, 0);
    this.trophy.update(t);
    this.glints.forEach((l, i) => { const a = t * (0.7 + i * 0.35) + i * 2.1; l.position.set(Math.cos(a) * 5, 2.5 + Math.sin(a * 1.3) * 2, Math.sin(a) * 5 + 3); });
    this.renderer.render(this.scene, this.camera);
  }
  disposeGroup(g) { g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); }
  destroy() {
    const el = this.canvas;
    el.removeEventListener("pointerdown", this.onDown); el.removeEventListener("pointermove", this.onMove);
    el.removeEventListener("pointerup", this.onUp); el.removeEventListener("pointercancel", this.onUp);
    if (this.trophy) this.disposeGroup(this.trophy.group);
    if (this.scene.environment) this.scene.environment.dispose();
    this.renderer.dispose(); try { this.renderer.forceContextLoss(); } catch (e) {} this.trophy = null;
  }
}
/** still pictures of trophies for the trophy case grid, rendered once and cached */
const TrophyThumbs = {
  cache: {}, icons: {}, queue: [], busy: false, renderer: null,
  /** get the prize wheel's pictures ready: just the figure, up close, with a white sticker edge */
  prepareIcons(stickers) {
    if (!Trophy3D.available()) return;
    for (const st of new Set(stickers)) if (!this.icons[st.id]) this.queue.push([st, null]);
    if (!this.busy) this.pump();
  },
  makeIcon(src) {
    const c = document.createElement("canvas"), n = 240; c.width = c.height = n;
    const x = c.getContext("2d"), edge = document.createElement("canvas"); edge.width = edge.height = n;
    const ex = edge.getContext("2d");
    for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; ex.drawImage(src, 8 + Math.cos(a) * 6, 8 + Math.sin(a) * 6, n - 16, n - 16); }
    ex.globalCompositeOperation = "source-in"; ex.fillStyle = "#fff"; ex.fillRect(0, 0, n, n);
    x.drawImage(edge, 0, 5); x.globalCompositeOperation = "source-in"; x.fillStyle = "rgba(0,0,0,0.3)"; x.fillRect(0, 0, n, n);
    x.globalCompositeOperation = "source-over"; x.drawImage(edge, 0, 0); x.drawImage(src, 8, 8, n - 16, n - 16);
    return c;
  },
  get(sticker, cb) {
    if (this.cache[sticker.id]) { cb(this.cache[sticker.id]); return; }
    this.queue.push([sticker, cb]); if (!this.busy) this.pump();
  },
  pump() {
    const job = this.queue.shift(); if (!job) { this.busy = false; return; }
    this.busy = true;
    setTimeout(() => {
      try {
        const T = THREE;
        if (!this.renderer) {
          const c = document.createElement("canvas"); c.width = c.height = 240;
          this.renderer = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true });
          this.renderer.setSize(240, 240, false); this.renderer.outputEncoding = T.sRGBEncoding; this.renderer.toneMapping = T.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.3;
          this.scene = new T.Scene(); this.scene.environment = Trophy3D.makeEnv(this.renderer);
          this.scene.add(new T.AmbientLight(0xffffff, 0.3)); const l = new T.PointLight(0xffffff, 1.2, 20); l.position.set(3, 4, 6); this.scene.add(l);
          this.camera = new T.PerspectiveCamera(32, 1, 0.1, 50); this.camera.position.set(0, 0.6, 9.4); this.camera.lookAt(0, 0.1, 0);
        }
        const [sticker, cb] = job, tr = Trophy3D.build(sticker);
        const icon = !cb;
        tr.group.rotation.set(0.1, icon ? -0.25 : -0.45, 0); tr.update(1.3); this.scene.add(tr.group);
        if (icon) tr.group.children.forEach((o, i) => { o.visible = i === 0; });      // the figure without its stand
        this.camera.zoom = icon ? 1.5 : 1; this.camera.updateProjectionMatrix();
        this.renderer.render(this.scene, this.camera);
        if (icon) this.icons[sticker.id] = this.makeIcon(this.renderer.domElement);
        const url = icon ? null : this.renderer.domElement.toDataURL("image/png");
        this.scene.remove(tr.group); TrophyViewer.prototype.disposeGroup(tr.group);
        if (!icon) { this.cache[sticker.id] = url; cb(url); }
      } catch (e) { /* no 3D: keep the flat badge */ }
      this.pump();
    }, 0);
  },
};

// ============================================================ brushing session
class Session {
  constructor(theme, duration) {
    this.theme = theme; this.duration = duration; this.elapsed = 0; this.zone = 0; this.paused = false; this.finished = false;
    this.countdown = null; this.cheered = new Set(); this.cheers = theme.timer === "tiles" ? ["cheer1", "cheer3", "cheer2"] : shuffle(["cheer1", "cheer2", "cheer3"]);   // the nose shows up late
    this.seed = Math.floor(Math.random() * 1e9) + 1;
    this.pet = variants.current(theme) || "cat";
  }
  get zoneLength() { return this.duration / 8; }
  get progress() { return Math.min(this.elapsed / this.duration, 1); }
  get remaining() { return Math.max(this.duration - this.elapsed, 0); }
  get zoneProgress() { return Math.min(Math.max((this.elapsed - this.zone * this.zoneLength) / this.zoneLength, 0), 1); }
  start() {
    const zl = this.zoneLength, A = AudioEngine;
    A.rate = zl < 5 ? 1.3 : (zl < 9 ? 1.1 : 1);
    A.startMusic(this.theme.id); A.play("whoosh");
    if (zl >= 9) A.say(this.theme.id, "intro");
    A.say(this.theme.id, ZONES[0].key);
  }
  update(dt) {
    if (this.paused || this.finished) return;
    this.elapsed += Math.min(dt, 0.5);
    const A = AudioEngine, zl = this.zoneLength;
    const nz = Math.min(Math.floor(this.elapsed / zl), 7);
    if (nz !== this.zone) {
      this.zone = nz; A.playQuiet("zone", 0.3); buzz(15); UI.onZone();
      zl < 9 ? A.sayNow(this.theme.id, ZONES[nz].key) : A.say(this.theme.id, ZONES[nz].key);
    }
    const into = this.elapsed - this.zone * zl;
    if (zl >= 10 && into > zl * 0.6 && this.zone % 2 === 1 && !this.cheered.has(this.zone) && !A.speaking && this.remaining > 8) {
      this.cheered.add(this.zone); const line = this.cheers.shift(); this.cheers.push(line); A.say(this.theme.id, line);
    }
    const left = Math.ceil(this.remaining);
    if (left <= 5 && left >= 1) { if (this.countdown !== left) { this.countdown = left; A.play("beep"); buzz(10); UI.showCount(left); } }
    else this.countdown = null;
    if (this.elapsed >= this.duration) {
      this.elapsed = this.duration; this.finished = true; this.countdown = null;
      A.play("beep_final"); A.stopMusic(0.3); A.stopVoice(); A.rate = 1;
      UI.finish();
    }
  }
  stop() { this.finished = true; AudioEngine.rate = 1; AudioEngine.stopVoice(); AudioEngine.stopMusic(); }
}

// ============================================================ split-flap clock
/** an old train-station style clock: each changed digit's top half flips down to show the next number */
const FlapClock = {
  el: null, cards: [], prev: null,
  build(el) {
    this.el = el; this.prev = null; el.innerHTML = "";
    this.cards = [];
    for (let i = 0; i < 3; i++) {       // minute : tens of seconds, seconds
      if (i === 1) { const c = document.createElement("div"); c.className = "flap-colon"; c.innerHTML = "<i></i><i></i>"; el.appendChild(c); }
      const d = document.createElement("div"); d.className = "flap";
      d.innerHTML = '<div class="half top"><span></span></div><div class="half bottom"><span></span></div>';
      el.appendChild(d); this.cards.push(d);
    }
  },
  /** text like "1:05"; "hurry" turns the digits red */
  set(text, hurry, instant) {
    if (!this.el) return;
    this.el.classList.toggle("hurry", !!hurry);
    const [m, sec] = text.split(":"), digits = [String(m).slice(-1), sec[0], sec[1]];
    const old = this.prev;
    if (old && old.join("|") === digits.join("|")) return;
    this.cards.forEach((card, i) => {
      const was = old ? old[i] : null, now = digits[i];
      if (was === now) return;
      const top = card.querySelector(".top span"), bottom = card.querySelector(".bottom span");
      card.querySelectorAll(".flip").forEach(f => f.remove());
      if (instant || was == null) { top.textContent = now; bottom.textContent = now; return; }
      // new digit appears behind the top half; old digit's top flips down, then the new bottom half swings into place
      top.textContent = now;
      const ft = document.createElement("div"); ft.className = "half top flip flip-top"; ft.innerHTML = `<span>${was}</span>`;
      const fb = document.createElement("div"); fb.className = "half bottom flip flip-bottom"; fb.innerHTML = `<span>${now}</span>`;
      card.appendChild(ft); card.appendChild(fb);
      setTimeout(() => { bottom.textContent = now; ft.remove(); fb.remove(); }, 560);
    });
    this.prev = digits.slice();
  },
};

// ============================================================ screens
const $ = id => document.getElementById(id);
const UI = {
  screen: "home", session: null, finale: null, wakeLock: null,
  get theme() { return this.session ? this.session.theme : themeById(settings.themeId); },
  setThemeVars(th) {
    const r = document.documentElement.style;
    r.setProperty("--primary", th.primary); r.setProperty("--primary-lip", th.lip); r.setProperty("--primary-light", th.light); r.setProperty("--button-text", th.text);
  },
  show(name) { for (const s of ["home", "brush", "finale"]) $(s).hidden = s !== name; this.screen = name; },

  // ---------- home
  buildHome() {
    const th = themeById(settings.themeId);
    this.setThemeVars(th);
    $("tagline").textContent = this.tagline(th);
    $("streak").textContent = "🔥 " + rewards.streak;
    $("bookCount").textContent = rewards.collected + "/" + rewards.total;
    $("musicBtn").classList.toggle("off", !settings.music);
    $("voiceBtn").classList.toggle("off", !settings.voice);
    const box = $("themes");
    if (!box.children.length) {
      for (const t of THEMES) {
        const b = document.createElement("button"); b.className = "tile"; b.dataset.id = t.id;
        b.style.background = `linear-gradient(${t.bg[0]}, ${t.bg[1]})`;
        b.innerHTML = `<canvas></canvas><span>${t.name}</span>`;
        b.style.setProperty("--primary", t.primary); b.style.setProperty("--primary-lip", t.lip);
        b.addEventListener("click", () => this.pickTheme(t));
        box.appendChild(b);
      }
      const durs = $("durations");
      for (const [label, sec] of [["30 sec", 30], ["1 min", 60], ["90 sec", 90]]) {
        const c = document.createElement("button"); c.className = "chip"; c.textContent = label; c.dataset.sec = sec;
        c.addEventListener("click", () => { AudioEngine.unlock(); AudioEngine.play("tap"); settings.duration = sec; store.set("duration", sec); this.buildHome(); });
        durs.appendChild(c);
      }
    }
    for (const b of box.children) b.classList.toggle("sel", b.dataset.id === th.id);
    for (const c of $("durations").children) c.classList.toggle("sel", +c.dataset.sec === settings.duration);
    AudioEngine.loadTheme(th.id);
  },
  tagline(th) {
    const list = variants.list(th);
    if (th.mystery) return th.id === "ocean" ? "Guess the sea creature hiding in the sand!" : "Guess the animal hiding in the sand!";
    if (th.timer === "sandJar" && list.length > 1) return `Fill the ${VARIANT_NAMES[variants.current(th)].toLowerCase()} jar with rainbow sand!`;
    if (th.timer === "tiles") return `Flip the tiles to find secret pet #${variants.index(th) + 1}!`;
    if (th.timer === "coloring") return "Which dinosaur will you color in?";
    return th.tagline;
  },
  pickTheme(t) {
    AudioEngine.unlock();
    if (t.id === settings.themeId) {
      // tap again: switch to the next jar animal / hidden picture
      if (variants.list(t).length > 1) {
        variants.advance(t); AudioEngine.play("tap"); buzz(8);
        $("tagline").classList.remove("pop"); void $("tagline").offsetWidth; $("tagline").classList.add("pop");
        this.buildHome();
      }
      return;
    }
    settings.themeId = t.id; store.set("theme", t.id);
    variants.advance(t);          // a new jar animal / hidden picture every time this theme is picked
    AudioEngine.play("tap"); buzz(8);
    $("tagline").classList.remove("pop"); void $("tagline").offsetWidth; $("tagline").classList.add("pop");
    this.buildHome();
    AudioEngine.loadTheme(t.id).then(() => { if (settings.themeId === t.id && this.screen === "home") AudioEngine.sayNow(t.id, "intro"); });
  },

  // ---------- brushing
  async start() {
    AudioEngine.unlock();
    const th = themeById(settings.themeId), btn = $("startBtn");
    btn.disabled = true; btn.textContent = "Loading…";
    await Promise.race([AudioEngine.loadTheme(th.id), new Promise(r => setTimeout(r, 4000))]);
    btn.disabled = false; btn.textContent = "Start brushing";
    AudioEngine.stopVoice(); AudioEngine.play("sparkle");
    this.session = new Session(th, settings.duration);
    const pb = $("pauseBtn"); pb.textContent = "Pause"; pb.classList.add("outline");
    variants.advance(th);         // next time (after finishing or quitting) it's a different one
    mouthState.bx = null;
    const segs = $("segs"); segs.innerHTML = ZONES.map(() => '<div class="seg"><i></i></div>').join("");
    $("bubbleRow").classList.add("side");
    // the rocket cockpit gets the whole top of the screen; the narrator still reads each instruction
    $("bubbleRow").hidden = false; $("sideMascot").hidden = false; $("zoneBubble").hidden = true;
    FlapClock.build($("flapClock")); FlapClock.set(Math.floor(settings.duration / 60) + ":" + String(settings.duration % 60).padStart(2, "0"), false, true);
    $("zoneBubble").className = "bubble " + (th.timer === "ring" ? "tail-down" : "tail-left");
    this.onZone(true);
    this.show("brush");
    this.requestWake();
    this.session.start();
  },
  onZone(first) {
    const s = this.session, z = ZONES[s.zone], b = $("zoneBubble");
    b.innerHTML = `<span class="sym">${z.sym}</span>${z.title}`;
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    if (!first) { const r = $("timerWrap").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * 0.3, [s.theme.primary, s.theme.light, "#fff"], false); }
  },
  showCount(n) { $("countdown").innerHTML = `<span>${n}</span>`; },
  pause() {
    const s = this.session; if (!s || s.finished) return;
    AudioEngine.play("tap"); s.paused = true; AudioEngine.stopVoice(); AudioEngine.pauseAll();
    $("pauseText").textContent = `Your teeth are ${Math.round(s.progress * 100)}% sparkly.`;
    $("pauseSheet").hidden = false;
  },
  resume() { AudioEngine.resumeAll(); AudioEngine.play("tap"); $("pauseSheet").hidden = true; if (this.session) this.session.paused = false; },
  quit() {
    AudioEngine.resumeAll(); $("pauseSheet").hidden = true;
    if (this.session) this.session.stop(); this.session = null; $("countdown").innerHTML = "";
    this.releaseWake(); this.show("home"); this.buildHome();
  },
  async requestWake() { try { if (navigator.wakeLock) this.wakeLock = await navigator.wakeLock.request("screen"); } catch (e) { this.wakeLock = null; } },
  releaseWake() { try { this.wakeLock && this.wakeLock.release(); } catch (e) {} this.wakeLock = null; },

  // ---------- finale
  /** time's up: celebrate right on the brushing screen so kids can see what they made, then go to the prize wheel */
  finish() {
    const s = this.session, th = s.theme;
    this.releaseWake();
    rewards.brushed();
    $("countdown").innerHTML = "";
    const f = this.finale = { phase: "done", t0: performance.now() / 1000, sticker: null, isNew: false };
    const A = AudioEngine;
    A.play("boom", 0.7); buzz([30, 40, 60]);
    this.flash();
    const b = $("zoneBubble"); b.innerHTML = '<span class="sym">🎉</span>All done!'; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    const pb = $("pauseBtn"); pb.textContent = "Spin the prize wheel"; pb.classList.remove("outline");
    const r = $("timerWrap").getBoundingClientRect(), cx = r.left + r.width / 2;
    burst(cx, r.top + r.height * 0.4, [...th.shapes, th.primary, P.pink, P.green, P.yellow], true);
    const at = (sec, fn) => setTimeout(() => { if (this.finale === f && f.phase === "done") fn(); }, sec * 1000);
    at(0.6, () => { A.play("fanfare", 0.8); A.sayNow(th.id, "finale"); burst(innerWidth * 0.15, innerHeight * 0.2, [P.yellow, "#fff"], true, true); burst(innerWidth * 0.85, innerHeight * 0.18, [th.primary, "#fff"], true, true); });
    at(1.6, () => { A.play("sparkle"); burst(innerWidth * 0.5, innerHeight * 0.12, [th.light, "#fff"], true, true); });
    at(2.2, () => { burst(innerWidth * 0.25, innerHeight * 0.35, [P.pink, P.yellow, "#fff"], true, true); burst(innerWidth * 0.75, innerHeight * 0.3, [P.green, P.blue, "#fff"], true, true); });
    at(0.9, () => this.pickPrizes(f, th));
    at(3.2, () => this.toWheel());
  },
  /** choose what's on the wheel, and start drawing the pictures while everyone is celebrating */
  pickPrizes(f, th) {
    // every space on the wheel is a real prize you don't have yet: this theme's trophies first, then other themes'.
    const reg = rewards.missing(th, false), leg = rewards.missing(th, true);
    const trophies = [...reg.mine, ...reg.others], legend = leg.mine[0] || leg.others[0] || trophies.pop();
    const lastShow = store.get("lastShow", -1), shows = [...shuffle(SHOWS.filter((x, i) => i !== lastShow)), SHOWS[lastShow] || SHOWS[0]];
    let ti = 0, si = 0;
    const showSeg = () => (s2 => ({ kind: "show", show: s2, icon: s2.icon }))(shows[si++ % shows.length]);
    // only a few left? they repeat round the wheel (you still can't win one twice). Shows only once all 48 are collected
    const pool = trophies.length ? trophies : legend ? [legend] : [];
    f.segments = WHEEL_SEGMENTS.map(kind => kind === "grand" ? (legend ? { kind, sticker: legend, icon: legend.emoji } : showSeg())
      : !pool.length ? showSeg()
      : (st => ({ kind: "sticker", sticker: st, icon: st.emoji }))(pool[ti++ % pool.length]));
    TrophyThumbs.prepareIcons(f.segments.filter(x => x.sticker).map(x => x.sticker));
  },
  /** leave the finished picture and bring up the prize wheel */
  toWheel() {
    const f = this.finale; if (!f || f.phase !== "done") return;
    const th = this.session.theme, A = AudioEngine;
    A.play("whoosh");
    f.phase = "wheel"; f.wheelT = performance.now() / 1000;
    if (!f.segments) this.pickPrizes(f, th);
    f.wheel = { rot: -SEG / 2, spinT: null, done: false, dir: 1 };
    $("badge").hidden = true; $("badge").className = ""; $("showCanvas").hidden = true;
    $("finaleTitle").textContent = "Swipe to spin!";
    $("finaleTitle").style.animation = "none"; void $("finaleTitle").offsetWidth; $("finaleTitle").style.animation = "";
    $("finaleFooter").innerHTML = '<button class="btn outline" id="spinBtn">Or tap here to spin</button>';
    $("spinBtn").addEventListener("click", () => this.spinWheel(1));
    this.show("finale");
  },
  flash() { $("flash").classList.remove("on"); void $("flash").offsetWidth; $("flash").classList.add("on"); },
  /** spin the wheel; where it stops is picked here, then the wheel eases round to that spot */
  spinWheel(dir = 1, strength = 1) {
    const f = this.finale; if (!f || f.phase !== "wheel" || f.wheel.spinT != null) return;
    const W = f.wheel, th = this.session.theme, A = AudioEngine;
    const roll = Math.random();
    let kind = roll < 0.12 ? "grand" : "sticker";
    if (kind === "show" && !Show3D.available()) kind = "sticker";
    const pickOf = k => f.segments.map((s2, i) => s2.kind === k ? i : -1).filter(i => i >= 0);
    let options = pickOf(kind);
    if (!options.length) options = pickOf("sticker");
    if (!options.length) options = pickOf("grand");
    if (!options.length && Show3D.available()) options = pickOf("show");
    if (!options.length) options = f.segments.map((s2, i) => i);
    const seg = options[Math.floor(Math.random() * options.length)];
    W.prize = f.segments[seg]; kind = W.prize.kind;
    // final angle puts that segment under the pointer, a little off-center so it looks natural
    const want = -((seg + 0.5 + (Math.random() - 0.5) * 0.6) * SEG);
    const turns = Math.round(5 + strength * 2), twoPi = Math.PI * 2;
    let delta = ((want - W.rot) % twoPi + twoPi) % twoPi;            // forward distance, 0..2π
    if (dir < 0) delta = delta - twoPi;                               // same spot going the other way
    W.from = W.rot; W.dist = delta + dir * turns * twoPi; W.dir = dir; W.kind = kind;
    W.spinT = performance.now() / 1000; W.dur = 4.6 + strength * 0.8; W.lastSeg = Math.floor(-W.rot / SEG);
    const sb = $("spinBtn"); if (sb) { sb.disabled = true; sb.textContent = "Spinning…"; }
    $("finaleTitle").textContent = "Spinning…";
    A.play("whoosh"); buzz(25);
    // save the prize right away so it isn't lost if they leave mid-spin
    if (kind !== "show") { f.sticker = rewards.give(W.prize.sticker); f.isNew = rewards.lastWasNew; f.jackpot = kind === "grand"; }
  },
  updateWheel(t) {
    const f = this.finale; if (!f || f.phase !== "wheel") return;
    const W = f.wheel, A = AudioEngine;
    if (W.spinT == null || W.done) return;
    const u = Math.min((t - W.spinT) / W.dur, 1), e = 1 - Math.pow(1 - u, 4);
    W.rot = W.from + W.dist * e;
    const segNow = Math.floor(-W.rot / SEG);
    if (segNow !== W.lastSeg) { W.lastSeg = segNow; A.play("clack", 0.3); buzz(6); }     // the pointer clicks over a peg
    if (u >= 1) {
      W.done = true; W.doneT = t;
      const th = this.session.theme;
      if (W.kind === "grand") {
        $("finaleTitle").textContent = "GRAND PRIZE!";
        A.play("fanfare"); A.play("sparkle"); buzz([40, 40, 40, 40, 80]); this.flash();
        burst(innerWidth / 2, innerHeight * 0.4, [P.yellow, "#fff", th.primary, P.pink], true);
        setTimeout(() => burst(innerWidth * 0.2, innerHeight * 0.3, [P.yellow, "#fff"], true, true), 400);
        setTimeout(() => burst(innerWidth * 0.8, innerHeight * 0.3, [P.yellow, "#fff"], true, true), 800);
        setTimeout(() => this.reveal(), 2000);
      } else if (W.kind === "show") {
        $("finaleTitle").textContent = "You won a show!";
        A.play("pop"); A.play("sparkle", 0.6); buzz([20, 30, 20]);
        setTimeout(() => this.startShow(), 1200);
      } else {
        $("finaleTitle").textContent = "You won a trophy!";
        A.play("pop"); A.play("sparkle", 0.6); buzz([20, 30, 20]);
        setTimeout(() => this.reveal(), 1200);
      }
    }
  },
  /** play one of the 3D shows as the prize */
  startShow() {
    const f = this.finale; if (!f || f.phase !== "wheel") return;
    const A = AudioEngine, th = this.session.theme;
    const show = (f.wheel.prize && f.wheel.prize.show) || SHOWS[0]; store.set("lastShow", SHOWS.indexOf(show));
    const canvas = $("showCanvas"); canvas.hidden = false;
    if (!Show3D.start(show.id, canvas, performance.now() / 1000)) {      // no 3D on this device: give a sticker instead
      canvas.hidden = true; f.sticker = rewards.award(th); f.isNew = rewards.lastWasNew; f.jackpot = false;
      if (f.sticker) this.reveal(); else this.leaveFinale();
      return;
    }
    f.phase = "show"; f.show = show;
    this.flash(); A.play("fanfare", 0.7); A.play(show.id === "rocket" ? "whoosh" : "sparkle");
    if (show.id === "fireworks") for (let i = 0; i < 8; i++) setTimeout(() => { if (this.finale === f && f.phase === "show") A.play("pop", 0.5); }, i * 750);
    $("finaleTitle").textContent = show.title;
    burst(innerWidth / 2, innerHeight * 0.3, [th.primary, P.yellow, "#fff"], true, true);
    $("finaleFooter").innerHTML = `<button class="btn" id="contBtn">Continue</button>`;
    $("contBtn").addEventListener("click", () => this.leaveFinale());
  },
  leaveFinale() {
    const A = AudioEngine;
    A.play("tap"); A.stopVoice(); A.stopMusic(); Show3D.stop(); $("showCanvas").hidden = true;
    if (this.trophyViewer) { this.trophyViewer.destroy(); this.trophyViewer = null; }
    $("badge").hidden = true; $("badge").classList.remove("ghost");
    this.finale = null; this.session = null; this.show("home"); this.buildHome();
  },
  reveal() {
    const f = this.finale; if (!f || f.phase !== "wheel") return;
    const th = this.session.theme, A = AudioEngine, st = f.sticker, R = RARITY[st.rarity];
    A.play("sparkle"); if (!f.jackpot) A.play("fanfare", 0.6); buzz([30, 30, 50]);
    this.flash();
    f.phase = "reveal";
    $("finaleTitle").textContent = f.jackpot ? "Grand prize!" : "New trophy!";
    const badge = $("badge");
    let in3D = false;
    if (Trophy3D.available()) {
      try { const canvas = freshCanvas($("showCanvas")); canvas.hidden = false; this.trophyViewer = new TrophyViewer(canvas); this.trophyViewer.show(st); in3D = true; }
      catch (e) { $("showCanvas").hidden = true; this.trophyViewer = null; }
    }
    badge.innerHTML = in3D ? (f.isNew ? '<span class="new">NEW</span>' : "") + '<span class="spin-hint">Drag to spin</span>'
      : `<div class="badge" style="width:200px;height:200px;background:${R.color};box-shadow:0 10px 0 ${R.lip}"><div class="ring"></div><span style="font-size:100px;line-height:1">${st.emoji}</span></div>` + (f.isNew ? '<span class="new">NEW</span>' : "");
    badge.classList.toggle("ghost", in3D);
    badge.hidden = false; badge.classList.remove("show"); void badge.offsetWidth; if (!in3D) badge.classList.add("show");
    const sr = $("stage").getBoundingClientRect();
    burst(sr.left + sr.width / 2, sr.top + sr.height / 2, [R.color, "#fff", th.primary], true);
    $("finaleFooter").innerHTML = `
      <button class="btn" id="contBtn">Continue</button>
      <button class="btn outline" id="bookBtn2">Trophy case</button>`;
    $("contBtn").addEventListener("click", () => this.leaveFinale());
    $("bookBtn2").addEventListener("click", () => { A.play("tap"); this.openBook(st.id); });
  },
  drawStage(ctx, w, h, t) {
    const f = this.finale, th = this.session.theme;
    if (f.phase === "boom") {
      const k = Math.min((t - f.t0) / 0.5, 1), s = Math.min(220, w * 0.6) * (0.2 + 0.8 * (1 - Math.pow(1 - k, 3)));
      ctx.globalAlpha = k; drawMascot(ctx, w / 2 - s / 2, h / 2 - s * 0.6, s, { costume: th.costume, mood: "cheer", talking: AudioEngine.speaking }, t); ctx.globalAlpha = 1;
    } else if (f.phase === "wheel") {
      this.updateWheel(t);
      drawPrizeWheel(ctx, w, h, f, th, t);
    } else if (f.phase === "show") {
      Show3D.render(t);
    } else if (f.phase === "reveal") {
      if (this.trophyViewer) this.trophyViewer.render(t);
      const R = RARITY[f.sticker.rarity], a = t * 0.35, r = Math.max(w, h);
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.globalAlpha = 0.22; ctx.fillStyle = R.color;
      for (let i = 0; i < 14; i++) { const a0 = a + i * Math.PI * 2 / 14; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a0 + Math.PI / 14); ctx.closePath(); ctx.fill(); }
      ctx.restore(); ctx.globalAlpha = 1;
    }
  },

  // ---------- sticker book
  openBook(highlight) {
    $("bookBar").style.width = (rewards.collected / rewards.total * 100) + "%";
    $("bookText").textContent = `${rewards.collected} of ${rewards.total} found`;
    $("bookList").innerHTML = THEMES.map(t => `
      <div class="bsec"><h3>${t.name}</h3><div class="bgrid">${t.stickers.map(s => {
        const n = rewards.counts[s.id] || 0, R = RARITY[s.rarity];
        const bg = n ? R.color : P.card, lip = n ? R.lip : P.border;
        return `<div class="bitem ${s.id === highlight ? "hl" : ""} ${n ? "owned" : ""}" data-id="${s.id}"><div class="badge" style="width:72px;height:72px;background:${bg};box-shadow:0 4px 0 ${lip}">
          <div class="ring" style="border-width:3px;border-color:${n ? "rgba(255,255,255,.85)" : "rgba(255,255,255,.1)"}"></div>
          <span style="font-size:36px;line-height:1;${n ? "" : "color:" + P.border}">${n ? s.emoji : "?"}</span>${n > 1 ? `<span class="xn">x${n}</span>` : ""}</div>
          <span class="nm ${n ? "" : "unk"}">${n ? s.name : "???"}</span></div>`;
      }).join("")}</div></div>`).join("");
    $("book").hidden = false;
    // swap the flat badges for 3D trophy pictures, and let them be tapped to inspect
    const all = Object.fromEntries(THEMES.flatMap(t => t.stickers).map(x => [x.id, x]));
    $("bookList").querySelectorAll(".bitem.owned").forEach(el => {
      const st = all[el.dataset.id];
      el.addEventListener("click", () => this.openTrophy(st));
      if (Trophy3D.available()) TrophyThumbs.get(st, url => {
        const b = el.querySelector(".badge"); if (!b) return;
        const xn = b.querySelector(".xn");
        b.outerHTML = `<div class="trophy-thumb"><img src="${url}" alt="${st.name} trophy">${xn ? xn.outerHTML : ""}</div>`;
      });
    });
  },
  openTrophy(st) {
    AudioEngine.play("sparkle", 0.6); buzz(10);
    const R = RARITY[st.rarity], n = rewards.counts[st.id] || 0;
    $("tvRarity").textContent = R.label + (n > 1 ? ` · won ${n} times` : ""); $("tvRarity").style.color = R.color;
    $("tvName").textContent = st.name;
    $("trophyView").hidden = false;
    if (!Trophy3D.available()) { $("tvHint").textContent = st.emoji; return; }
    try { if (!this.caseViewer) this.caseViewer = new TrophyViewer(freshCanvas($("trophyCanvas"))); this.caseViewer.show(st); }
    catch (e) { $("tvHint").textContent = st.emoji; }
  },
  closeTrophy() {
    AudioEngine.play("tap"); $("trophyView").hidden = true;
    if (this.caseViewer) { this.caseViewer.destroy(); this.caseViewer = null; }
  },
};

// ============================================================ wiring
$("startBtn").addEventListener("click", () => UI.start());
$("trophyClose").addEventListener("click", () => UI.closeTrophy());
// the finale trophy listens on its own canvas; just hide the "drag to spin" hint once it's touched
$("stage").addEventListener("pointerdown", () => { if (UI.trophyViewer) $("badge").classList.add("touched"); });
// the prize wheel: swipe anywhere on it to spin; the wheel follows the finger and a faster swipe spins longer
(() => {
  const stage = $("stage");
  const local = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  stage.addEventListener("pointerdown", e => {
    const f = UI.finale; if (!f || f.phase !== "wheel" || !f.wheel.geo || f.wheel.spinT != null) return;
    e.preventDefault(); AudioEngine.unlock();
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    const W = f.wheel, [x, y] = local(e);
    W.dragging = true; W.lx = x; W.ly = y; W.lastT = performance.now(); W.vel = 0; W.moved = 0; W.lastSeg = Math.floor(-W.rot / SEG);
  });
  stage.addEventListener("pointermove", e => {
    const f = UI.finale; if (!f || f.phase !== "wheel" || !f.wheel.dragging) return;
    e.preventDefault();
    const W = f.wheel, G = W.geo, [x, y] = local(e), now = performance.now();
    const dx = x - W.lx, dy = y - W.ly, rx = W.lx - G.cx, ry = W.ly - G.cy;
    // how much this finger movement turns the wheel: the sideways part of the motion around the center.
    // Near the middle, use the motion as if pushing the top edge so straight swipes still spin it.
    const rr = Math.max(Math.hypot(rx, ry), G.R * 0.55), ux = Math.hypot(rx, ry) < G.R * 0.3 ? 0 : rx, uy = Math.hypot(rx, ry) < G.R * 0.3 ? -rr : ry;
    const turn = (ux * dy - uy * dx) / (rr * rr);
    W.rot += turn; W.moved += Math.abs(turn);
    const dt = Math.max(now - W.lastT, 1) / 1000; W.vel = W.vel * 0.4 + (turn / dt) * 0.6;
    W.lx = x; W.ly = y; W.lastT = now;
    const seg = Math.floor(-W.rot / SEG); if (seg !== W.lastSeg) { W.lastSeg = seg; AudioEngine.play("clack", 0.3); buzz(6); }
  });
  const release = () => {
    const f = UI.finale; if (!f || f.phase !== "wheel" || !f.wheel.dragging) return;
    const W = f.wheel; W.dragging = false;
    if (performance.now() - W.lastT > 150) W.vel *= 0.3;           // finger paused before letting go
    if (Math.abs(W.vel) < 0.8 && W.moved < 0.25) return;            // just a touch: wait for a real swipe
    const dir = Math.sign(W.vel || W.moved) || 1;
    UI.spinWheel(dir, Math.min(Math.max(Math.abs(W.vel) / 10, 0.25), 1));
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
})();
$("bookBtn").addEventListener("click", () => { AudioEngine.unlock(); AudioEngine.play("tap"); UI.openBook(); });
$("bookClose").addEventListener("click", () => { AudioEngine.play("tap"); $("book").hidden = true; });
$("musicBtn").addEventListener("click", () => { AudioEngine.unlock(); settings.music = !settings.music; store.set("music", settings.music); AudioEngine.play("tap"); UI.buildHome(); });
$("voiceBtn").addEventListener("click", () => { AudioEngine.unlock(); settings.voice = !settings.voice; store.set("voice", settings.voice); if (!settings.voice) AudioEngine.stopVoice(); AudioEngine.play("tap"); UI.buildHome(); });
$("quitBtn").addEventListener("click", () => UI.finale && UI.finale.phase === "done" ? UI.toWheel() : UI.pause());
$("pauseBtn").addEventListener("click", () => UI.finale && UI.finale.phase === "done" ? UI.toWheel() : UI.pause());
$("resumeBtn").addEventListener("click", () => UI.resume());
$("endBtn").addEventListener("click", () => { AudioEngine.play("tap"); UI.quit(); });
// grown-ups: hold the time for 1.5 seconds to jump to the end and test the finale
let holdTimer = null;
$("flapClock").addEventListener("pointerdown", () => { holdTimer = setTimeout(() => { const s = UI.session; if (s && !s.finished) { s.elapsed = Math.max(s.elapsed, s.duration - 6); } }, 1500); });
["pointerup", "pointerleave", "pointercancel"].forEach(ev => $("flapClock").addEventListener(ev, () => clearTimeout(holdTimer)));
document.addEventListener("visibilitychange", () => { if (!document.hidden && UI.wakeLock === null && UI.screen === "brush") UI.requestWake(); });
SFX.forEach(n => AudioEngine.load("sfx_" + n + ".wav"));
document.addEventListener("pointerdown", () => AudioEngine.unlock(), { once: true });

// ============================================================ main loop
let lastT = performance.now();
function frame(nowMs) {
  const t = nowMs / 1000, dt = Math.min((nowMs - lastT) / 1000, 0.1); lastT = nowMs;
  const s = UI.session;
  if (s && UI.screen === "brush") s.update(dt);
  const th = UI.theme;
  { const { ctx, w, h } = fitCanvas($("bg")); drawBackground(ctx, w, h, th, t, UI.screen === "finale" ? 3 : (UI.screen === "brush" ? 1.3 : 1)); }
  if (UI.screen === "home") {
    const { ctx, w, h } = fitCanvas($("homeMascot"));
    drawMascot(ctx, w / 2 - Math.min(w, h / 1.15) / 2, 0, Math.min(w, h / 1.15), { costume: th.costume, talking: AudioEngine.speaking }, t);
    for (const b of $("themes").children) { const c = b.querySelector("canvas"); const r = fitCanvas(c); drawThemeIcon(r.ctx, r.w, r.h, themeById(b.dataset.id), t); }
  } else if (UI.screen === "brush" && s) {
    const z = s.zone;
    $("segs").querySelectorAll(".seg i").forEach((el, i) => { el.style.width = (i < z ? 100 : i === z ? Math.max(s.zoneProgress * 100, 8) : 0) + "%"; });
    { const r = fitCanvas($("sideMascot")); drawMascot(r.ctx, 0, 0, Math.min(r.w, r.h / 1.15), { costume: s.theme.costume, mood: s.countdown ? "wow" : "happy", talking: AudioEngine.speaking, look: ZONES[z].look, brushing: true }, t); }
    const { ctx, w, h } = fitCanvas($("timerCanvas"));
    // the time now lives in the split-flap clock at the top, so the timer picture gets all the room
    const pillH = 0, room = h;
    let bottom;
    if (s.theme.timer === "ring") bottom = drawRing(ctx, w, room - pillH / 2, s, t);
    else if (s.theme.timer === "plinko") bottom = drawPlinko(ctx, w, room, s);
    else if (s.theme.timer === "sandJar") bottom = drawSandTimer(ctx, w, room, s, t);
    else if (s.theme.timer === "coloring") bottom = drawColoringTimer(ctx, w, room, s, t);
    else if (s.theme.timer === "rocket") bottom = drawRocketTimer(ctx, w, room, s, t);
    else if (s.theme.timer === "bricks") bottom = drawBrickTimer(ctx, w, room, s, t);
    else if (s.theme.timer === "tube") bottom = drawTubeTimer(ctx, w, room, s, t);
    else if (s.theme.timer === "blocks") bottom = drawBlockTimer(ctx, w, room, s, t);
    else bottom = drawTiles(ctx, w, room, s, t);
    const left = Math.ceil(s.remaining);
    FlapClock.set(Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"), s.remaining <= 10 && !s.finished);
    const m = fitCanvas($("mouthCanvas")); drawMouth(m.ctx, m.w, m.h, z, s.theme, t);
    if (!$("pauseSheet").hidden) { const p = fitCanvas($("pauseMascot")); drawMascot(p.ctx, 0, 0, Math.min(p.w, p.h / 1.15), { costume: s.theme.costume, mood: "wow" }, t); }
  } else if (UI.screen === "finale" && UI.finale) {
    const { ctx, w, h } = fitCanvas($("stageCanvas")); UI.drawStage(ctx, w, h, t);
    const fm = $("footMascot"); if (fm) { const r = fitCanvas(fm); drawMascot(r.ctx, 0, 0, Math.min(r.w, r.h / 1.15), { costume: th.costume, talking: AudioEngine.speaking }, t); }
  }
  if (UI.caseViewer && !$("trophyView").hidden) UI.caseViewer.render(t);
  { const { ctx } = fitCanvas($("fx")); drawParticles(ctx, dt); }
  requestAnimationFrame(frame);
}
UI.buildHome();
requestAnimationFrame(frame);
