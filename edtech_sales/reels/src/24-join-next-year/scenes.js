// Reel 24: "we'll join next year". Count the weeks together instead of pressuring.
function weeks(x, y, n, lit, t0, step = 0.06) {
  // A strip of week boxes; the first `lit` are filled.
  for (let i = 0; i < n; i++) { const cx = x + (i % 6) * 44, cy = y + Math.floor(i / 6) * 44; pop(cx + 18, cy + 18, t0 + i * step, () => { el("rect", { x: cx, y: cy, width: 36, height: 36, rx: 8, fill: i < lit ? ACCENT : PAPER, stroke: INK, "stroke-width": 2.5 }); }); }
}
const REEL = {
  dark: "AB",
  build() {
    scene("A", "\"We'll join <mark>next year.\"</mark>", s => {
      parentBust(130, 420, s, { scale: 0.85, moods: "calm" });
      chat(235, 300, 255, "We'll join next year.", s + 0.3, { size: 24 });
      big(355, 520, "= one year lost", at("a", 0.55), { size: 30 });
    });
    scene("B", "Pressure makes it <mark>worse</mark>", s => {
      sayThis(60, 300, 420, "Seats are filling fast!", s + 0.2, false, { size: 26 });
      card(60, 430, 420, "\"Later\" feels even safer.", at("b", 0.55), { size: 24, center: true });
    });
    scene("C", "Count the <mark>weeks</mark>", s => {
      C_(s, { moods: "calm" });
      weeks(225, 300, 16, 0, s + 0.2, 0.05);
    });
    scene("D", "April to May = <mark>4 weeks</mark>", s => {
      C_(s, { moods: "thinking" });
      weeks(225, 290, 16, 4, s, 0);
      text(355, 445, "April → May exam", at("d", 0.3), { size: 20, color: MUTED });
      sayThis(215, 475, 275, "How long does the syllabus need?", at("d", 0.6), true, { size: 21 });
    });
    scene("E", "A <mark>middle path</mark>", s => {
      C_(s, { moods: "calm" });
      card(220, 300, 270, "Weekend batch", s + 0.2, { size: 23, center: true, fill: TINT });
      card(220, 380, 270, "Boards + entrance plan", at("e", 0.45), { size: 23, center: true, fill: TINT });
    });
    scene("F", "Still later? <mark>Fix the date</mark>", s => {
      C_(s, { moods: "happy" });
      pop(355, 340, s + 0.2, () => { box(295, 285, 120, 110, 0, { r: 14, w: 3, dur: 0.01 }); el("rect", { x: 295, y: 285, width: 120, height: 30, fill: ACCENT }); text(355, 307, "MARCH", 0, { size: 16, weight: 700, color: THEME.onAccent }); text(355, 372, "20", 0, { size: 46, weight: 800, font: "var(--f-head)" }); });
      sayThis(215, 430, 275, "Shall I call you on 20 March, after his last board paper?", at("f", 0.35), true, { size: 20 });
    });
    scene("G", "Their <mark>decision</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 310, 270, "The parent did the math", s + 0.2, true);
      row(220, 396, 270, "No pressure from you", at("g", 0.55), true);
    });
    scene("H", "Use the <mark>real calendar</mark>", s => {
      C_(s, { moods: "calm" });
      row(220, 300, 270, "Fake urgency", s + 0.2, false);
      row(220, 370, 270, "Real calendar", at("h", 0.35), true);
      big(352, 540, "Save this", at("h", 0.8), { size: 30 });
    });
  },
};
