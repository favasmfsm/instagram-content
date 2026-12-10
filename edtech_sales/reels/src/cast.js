// EdTech Sales Master cast. The recurring character is the senior admissions counsellor (../../README.md):
// smart casual in Midnight Navy with Signal Orange details, graduation cap and headset. Draw them only through counsellor().
const LOOKS = {
  counsellor: { skin: "#c68b63", hair: "short", top: "#0f1f3a", collar: "#ffffff", gradCap: "#0f1f3a", tassel: "#ff6b1a", headset: "#ff6b1a" },
  // Supporting people (parents, students, team) stay in the palette too.
  parent: { skin: "#b97f5a", hair: "short", top: "#e4ecf7", beard: false, glasses: true },
  mother: { skin: "#c8916a", hair: "long", top: "#ffc24b" },
  student: { skin: "#d19a72", hair: "bob", top: "#1f3a64" },
  junior: { skin: "#bf845e", hair: "short", top: "#ff6b1a", headset: "#0f1f3a" },
};
const counsellor = (x, y, t0, o) => bust(x, y, t0, LOOKS.counsellor, o);
// A clipboard held at chest height.
function clipboard(x, y, t0) {
  pen(rr(x, y, 70, 92, 8), t0, { fill: "#ffffff", color: "#0f1f3a", w: 3 });
  pen(rr(x + 22, y - 8, 26, 14, 5), t0 + 0.1, { fill: "#ff6b1a", color: "#0f1f3a", w: 2.4 });
  for (let i = 0; i < 4; i++) pen(`M${x + 14},${y + 26 + i * 16}h${i === 3 ? 26 : 42}`, t0 + 0.2 + i * 0.05, { color: "#1f3a64", w: 3 });
}

// Shared pieces for EdTech reels.
const C_ = (s, o = {}) => counsellor(105, 450, s, { scale: 0.82, ...o });
const parentBust = (x, y, t0, o) => bust(x, y, t0, LOOKS[o?.who ?? "parent"], o);
// Last scene: the exact line to say on the next call, then "Save this".
function callEnd(k, id, head, line, foot = "Save this") {
  scene(k, head, s => {
    C_(s, { moods: "happy" });
    const h = sayThis(215, 290, 275, line, s + 0.2, true, { size: 21 });
    big(352, 290 + h + 56, foot, at(id, 0.75), { size: foot.length > 12 ? 22 : 34 });
  });
}
