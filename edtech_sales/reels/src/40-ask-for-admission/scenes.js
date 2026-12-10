// Reel 40: great call, no admission. Summarise, recommend one batch, ask, then stay quiet.
const REEL = {
  dark: "AB",
  build() {
    scene("A", "Great call. <mark>No admission?</mark>", s => {
      parentBust(130, 420, s, { scale: 0.85, moods: "happy" });
      card(235, 310, 255, "Liked the demo ✓", s + 0.3, { size: 21 });
      card(235, 390, 255, "Plan made sense ✓", s + 0.5, { size: 19 });
      big(362, 540, "You never asked.", at("a", 0.55), { size: 28 });
    });
    scene("B", "\"Let me <mark>know.\"</mark>", s => {
      sayThis(60, 300, 420, "Let me know if you're interested.", s + 0.2, false, { size: 25 });
      big(270, 520, "…nothing.", at("b", 0.6), { size: 44, color: MUTED });
    });
    scene("C", "Summarise, recommend, <mark>ask</mark>", s => {
      C_(s, { moods: "calm" });
      ["1. Summarise", "2. Recommend one", "3. Ask"].forEach((w, i) => card(220, 300 + i * 82, 270, w, at("c", 0.1 + i * 0.25), { size: 21, fill: i === 2 ? TINT : PAPER }));
    });
    scene("D", "<mark>Summarise</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "So Kabir wants 90+ in maths, and evenings suit him.", s + 0.2, true, { size: 22 });
      example(s + 0.4, 490, 470);
    });
    scene("E", "Recommend <mark>one</mark>", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 300, 275, "I'd recommend the Tuesday-Thursday evening batch.", s + 0.2, true, { size: 22 });
    });
    scene("F", "<mark>Ask.</mark> Then stop.", s => {
      C_(s, { moods: [[0, "calm"], [at("f", 0.6), "happy"]] });
      sayThis(215, 290, 275, "Shall I reserve his seat in that batch today?", s + 0.2, true, { size: 22 });
      const dots = [0, 1, 2].map(i => text(320 + i * 34, 500, "•", at("f", 0.6 + i * 0.1), { size: 56, color: ACCENT, weight: 800 }));
    });
    scene("G", "Every call <mark>ends</mark> with…", s => {
      C_(s, { moods: "happy" });
      ["A yes", "A no", "A fixed next date"].forEach((w, i) => row(220, 300 + i * 70, 270, w, at("g", 0.1 + i * 0.2), true));
    });
    scene("H", "They <mark>hesitate?</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "What would you need to feel sure?", s + 0.2, true, { size: 22 });
      big(352, 520, "Save this", at("h", 0.8), { size: 30 });
    });
  },
};
