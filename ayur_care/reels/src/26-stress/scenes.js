// Reel 26: stress shows up on the face. Dr Farsana explains cortisol, then leads a 4-4-6 breath with a circle that grows and shrinks.
const DR = (s, o = {}) => drFarsana(110, 450, s, { scale: 0.85, ...o });
function breath(x, y, t0) {
  const c = el("circle", { cx: x, cy: y, r: 40, fill: TINT, stroke: INK, "stroke-width": 3 });
  // 4 in, 4 hold, 6 out, shown at double speed: 2 s grow, 2 s hold, 3 s shrink.
  anims.push(t => { const u = (((t - t0) % 7) + 7) % 7; c.setAttribute("r", t < t0 ? 40 : u < 2 ? 40 + 40 * (u / 2) : u < 4 ? 80 : 80 - 40 * ((u - 4) / 3)); c.style.opacity = clamp((t - t0 + 0.3) * 3); });
}
const REEL = {
  dark: "A",
  build() {
    scene("A", "Deadline-ന് മുൻപ്<br><mark>pimples?</mark>", s => {
      card(60, 300, 420, "Deadline: നാളെ", s + 0.1, { size: 28, center: true });
      pen(circ(270, 520, 75), s + 0.4, { fill: PAPER, color: INK, w: 4, dur: 0.5 });
      for (const [x, y, t] of [[240, 545, 0.8], [300, 540, 0.9], [270, 480, 1.0]]) pop(x, y, s + t, () => el("circle", { cx: x, cy: y, r: 6, fill: ACCENT }));
    });
    scene("B", "എല്ലാം<br><mark>മുഖത്ത്</mark>", s => {
      ["Exams", "Deadlines", "Family stress"].forEach((w, i) => card(60, 290 + i * 76, 420, w, s + 0.15 + i * 0.2, { size: 24, center: true }));
      big(270, 590, "മുഖത്ത് കാണാം", at("b", 0.6), { size: 40 });
    });
    scene("C", "<mark>Cortisol</mark> കൂടുമ്പോൾ", s => {
      DR(s, { moods: [[0, "thinking"], [at("c", 0.4), "calm"]] });
      card(250, 290, 240, "Cortisol ↑", s + 0.2, { size: 24, center: true, fill: TINT });
      card(250, 375, 240, "Oil ↑", at("c", 0.4), { size: 24, center: true });
      card(250, 460, 240, "Repair പതുക്കെ", at("c", 0.6), { size: 24, center: true });
    });
    scene("D", "മുഖത്തെ<br><mark>signs</mark>", s => {
      DR(s);
      ["Breakouts", "Itching", "Dull skin"].forEach((w, i) => card(250, 288 + i * 66, 240, w, s + 0.15 + i * 0.12, { size: 21, center: true }));
      card(250, 500, 240, "2–3 മാസം കഴിഞ്ഞ് hair fall: temporary", at("d", 0.55), { size: 19, fill: TINT });
    });
    scene("E", "2-minute <mark>reset</mark>", s => {
      DR(s, { moods: "calm" });
      breath(370, 400, s + 0.3);
      big(370, 560, "4 · 4 · 6", at("e", 0.3), { size: 40 });
      text(370, 600, "5 തവണ", at("e", 0.5), { size: 22, color: ACCENT, weight: 700 });
    });
    scene("F", "Self-<mark>abhyanga</mark>", s => {
      DR(s, { moods: "happy" });
            row(250, 290, 240, "ഇളം ചൂട് എള്ളെണ്ണ", at("f", 0.2), true, { size: 20 });
      row(250, 375, 240, "തലയിലും കാലിലും 5 min", at("f", 0.4), true, { size: 20 });
      card(250, 465, 240, "Patch test മറക്കരുത്", at("f", 0.7), { size: 19, center: true, fill: TINT, color: ACCENT });
    });
    scene("G", "Stress കുറഞ്ഞാൽ<br><mark>skin ശാന്തം</mark>", s => {
      DR(s, { moods: "happy" });
      row(250, 300, 240, "Screens off", s + 0.2);
      row(250, 375, 240, "നേരത്തെ ഉറക്കം", at("g", 0.2));
      row(250, 465, 240, "ദിവസവും walk", at("g", 0.4));
      leaf(330, 590, 1.1, -15, at("g", 0.6));
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["4-4-6 ശ്വാസം, 5 തവണ", "രാത്രി self-abhyanga", "Screens off, നേരത്തെ ഉറക്കം"]);
  },
};
