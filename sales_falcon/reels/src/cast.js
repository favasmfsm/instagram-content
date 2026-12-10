// The Sales Falcon cast.
// The recurring character is the Falcon (../../README.md): an original, strong cartoon falcon, no clothes.
// Built like a peregrine: slate-grey back and wings, pale barred chest, gold beak and feet, a confident stance.
// His head follows the logo: Paper-white with swept-back blade feathers, a gold hooked beak and a focused eye.
// Colours are only the brand palette (Ink, Paper, Accent gold, Muted); shading is Ink or Paper at low opacity.
// Draw him only through falcon(); he looks the same in every reel.
//
// falcon(x, y, t0, o): (x, y) is the point between his feet. He is about 450 px tall at scale 1.
//   o.scale     size (0.8 to 1 for a hero shot, 0.5 for a small one)
//   o.flip      face left instead of right
//   o.moods     "calm" | "happy" | "stern" | "worried" | "thinking", or [[time, mood], ...]
//   o.poses     "cross" (default, arms folded) | "stand" | "point", or [[time, pose], ...]  (point = near wing held out toward what he's explaining)
//   o.head      [[time, "nod" | "shake" | "tilt"], ...]  a short head move starting at that time
//   o.talk      a speaker name from narration.json: his beak moves while those lines play ("*" = every line)
function falcon(x, y, t0, o = {}) {
  const { scale = 1, flip = false, moods = "calm", poses = "cross", head = [], talk = "falcon" } = o;
  const C = { ink: "#111418", paper: "#F6F4EF", gold: "#FFC21A", grey: "#8A8F98" };
  const OUT = LINE ?? C.ink, W = 5;
  const list = v => (typeof v === "string" ? [[-99, v]] : v);
  const at_ = (arr, t) => { let cur = arr[0][1]; for (const [from, v] of arr) if (t >= from) cur = v; return cur; };
  const outer = g;
  const root = el("g", {});
  g = root;
  const shape = (d, fill, o2 = {}) => el("path", { d, fill, stroke: o2.stroke ?? OUT, "stroke-width": o2.w ?? W, "stroke-linejoin": "round", "stroke-linecap": "round", ...(o2.op ? { opacity: o2.op } : {}) });
  const flat = (d, fill, op) => el("path", { d, fill, opacity: op });
  const line = (d, color = OUT, w = W) => el("path", { d, fill: "none", stroke: color, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const grp = (attrs = {}) => { const e = el("g", attrs); return e; };
  const into = (e, fn) => { const prev = g; g = e; fn(); g = prev; return e; };

  // Ground shadow
  el("ellipse", { cx: 0, cy: 4, rx: 118, ry: 14, fill: C.ink, opacity: 0.13 });

  const body = grp();
  into(body, () => {
    // Tail: slate feathers with dark bands, behind everything
    shape("M-70,-110 C-104,-92 -134,-66 -152,-40 C-132,-42 -120,-40 -112,-36 C-124,-24 -132,-10 -134,6 C-104,-8 -84,-30 -62,-70 Z", C.grey);
    line("M-118,-62 L-96,-80 M-124,-34 L-100,-50 M-118,-8 L-96,-30", C.ink, 3).setAttribute("opacity", 0.45);
    // Legs and big taloned feet
    for (const lx of [-38, 38]) {
      shape(`M${lx - 11},-62 L${lx - 11},-22 L${lx + 11},-22 L${lx + 11},-62 Z`, C.gold);
      line(`M${lx - 8},-48 h16 M${lx - 8},-36 h16`, C.ink, 2.5).setAttribute("opacity", 0.3);
      shape(`M${lx - 36},0 C${lx - 44},-14 ${lx - 30},-28 ${lx - 4},-28 C${lx + 24},-30 ${lx + 48},-18 ${lx + 46},0 Z`, C.gold);
      for (const tx of [-30, 2, 38]) shape(`M${lx + tx},0 l7,-2 l-3,9 Z`, C.ink, { w: 2.5 });
      line(`M${lx - 10},-2 L${lx - 8},-16 M${lx + 20},-2 L${lx + 20},-15`, OUT, 3.5);
      flat(`M${lx - 32},-6 C${lx - 24},-16 ${lx + 24},-18 ${lx + 42},-8 L${lx + 42},-2 L${lx - 32},-2 Z`, C.ink, 0.14);
    }
    // Feathered thighs ("trousers" of feathers)
    for (const k of [-1, 1]) shape(`M${k * 8},-104 C${k * 10},-80 ${k * 18},-56 ${k * 26},-50 L${k * 34},-60 L${k * 42},-48 L${k * 50},-60 L${k * 58},-48 L${k * 66},-60 C${k * 78},-74 ${k * 82},-96 ${k * 78},-110 Z`, C.grey);
    // Torso: broad shoulders tapering to the hips
    shape("M-108,-226 C-138,-206 -132,-148 -106,-116 C-90,-96 -70,-88 -48,-86 L48,-86 C70,-88 90,-96 106,-116 C132,-148 138,-206 108,-226 C72,-254 -72,-254 -108,-226 Z", C.grey);
    flat("M-108,-222 C-132,-200 -128,-150 -104,-120 C-112,-150 -114,-196 -96,-226 Z", C.ink, 0.22);
    flat("M108,-222 C132,-200 128,-150 104,-120 C112,-150 114,-196 96,-226 Z", C.ink, 0.22);
    // Pale chest with a scalloped lower edge and dark bars, and the line of the chest muscles
    shape("M-60,-242 C-76,-200 -66,-150 -44,-116 L-32,-126 L-22,-110 L-10,-124 L2,-108 L14,-124 L26,-110 L36,-124 C62,-150 74,-200 60,-242 Z", C.paper);
    for (const [bx, by] of [[-36, -150], [-12, -140], [12, -142], [36, -152], [-24, -128], [24, -128], [0, -126]])
      line(`M${bx - 7},${by - 4} L${bx},${by + 2} L${bx + 7},${by - 4}`, C.grey, 3);
    line("M-52,-180 C-30,-160 -10,-164 0,-178 C10,-164 30,-160 52,-180", C.grey, 4).setAttribute("opacity", 0.8);
  });

  // Wings as strong arms. Rest: hanging at the sides. Point: near wing held out forward. Cross: folded across the chest.
  const wingPath = "M0,0 C46,-6 68,40 66,98 C66,122 58,142 48,152 L40,138 L34,152 L26,136 L18,148 C16,122 12,70 -12,30 Z";
  const wingShade = "M30,60 C40,90 42,120 40,140 L34,152 L26,136 L18,148 C18,120 16,96 12,74 Z";
  const farWing = grp({ transform: "translate(-98 -212) scale(-1 1)" });
  into(farWing, () => { shape(wingPath, C.grey); flat(wingShade, C.ink, 0.35); });
  const nearPivot = grp({ transform: "translate(98 -212)" });
  const nearWing = into(grp(), () => {
    shape(wingPath, C.grey); flat(wingShade, C.ink, 0.35);
    flat("M26,6 C46,14 56,40 56,70 C50,48 40,28 22,18 Z", C.paper, 0.25);
    line("M14,54 C26,60 40,60 52,54 M18,82 C30,88 44,88 58,82", C.ink, 3).setAttribute("opacity", 0.35);
  });
  nearPivot.appendChild(nearWing);
  // Crossed arms: upper arms down his sides, then two thick forearms crossing his chest, feather tips at the ends.
  const forearm = (cx, cy, ang, tipsAt) => {
    const e = grp({ transform: `translate(${cx} ${cy}) rotate(${ang})` });
    into(e, () => {
      const tip = tipsAt > 0 ? "M104,-22 L140,-26 L124,-10 L146,0 L124,8 L140,24 L104,22 Z" : "M-104,-22 L-140,-26 L-124,-10 L-146,0 L-124,8 L-140,24 L-104,22 Z";
      shape(tip, C.grey, { w: 4 }); flat(tip, C.ink, 0.4);
      shape(rr(-118, -26, 236, 52, 26), C.grey);
      flat("M-104,8 C-40,22 40,22 104,8 C100,18 90,24 80,24 L-80,24 C-90,24 -100,18 -104,8 Z", C.ink, 0.25);
      flat("M-96,-16 C-40,-24 40,-24 96,-16 C40,-18 -40,-18 -96,-10 Z", C.paper, 0.3);
      line("M-60,-4 C-50,4 -40,4 -30,-4 M-10,-4 C0,4 10,4 20,-4 M40,-4 C50,4 60,4 70,-4", C.ink, 2.5).setAttribute("opacity", 0.3);
    });
  };
  const crossed = into(grp(), () => {
    for (const k of [-1, 1]) {
      shape(`M${k * 92},-228 C${k * 132},-222 ${k * 146},-180 ${k * 140},-144 C${k * 134},-122 ${k * 106},-120 ${k * 98},-140 C${k * 98},-172 ${k * 94},-198 ${k * 78},-218 Z`, C.grey);
      flat(`M${k * 140},-150 C${k * 134},-128 ${k * 108},-124 ${k * 100},-142 C${k * 112},-140 ${k * 126},-144 ${k * 140},-160 Z`, C.ink, 0.3);
    }
    forearm(0, -150, -9, 1);
    forearm(0, -168, 9, -1);
  });

  // Head: big and round, with the logo's three blade feathers sweeping back. Pivot at the neck for nods and shakes.
  const headPivot = grp({ transform: "translate(8 -236)" });
  const headG = into(grp(), () => {
    shape("M88,-90 C88,-150 48,-186 -4,-186 C-34,-186 -60,-176 -76,-160 C-100,-170 -128,-166 -150,-150 C-122,-142 -104,-134 -92,-122 C-118,-120 -142,-108 -156,-88 C-128,-86 -110,-80 -98,-70 C-118,-60 -134,-44 -140,-24 C-112,-32 -94,-32 -80,-28 C-62,-6 -30,4 4,4 C52,4 88,-36 88,-90 Z", C.paper);
    flat("M-74,-26 C-44,0 40,4 80,-44 C66,-10 30,10 -8,8 C-40,6 -62,-8 -74,-26 Z", C.grey, 0.45);
    flat("M-78,-156 C-102,-162 -126,-158 -142,-148 C-120,-146 -104,-140 -94,-132 Z", C.grey, 0.4);
    flat("M-96,-118 C-118,-114 -136,-104 -148,-90 C-128,-92 -112,-88 -100,-80 Z", C.grey, 0.4);
    line("M44,-60 C26,-44 -4,-42 -28,-52", C.grey, 4).setAttribute("opacity", 0.6);
  });
  headPivot.appendChild(headG);
  // Beak: mouth (inside), lower mandible (opens when talking), upper hooked mandible growing out of the face.
  let mouth;
  into(headG, () => { mouth = shape("M54,-70 L126,-76 L114,-44 L60,-48 Z", C.ink, { w: 3 }); });
  const lowerPivot = el("g", { transform: "translate(54 -68)" }, headG);
  into(lowerPivot, () => { shape("M0,0 C20,-6 52,-8 68,-4 C62,12 38,22 12,18 C4,14 -2,8 0,0 Z", C.gold, { w: 4 }); flat("M10,14 C28,18 50,12 62,2 L64,4 C56,16 34,24 12,18 Z", C.ink, 0.15); });
  into(headG, () => {
    shape("M42,-120 C68,-136 122,-130 144,-98 C156,-80 154,-52 142,-42 C136,-38 128,-42 128,-50 C128,-66 118,-76 100,-76 C82,-76 64,-72 50,-66 C36,-80 34,-106 42,-120 Z", C.gold);
    flat("M60,-74 C84,-80 112,-76 124,-60 C126,-50 130,-44 136,-44 C146,-52 148,-70 142,-84 C124,-78 92,-82 60,-74 Z", C.ink, 0.13);
    line("M56,-118 C82,-126 116,-118 134,-96", C.paper, 4.5).setAttribute("opacity", 0.55);
    el("ellipse", { cx: 108, cy: -100, rx: 4, ry: 3, fill: C.ink, opacity: 0.55 });
  });
  // Eyes and brows per mood
  const faces = {};
  const eyeAt = [20, -110];
  for (const m of ["calm", "happy", "stern", "worried", "thinking"]) {
    faces[m] = into(el("g", {}, headG), () => {
      const [ex, ey] = eyeAt;
      if (m === "happy") line(`M${ex - 12},${ey + 3} Q${ex},${ey - 13} ${ex + 12},${ey + 3}`, C.ink, 6);
      else {
        const eye = el("g", { class: "eye" });
        into(eye, () => { el("ellipse", { cx: ex, cy: ey, rx: 13, ry: 17, fill: C.ink }); el("circle", { cx: ex + 5, cy: ey - 7, r: 5, fill: C.paper }); el("circle", { cx: ex - 4, cy: ey + 7, r: 2.2, fill: C.paper }); });
      }
      // Brows are solid wedges, like the logo's angular eye.
      const brow = { calm: `M${ex - 24},${ey - 30} L${ex + 26},${ey - 22} L${ex + 24},${ey - 14} L${ex - 22},${ey - 22} Z`,
        stern: `M${ex - 24},${ey - 36} L${ex + 26},${ey - 18} L${ex + 22},${ey - 10} L${ex - 24},${ey - 27} Z`,
        worried: `M${ex - 24},${ey - 22} L${ex + 24},${ey - 36} L${ex + 26},${ey - 28} L${ex - 22},${ey - 14} Z`,
        happy: `M${ex - 22},${ey - 28} Q${ex},${ey - 40} ${ex + 24},${ey - 28} L${ex + 22},${ey - 22} Q${ex},${ey - 32} ${ex - 20},${ey - 22} Z`,
        thinking: `M${ex - 24},${ey - 26} L${ex + 24},${ey - 40} L${ex + 26},${ey - 32} L${ex - 22},${ey - 18} Z` }[m];
      shape(brow, C.ink, { w: 3, stroke: C.ink });
    });
  }
  g = outer;

  const moodList = list(moods), poseList = list(poses);
  const eyes = [...root.querySelectorAll(".eye")];
  anims.push(t => {
    // Pop in, then a slow breath.
    const p = prog(t, t0, t0 + 0.4), breath = Math.sin((t - t0) * 2.2) * 0.008;
    root.style.opacity = clamp(p * 4);
    const s = scale * (0.6 + 0.4 * back(p));
    root.setAttribute("transform", `translate(${x} ${y}) scale(${flip ? -s : s} ${s * (1 + breath)})`);
    // Mood and blink (every ~3.6 s, 0.12 s long)
    const mood = at_(moodList, t);
    for (const k in faces) faces[k].style.display = k === mood ? "" : "none";
    const ph = (t - t0 + 1.1) % 3.6, closed = ph > 3.48;
    for (const e of eyes) e.setAttribute("transform", closed ? `translate(0 ${eyeAt[1]}) scale(1 0.12) translate(0 ${-eyeAt[1]})` : "");
    // Pose: wing angle, crossed arms
    const pose = at_(poseList, t);
    const since = poseList.filter(([from]) => from <= t).at(-1)?.[0] ?? -99;
    const k = eo(prog(t, since, since + 0.35));
    const prev = poseList.filter(([from]) => from < since).at(-1)?.[1] ?? "stand";
    const angle = v => (v === "point" ? -84 : 0);
    const a = angle(prev) + (angle(pose) - angle(prev)) * k;
    nearPivot.setAttribute("transform", `translate(98 -212) rotate(${a + (pose === "point" ? Math.sin(t * 3) * 3 : 0)})`);
    const cross = pose === "cross";
    crossed.style.display = cross ? "" : "none";
    nearPivot.style.display = farWing.style.display = cross ? "none" : "";
    // Head moves
    let hr = Math.sin((t - t0) * 1.3) * 1.2, hx = 0;
    for (const [from, mv] of head) {
      const q = prog(t, from, from + 0.8);
      if (q <= 0 || q >= 1) continue;
      if (mv === "nod") hr += Math.sin(q * Math.PI * 2) * 7;
      if (mv === "shake") hx += Math.sin(q * Math.PI * 4) * 6;
      if (mv === "tilt") hr += Math.sin(q * Math.PI) * -9;
    }
    headPivot.setAttribute("transform", `translate(${8 + hx} -236) rotate(${hr})`);
    // Talking: the lower beak opens and closes while his lines play.
    const open = talk && speaking(t, talk) ? (0.5 + 0.5 * Math.sin(t * 17)) * (0.6 + 0.4 * Math.sin(t * 5.3)) : 0;
    lowerPivot.setAttribute("transform", `translate(54 -68) rotate(${open * 20})`);
    mouth.style.opacity = open > 0.05 ? 1 : 0;
  });
}

// Supporting people (the sales manager he coaches, customers) use the plain engine bust.
const LOOKS = {
  manager: { skin: "#c68b63", hair: "short", top: "#8A8F98", collar: "#F6F4EF" },
  customer: { skin: "#b97f5a", hair: "short", top: "#F6F4EF", glasses: true, beard: true },
  customer2: { skin: "#d19a72", hair: "bun", top: "#1FA855" },
};

// Shared pieces for Sales Falcon reels.
const customer = (x, y, t0, o) => bust(x, y, t0, LOOKS[o?.who ?? "customer"], o);
// Last scene when the CTA is "DM <word>": the word typed into a message box.
function dmEnd(k, id, head, word, sub) {
  scene(k, head, s => {
    box(52, 300, 436, 86, s + 0.1, { r: 43, w: 4, dur: 0.01 });
    const typed = text(92, 357, "", s + 0.15, { anchor: "start", size: 42, weight: 800, font: "var(--f-head)" });
    anims.push(t => { typed.textContent = word.slice(0, Math.round(word.length * prog(t, at(id, 0.35), at(id, 0.6)))); });
    pen("M440,324L470,343L440,362L446,343Z", s + 0.3, { color: ACCENT, fill: ACCENT, w: 3 });
    text(270, 440, sub, at(id, 0.2), { size: 24, weight: 700 });
    text(270, 520, THEME.endFoot[0], at(id, 0.7), { size: 18, color: MUTED });
  });
}
