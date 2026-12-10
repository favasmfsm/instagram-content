// Reel 36: "it's all free on YouTube". Agree, ask how it's going, name the gap.
function playBtn(x, y, t0) { pop(x, y, t0, () => { box(x - 70, y - 48, 140, 96, 0, { r: 22, fill: ACCENT, w: 3, dur: 0.01 }); el("path", { d: `M${x - 14},${y - 22}L${x + 24},${y}L${x - 14},${y + 22}Z`, fill: PAPER }); }); }
const REEL = {
  dark: "AB",
  build() {
    scene("A", "\"It's all <mark>free.\"</mark>", s => {
      parentBust(130, 420, s, { who: "student", scale: 0.85, moods: "calm" });
      playBtn(370, 360, s + 0.3);
      big(370, 490, "FREE", at("a", 0.35), { size: 48 });
    });
    scene("B", "Don't argue with <mark>free</mark>", s => {
      sayThis(60, 300, 420, "YouTube teachers aren't qualified.", s + 0.2, false, { size: 25 });
      card(60, 440, 420, "Defensive. And they like those videos.", at("b", 0.55), { size: 22, center: true });
    });
    scene("C", "You don't need to <mark>beat free</mark>", s => {
      C_(s, { moods: "calm" });
      card(220, 300, 270, "Beat it on price", s + 0.2, { size: 22, center: true });
      cross(470, 330, at("c", 0.3), 14);
      card(220, 390, 270, "Add what it can't give", at("c", 0.6), { size: 22, center: true, fill: TINT });
    });
    scene("D", "Agree, <mark>then ask</mark>", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 300, 275, "True, there's great content there. How's it going so far?", s + 0.2, true, { size: 21 });
    });
    scene("E", "Their answer shows <mark>the gap</mark>", s => {
      C_(s, { moods: "thinking" });
      chat(220, 310, 270, "I keep jumping between channels.", s + 0.3, { size: 22 });
    });
    scene("F", "What free <mark>can't give</mark>", s => {
      C_(s, { moods: "calm" });
      ["A plan", "Regular tests", "Doubt support", "Someone who checks"].forEach((w, i) => card(220, 285 + i * 72, 270, w, at("f", 0.1 + i * 0.18), { size: 20, center: true, fill: TINT }));
    });
    scene("G", "Keep the <mark>videos</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 310, 270, "The videos they like", s + 0.2, true);
      row(220, 392, 270, "+ plan and tests", at("g", 0.5), true);
    });
    scene("H", "A free <mark>test first</mark>", s => {
      C_(s, { moods: "happy" });
      card(220, 300, 270, "Free test → let the result make the case", s + 0.2, { size: 21, fill: TINT });
      big(352, 500, "Follow for one script a day", at("h", 0.75), { size: 20 });
    });
  },
};
