// Shared reel engine. Draws a reel as SVG over a 540 x 960 stage (rendered at 2x = 1080 x 1920).
// Every colour and font comes from the brand's THEME (<brand>/reels/src/theme.js); nothing here is brand-specific.
// A reel's scenes.js sets REEL = { dark: "CF", build() { scene("A", "Head <mark>word</mark>", s => { ... }); ... } }.
const TL = window.TIMELINE, D = TL.duration, S = TL.scenes, NS = "http://www.w3.org/2000/svg";
// Current drawing colours; scene() switches between THEME.day and THEME.night (scenes listed in REEL.dark).
let { INK, ACCENT, GOOD, BAD, PAPER, TINT, MUTED, LINE } = THEME.day;
const $ = id => document.getElementById(id);
const clamp = x => Math.max(0, Math.min(1, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eo = x => 1 - (1 - x) ** 3;
const back = x => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
// Is someone speaking at time t? who matches a line's "speaker" in narration.json; "*" = any line.
const speaking = (t, who = "*") => TL.segments.some(s => (who === "*" || s.speaker === who) && t >= s.start && t < s.start + s.dur);
// Time a fraction f of the way through voice line id.
const at = (id, f = 0) => { const s = TL.segments.find(x => x.id === id); if (!s) throw new Error(`No line "${id}"`); return s.start + s.dur * f; };

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const anims = [], keys = Object.keys(S);
const WOB = THEME.line?.wobble ?? 0, BOIL = THEME.line?.boil ?? false;
let g;

function el(name, attrs, parent = g) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e);
  return e;
}
// With THEME.line.wobble > 0 a path is redrawn slightly uneven; 0 keeps clean vector lines.
function wobble(d, amp) {
  if (!amp) return d;
  const p = el("path", { d }), len = p.getTotalLength(), n = Math.max(3, Math.round(len / Math.min(13, Math.max(5, len / 14)))), pts = [];
  for (let i = 0; i <= n; i++) { const q = p.getPointAtLength((len * i) / n); pts.push([q.x + rnd() * amp, q.y + rnd() * amp]); }
  p.remove();
  let out = `M${pts[0]}`;
  for (let i = 1; i < pts.length - 1; i++) out += `Q${pts[i]} ${(pts[i][0] + pts[i + 1][0]) / 2},${(pts[i][1] + pts[i + 1][1]) / 2}`;
  return out + `L${pts[pts.length - 1]}`;
}
// Draw path d as a line that writes itself on from t0.
function pen(d, t0, o = {}) {
  const { dur = 0.5, color = INK, w = 3, fill = "none", amp = 1 } = o;
  const vars = BOIL ? [0, 1, 2].map(() => wobble(d, WOB * amp)) : [wobble(d, WOB * amp)];
  const f = fill === "none" ? null : el("path", { d, fill, stroke: "none" });
  const e = el("path", { d: vars[0], fill: "none", stroke: color, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1 });
  anims.push(t => {
    const p = eo(prog(t, t0, t0 + dur));
    if (vars.length > 1) e.setAttribute("d", vars[Math.floor(t * 5) % vars.length]);
    e.setAttribute("stroke-dasharray", p >= 1 ? "none" : `${p} 2`);
    e.style.opacity = t >= t0 ? 1 : 0;
    if (f) f.style.opacity = prog(t, t0 + dur * 0.4, t0 + dur);
  });
  return d;
}
const rr = (x, y, w, h, r = 12) => `M${x + r},${y}h${w - 2 * r}q${r},0 ${r},${r}v${h - 2 * r}q0,${r} ${-r},${r}h${-(w - 2 * r)}q${-r},0 ${-r},${-r}v${-(h - 2 * r)}q0,${-r} ${r},${-r}`;
const circ = (x, y, r) => `M${x},${y - r}a${r},${r} 0 1 1 -0.1,0`;
const box = (x, y, w, h, t0, o = {}) => pen(rr(x, y, w, h, o.r ?? 14), t0, { fill: PAPER, ...o });
function text(x, y, str, t0, o = {}) {
  const { size = 23, color = INK, anchor = "middle", weight = 600, font = "var(--f-body)", italic = false } = o;
  const e = el("text", { x, y, fill: color, "font-size": size, "font-weight": weight, "text-anchor": anchor });
  e.style.fontFamily = font;
  if (italic) e.style.fontStyle = "italic";
  e.textContent = str;
  anims.push(t => { const p = eo(prog(t, t0, t0 + 0.3)); e.style.opacity = p; e.setAttribute("transform", `translate(0 ${(1 - p) * 8})`); });
  return e;
}
// Several lines of text, top line at y.
const lines = (x, y, arr, t0, o = {}) => arr.forEach((s, i) => text(x, y + i * (o.lh ?? (o.size ?? 23) * 1.35), s, t0 + i * (o.stagger ?? 0.08), o));
function arrow(d, tip, ang, t0, o = {}) {
  pen(d, t0, { dur: 0.5, color: ACCENT, w: 3.5, ...o });
  const a = r => `${tip[0] - 15 * Math.cos(r)},${tip[1] - 15 * Math.sin(r)}`;
  pen(`M${a(ang - 0.5)}L${tip}L${a(ang + 0.5)}`, t0 + 0.4, { color: ACCENT, w: 3.5, amp: 0.4, ...o, dur: 0.2 });
}
// Everything drawn by fn pops in together.
function pop(cx, cy, t0, fn) {
  const outer = g, e = el("g", {});
  g = e; fn(); g = outer;
  anims.push(t => { const p = prog(t, t0, t0 + 0.35); e.style.opacity = clamp(p * 4); e.setAttribute("transform", `translate(${cx} ${cy}) scale(${0.6 + 0.4 * back(p)}) translate(${-cx} ${-cy})`); });
}
// Move everything drawn by fn by (dx, dy) between two times.
function slide(dx, dy, t0, t1, fn) {
  const outer = g, e = el("g", {});
  g = e; fn(); g = outer;
  anims.push(t => { const p = prog(t, t0, t1), k = p * p * (3 - 2 * p); e.setAttribute("transform", `translate(${dx * k} ${dy * k})`); });
}
// Fade everything drawn by fn out between two times.
function fadeOut(t0, t1, fn) {
  const outer = g, e = el("g", {});
  g = e; fn(); g = outer;
  anims.push(t => { e.style.opacity = 1 - prog(t, t0, t1); });
}
function bubble(x, y, w, h, str, t0, o = {}) {
  pop(x + w / 2, y + h / 2, t0, () => {
    box(x, y, w, h, t0 - 1, { color: o.color ?? INK, fill: o.fill ?? PAPER, r: 14, w: 2.6 });
    text(x + w / 2, y + h / 2 + (o.size ?? 22) * 0.35, str, t0 - 1, { size: o.size ?? 22, color: o.text ?? INK });
  });
}
const tick = (x, y, t0, o = {}) => pen(`M${x},${y}l10,12l22,-30`, t0, { dur: 0.3, color: GOOD, w: 6, amp: 0.3, ...o });
const cross = (x, y, t0, r = 18, color = BAD) => { pen(`M${x - r},${y - r}l${2 * r},${2 * r}`, t0, { color, w: 7, dur: 0.2 }); pen(`M${x + r},${y - r}l${-2 * r},${2 * r}`, t0 + 0.15, { color, w: 7, dur: 0.2 }); };
// Small grey label marking made-up names or numbers.
const example = (t0, x = 470, y = 655) => text(x, y, THEME.example ?? "Example", t0, { size: 16, color: MUTED, anchor: "end", weight: 500 });
function phone(x, y, w, h, t0) {
  box(x, y, w, h, t0, { r: 26, w: 3.5, dur: 0.8 });
  pen(`M${x + w / 2 - 22},${y + 15}h44`, t0 + 0.5, { dur: 0.2 });
}
// Split str into lines no wider than maxW at this font size (font defaults to the body font).
const _ctx = document.createElement("canvas").getContext("2d");
function wrap(str, maxW, size = 23, weight = 600, font = THEME.fonts.body) {
  _ctx.font = `${weight} ${size}px ${font}`;
  maxW *= 0.9; // canvas measures some scripts (Malayalam) a little narrower than the page renders them
  const out = [];
  for (const w of str.split(" ")) {
    const last = out[out.length - 1];
    if (last && _ctx.measureText(`${last} ${w}`).width <= maxW) out[out.length - 1] = `${last} ${w}`;
    else out.push(w);
  }
  return out;
}
// A "say this" card: good = true (right line, GOOD) or false (wrong line, BAD).
function sayThis(x, y, w, strs, t0, good = true, o = {}) {
  const size = o.size ?? 24;
  if (typeof strs === "string") strs = wrap(strs, w - 48, size);
  const c = good ? GOOD : BAD, h = 30 + strs.length * size * 1.35 + 14;
  pop(x + w / 2, y + h / 2, t0, () => {
    box(x, y, w, h, 0, { color: c, w: 3.5, r: 18, fill: PAPER });
    el("rect", { x: x + 18, y: y - 14, width: o.labelW ?? 130, height: 28, rx: 14, fill: c });
    text(x + 18 + (o.labelW ?? 130) / 2, y + 6, good ? (THEME.sayThis ?? "SAY THIS") : (THEME.notThis ?? "DON'T SAY"), 0, { size: 15, color: "#fff", weight: 700, font: "var(--f-label)" });
    lines(x + 24, y + 44, strs, 0, { size, anchor: "start", color: INK, stagger: 0 });
  });
  return h;
}
// A photo from the brand's library (path relative to the brand's reels/src/ folder), with rounded corners.
function photo(x, y, w, h, src, t0, o = {}) {
  const id = `clip${Math.round(x)}_${Math.round(y)}_${anims.length}`;
  const defs = el("defs", {}), cp = el("clipPath", { id }, defs);
  el("path", { d: rr(x, y, w, h, o.r ?? 18) }, cp);
  pop(x + w / 2, y + h / 2, t0, () => {
    el("image", { href: `${SRC}/${src}`, x, y, width: w, height: h, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${id})` });
    pen(rr(x, y, w, h, o.r ?? 18), 0, { color: o.color ?? INK, w: 3, dur: 0.01 });
  });
}

// A flat, simple head-and-shoulders figure, drawn around the middle of the face (0, 0): the head top is
// near y = -60 and the body ends at y = 150. Brands describe their people as "looks" in cast.js:
//   { skin, hair: "short"|"long"|"bun"|"bob"|"none", hairColor, top, jacket, tie, collar, coat, stetho,
//     headset, gradCap, glasses, beard, drawHead(part, mood) to replace the human head entirely }
// moods: one mood, or [[time, mood], ...] to change during the scene. Moods: calm, happy, worried, stern, thinking.
function bust(x, y, t0, look, { scale = 1, moods = "calm", flip = false } = {}) {
  const outer = g, line = LINE ?? INK, skin = look.skin ?? "#c98e66", hair = look.hairColor ?? "#2a1f1b";
  const part = (d, o = {}) => pen(d, t0 + (o.late ?? 0.1), { dur: 0.35, color: line, w: 2.4, amp: 0.4, ...o });
  g = el("g", { transform: `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})` });
  if (look.hair === "long" && !look.drawHead) part("M-48,90Q-62,-62 0,-62Q62,-62 48,90Q0,100 -48,90Z", { fill: hair });
  if (look.hair === "bun" && !look.drawHead) part(circ(0, -76, 18), { fill: hair });
  // Body
  part("M-74,150Q-76,70 -22,60L22,60Q76,70 74,150Z", { fill: look.top ?? MUTED, late: 0 });
  if (look.collar) part("M-20,60L0,84L20,60L12,56L0,70L-12,56Z", { fill: look.collar });
  if (look.tie) part("M-7,72h14l6,50l-13,16l-13,-16Z", { fill: look.tie });
  if (look.jacket) for (const k of [-1, 1]) part(`M${k * 22},60L${k * 4},110L${k * 26},150L${k * 74},150Q${k * 76},70 ${k * 22},60Z`, { fill: look.jacket });
  if (look.coat) for (const k of [-1, 1]) part(`M${k * 20},58L${k * 6},112L${k * 24},150L${k * 74},150Q${k * 76},70 ${k * 20},58Z`, { fill: look.coat });
  if (look.stetho) { part("M-30,66Q-44,116 -12,128Q16,132 20,106", { color: look.stetho, w: 3.6 }); part(circ(20, 101, 7), { fill: "#ffffff", color: look.stetho }); }
  if (look.drawHead) { look.drawHead(part, Array.isArray(moods) ? moods[0][1] : moods); g = outer; return; }
  part("M-12,36V60Q0,72 12,60V36Z", { fill: skin });
  part("M0,-46C31,-46 41,-22 40,0C39,27 20,46 0,46C-20,46 -39,27 -40,0C-41,-22 -31,-46 0,-46Z", { fill: skin });
  if (look.hair === "short") part("M-42,-4Q-50,-60 0,-60Q50,-60 42,-4Q37,-28 22,-34Q-2,-26 -26,-36Q-37,-26 -42,-4Z", { fill: hair });
  else if (look.hair === "bob") part("M-46,30Q-62,-62 0,-62Q62,-62 46,30Q40,0 38,-14Q20,-30 -8,-34Q-30,-28 -40,-10Q-42,10 -46,30Z", { fill: hair });
  else if (look.hair === "long" || look.hair === "bun") part("M-42,2Q-45,-54 0,-54Q45,-54 42,2Q35,-26 8,-36Q-20,-28 -42,2Z", { fill: hair });
  if (look.beard) part("M-34,14Q-30,48 0,50Q30,48 34,14Q22,30 0,30Q-22,30 -34,14Z", { fill: hair });
  if (look.headset) {
    part("M-44,-2Q-48,-70 0,-70Q48,-70 44,-2", { color: look.headset, w: 4.5 });
    part(rr(-52, -10, 14, 26, 6), { fill: look.headset });
    part("M-44,18Q-40,36 -18,32", { color: look.headset, w: 3.2 });
  }
  if (look.gradCap) {
    part("M-58,-58L0,-82L58,-58L0,-36Z", { fill: look.gradCap });
    part("M-30,-48V-36Q0,-24 30,-36V-48", { fill: look.gradCap });
    part("M44,-58v26", { color: look.tassel ?? look.gradCap, w: 3 });
    part(circ(44, -28, 4), { fill: look.tassel ?? look.gradCap, color: look.tassel ?? look.gradCap });
  }
  const list = typeof moods === "string" ? [[-99, moods]] : moods, body = g;
  list.forEach(([from, mood], i) => {
    g = el("g", {}, body);
    const e = g, until = list[i + 1]?.[0] ?? 1e9;
    face(mood, t0 + 0.3, THEME.day.LINE);
    anims.push(t => { e.style.display = (i === 0 || t >= from) && t < until ? "" : "none"; });
  });
  g = body;
  if (look.glasses) { for (const gx of [-15, 15]) part(circ(gx, -1, 12), { w: 2.6, color: THEME.day.LINE }); part("M-3,-2h6", { w: 2.6, color: THEME.day.LINE }); }
  g = outer;
}
function face(mood, t0, color = INK) {
  const ln = (d, o = {}) => pen(d, t0, { dur: 0.15, color, w: 3, amp: 0.2, ...o });
  if (mood === "happy") for (const x of [-15, 15]) ln(`M${x - 6},0q6,-8 12,0`);
  else for (const x of [-15, 15]) ln(`M${x},-3v3`, { w: 5.5 });
  if (mood === "worried") { ln("M-23,-14L-9,-19"); ln("M23,-14L9,-19"); ln("M-10,24q10,-9 20,0"); }
  else if (mood === "stern") { ln("M-23,-18L-8,-13"); ln("M23,-18L8,-13"); ln("M-9,22h18"); }
  else if (mood === "thinking") { ln("M-22,-16q7,-4 14,0"); ln("M8,-19q7,-2 14,2"); ln("M-6,22q8,-3 14,1"); }
  else if (mood === "happy") ln("M-13,14q13,16 26,0Z", { fill: "#ffffff" });
  else ln("M-9,18q9,7 18,0");
}

// ---- Reusable building blocks (all colours come from the current scene's palette) ----
// A card with an optional small title and wrapped text. Returns its height.
function card(x, y, w, str, t0, o = {}) {
  const size = o.size ?? 24, ls = wrap(str, w - 44, size, o.weight ?? 600), th = o.title ? 34 : 0;
  const h = o.h ?? th + 26 + ls.length * size * 1.35 + 8;
  pop(x + w / 2, y + h / 2, t0, () => {
    box(x, y, w, h, 0, { color: o.color ?? INK, fill: o.fill ?? PAPER, r: 18, w: 3, dur: 0.01 });
    if (o.title) text(x + 22, y + 32, o.title, 0, { size: 16, color: o.titleColor ?? o.color ?? ACCENT, anchor: "start", weight: 700, font: "var(--f-label)" });
    lines(x + (o.center ? w / 2 : 22), y + th + 22 + size * 0.95, ls, 0, { size, anchor: o.center ? "middle" : "start", color: o.text ?? INK, stagger: 0, weight: o.weight ?? 600 });
  });
  return h;
}
// A chat bubble (side "left" = them, "right" = us). Returns its height.
function chat(x, y, w, str, t0, o = {}) {
  const size = o.size ?? 21, ls = wrap(str, w - 36, size), h = 22 + ls.length * size * 1.35 + 6, right = o.side === "right";
  pop(right ? x + w : x, y + h / 2, t0, () => {
    const tail = right ? `M${x + w - 22},${y + h - 2} l18,12 l-4,-18` : `M${x + 22},${y + h - 2} l-18,12 l4,-18`;
    el("path", { d: tail, fill: o.fill ?? PAPER, stroke: o.color ?? INK, "stroke-width": 2.6, "stroke-linejoin": "round" });
    box(x, y, w, h, 0, { color: o.color ?? INK, fill: o.fill ?? PAPER, r: 18, w: 2.6, dur: 0.01 });
    lines(x + 18, y + 14 + size, ls, 0, { size, anchor: "start", color: o.text ?? INK, stagger: 0 });
    if (o.meta) text(right ? x + w - 14 : x + 14, y + h + 22, o.meta, 0, { size: 14, color: MUTED, anchor: right ? "end" : "start", weight: 600 });
  });
  return h;
}
// A checklist row: good = tick, bad = cross. Returns its height.
function row(x, y, w, str, t0, good = true, o = {}) {
  const size = o.size ?? 22, ls = wrap(str, w - 70, size), h = Math.max(54, 20 + ls.length * size * 1.35);
  pop(x + w / 2, y + h / 2, t0, () => {
    box(x, y, w, h, 0, { color: good ? GOOD : BAD, fill: PAPER, r: 14, w: 2.6, dur: 0.01 });
    lines(x + 58, y + (h - ls.length * size * 1.35) / 2 + size * 0.98, ls, 0, { size, anchor: "start", stagger: 0 });
  });
  if (good) tick(x + 14, y + h / 2 + 4, t0 + 0.15, { w: 5 }); else cross(x + 28, y + h / 2, t0 + 0.15, 10);
  return h;
}
// A wrong habit that is crossed out, then swapped for the better one.
function swapRow(x, y, w, bad, good, t0, t1, o = {}) {
  fadeOut(t1 - 0.05, t1 + 0.2, () => { row(x, y, w, bad, t0, false, o); pen(`M${x + 54},${y + 28}h${Math.min(w - 80, bad.length * 9)}`, t0 + 0.45, { color: BAD, w: 3.5, dur: 0.3 }); });
  row(x, y, w, good, t1, true, o);
}
// A myth card that flips to the verdict and the fact.
function mythCard(x, y, w, h, myth, verdict, fact, t0, t1, o = {}) {
  const front = el("g", {}), backG = el("g", {}), cx = x + w / 2;
  const outer = g;
  g = front;
  box(x, y, w, h, 0, { color: INK, fill: PAPER, r: 22, w: 3.5, dur: 0.01 });
  text(cx, y + 44, o.mythLabel ?? "MYTH?", 0, { size: 18, color: MUTED, weight: 700, font: "var(--f-label)" });
  lines(cx, y + 96, wrap(myth, w - 50, 28, 700), 0, { size: 28, weight: 700, stagger: 0 });
  g = backG;
  box(x, y, w, h, 0, { color: ACCENT, fill: TINT, r: 22, w: 3.5, dur: 0.01 });
  text(cx, y + 62, verdict, 0, { size: 44, color: o.verdictColor ?? BAD, weight: 800, font: "var(--f-head)" });
  lines(cx, y + 112, wrap(fact, w - 50, 23), 0, { size: 23, stagger: 0 });
  g = outer;
  anims.push(t => {
    const p = prog(t, t0, t0 + 0.35), f = prog(t, t1, t1 + 0.4), sx = f < 0.5 ? 1 - f * 2 : f * 2 - 1;
    const sc = 0.6 + 0.4 * back(p);
    for (const [e, on] of [[front, f < 0.5], [backG, f >= 0.5]]) {
      e.style.display = on ? "" : "none";
      e.style.opacity = clamp(p * 4);
      e.setAttribute("transform", `translate(${cx} ${y + h / 2}) scale(${sc * Math.max(0.02, sx)} ${sc}) translate(${-cx} ${-y - h / 2})`);
    }
  });
}
// A clock face showing h:m.
function clock(x, y, r, h, m, t0, o = {}) {
  pop(x, y, t0, () => {
    pen(circ(x, y, r), 0, { fill: o.fill ?? PAPER, color: o.color ?? INK, w: 4, dur: 0.01 });
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; el("circle", { cx: x + Math.sin(a) * r * 0.8, cy: y - Math.cos(a) * r * 0.8, r: i % 3 ? 2 : 3.5, fill: o.color ?? INK }); }
    const ah = ((h % 12) + m / 60) * (Math.PI / 6), am = m * (Math.PI / 30);
    el("path", { d: `M${x},${y}L${x + Math.sin(ah) * r * 0.5},${y - Math.cos(ah) * r * 0.5}`, stroke: o.color ?? INK, "stroke-width": 6, "stroke-linecap": "round" });
    el("path", { d: `M${x},${y}L${x + Math.sin(am) * r * 0.72},${y - Math.cos(am) * r * 0.72}`, stroke: ACCENT, "stroke-width": 4, "stroke-linecap": "round" });
    el("circle", { cx: x, cy: y, r: 5, fill: o.color ?? INK });
  });
}
function moon(x, y, r, t0, o = {}) { pop(x, y, t0, () => pen(`M${x + r * 0.2},${y - r}A${r},${r} 0 1 0 ${x + r},${y + r * 0.25}A${r * 0.78},${r * 0.78} 0 1 1 ${x + r * 0.2},${y - r}Z`, 0, { fill: o.fill ?? ACCENT, color: o.color ?? INK, w: 3, dur: 0.01 })); }
function drop(x, y, s, t0, o = {}) { pop(x, y, t0, () => pen(`M${x},${y - 30 * s}C${x + 22 * s},${y - 4 * s} ${x + 22 * s},${y + 22 * s} ${x},${y + 22 * s}C${x - 22 * s},${y + 22 * s} ${x - 22 * s},${y - 4 * s} ${x},${y - 30 * s}Z`, 0, { fill: o.fill ?? ACCENT, color: o.color ?? INK, w: 3, dur: 0.01 })); }
// A big number or word that pops in.
function big(x, y, str, t0, o = {}) { pop(x, y - (o.size ?? 64) * 0.35, t0, () => text(x, y, str, 0, { size: o.size ?? 64, color: o.color ?? ACCENT, weight: 800, font: "var(--f-head)", anchor: o.anchor ?? "middle" })); }
// A vertical timeline: steps = [[label, detail, time], ...]. Each step lights up at its time.
function timeline(x, y, gap, steps, o = {}) {
  pen(`M${x},${y}V${y + gap * (steps.length - 1)}`, steps[0][2] - 0.2, { color: MUTED, w: 4, dur: 0.6 });
  steps.forEach(([label, detail, t], i) => {
    const yy = y + i * gap;
    pop(x, yy, t, () => { el("circle", { cx: x, cy: yy, r: 15, fill: ACCENT, stroke: INK, "stroke-width": 3 }); });
    text(x + 32, yy - 4, label, t + 0.05, { size: 22, anchor: "start", weight: 800, font: "var(--f-head)" });
    if (detail) lines(x + 32, yy + 22, wrap(detail, o.w ?? 360, 19), t + 0.12, { size: 19, anchor: "start", weight: 500, stagger: 0.04 });
  });
}

function scene(k, head, fn) {
  const start = S[k], end = S[keys[keys.indexOf(k) + 1]] ?? D + 1;
  if (start === undefined) throw new Error(`Scene ${k} has no voice lines in narration.json`);
  ({ INK, ACCENT, GOOD, BAD, PAPER, TINT, MUTED, LINE } = (REEL.dark ?? "").includes(k) ? THEME.night : THEME.day);
  g = el("g", {}, $("art"));
  const h = document.createElement("div");
  h.className = "head"; h.innerHTML = head; $("heads").appendChild(h);
  const m = h.querySelector("mark"), grp = g, first = k === keys[0];
  anims.push(t => {
    const vis = t >= start && t < end, out = 1 - prog(t, end - 0.18, end);
    grp.style.display = h.style.display = vis ? "" : "none";
    const p = eo(prog(t, start + (first ? -1 : 0.05), start + 0.4));
    grp.style.opacity = out;
    const z = 1 + 0.025 * prog(t, start, Math.min(end, D));
    grp.setAttribute("transform", `translate(270 460) scale(${z}) translate(-270 -460)`);
    h.style.opacity = p * out;
    h.style.transform = `translateY(${(1 - p) * 14}px)`;
    if (m) m.style.backgroundSize = `${eo(prog(t, start + (first ? -2 : 0.5), start + (first ? -1 : 1.1))) * 100}% 58%`;
  });
  fn(start);
}

// Last scene: a save / follow card. title is big text; items are short numbered recap lines.
function endCard(k, id, head, title, items = [], foot = THEME.endFoot) {
  scene(k, head, s => {
    pop(270, 330, at(id, 0.05), () => {
      box(52, 262, 436, 120, 0, { color: ACCENT, r: 22, w: 4, fill: TINT });
      text(270, 336, title, 0, { size: 34, color: INK, weight: 700, font: "var(--f-head)" });
    });
    items.forEach((line, i) => {
      const y = 438 + i * 52, t0 = at(id, 0.2 + i * 0.12);
      pop(80, y - 8, t0, () => { el("circle", { cx: 80, cy: y - 8, r: 17, fill: ACCENT }); text(80, y, i + 1, 0, { size: 21, color: THEME.onAccent ?? "#fff", weight: 700 }); });
      text(110, y, line, t0 + 0.1, { size: 23, anchor: "start" });
    });
    if (foot) lines(270, 438 + items.length * 52 - 6, foot, at(id, 0.6), { size: 17, color: MUTED, weight: 500, lh: 22 });
  });
}

function render(t) {
  const now = keys.findLast(k => t >= S[k]) ?? keys[0];
  $("paper").classList.toggle("night", (REEL.dark ?? "").includes(now));
  for (const a of anims) a(t);
  const i = Math.max(0, TL.segments.findLastIndex(s => t >= s.start - 0.1)), seg = TL.segments[i], cap = $("cap");
  if (cap.dataset.id !== seg.id) {
    cap.dataset.id = seg.id;
    // Keep each word whole: hyphenated words like "Patch test-ന്" must not split.
    cap.replaceChildren(...seg.cap.split(" ").flatMap(w => { const e = document.createElement("span"); e.className = "nb"; e.textContent = w; return [e, " "]; }));
  }
  cap.style.transform = `scale(${0.96 + 0.04 * back(prog(t, seg.start - 0.1, seg.start + 0.15))})`;
}
function start() {
  const css = document.documentElement.style, d = THEME.day, n = THEME.night, f = THEME.fonts;
  const vars = {
    bg: d.BG, ink: d.INK, head: d.HEAD ?? d.INK, hi: d.HI, "mark-ink": d.MARK_INK ?? "inherit", "cap-bg": d.CAP_BG, "cap-ink": d.CAP_INK,
    "n-bg": n.BG, "n-ink": n.INK, "n-accent": n.ACCENT, "n-cap-bg": n.CAP_BG, "n-cap-ink": n.CAP_INK,
    "f-head": f.head, "f-body": f.body, "f-cap": f.cap ?? f.body, "f-label": f.label ?? f.body,
  };
  for (const [k, v] of Object.entries(vars)) css.setProperty(`--${k}`, v);
  const b = THEME.brand;
  if (b) $("brand").innerHTML = `${b.logo ? `<img src="${SRC}/${b.logo}" alt="" />` : ""}<span>${b.name}</span>`;
  window.__ready = (async () => {
    await Promise.all((f.load ?? []).map(spec => document.fonts.load(spec, f.sample ?? "Aa")));
    REEL.build();
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.decode()));
    await Promise.all([...document.querySelectorAll("image")].map(i => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = i.getAttribute("href"); })));
    render(0);
    return (f.check ?? []).map(name => [name, [...document.fonts].some(x => x.family.replace(/"/g, "") === name && x.status === "loaded")]);
  })();
  window.render = render;
}
