// Reel 01: "too expensive". Don't drop the fee: find which of three things it means.
const REEL = {
  dark: "AB",
  build() {
    scene("A", "\"Too <mark>expensive.\"</mark>", s => {
      parentBust(120, 420, s, { scale: 0.85, moods: "stern" });
      chat(230, 300, 260, "That's too expensive.", s + 0.3, { size: 24 });
      big(270, 590, "Don't drop your fee.", at("a", 0.5), { size: 34 });
    });
    scene("B", "The first-minute <mark>discount</mark>", s => {
      clock(140, 380, 70, 0, 1, s + 0.1, { fill: PAPER });
      sayThis(230, 320, 260, "Okay, I'll give you 20% off.", s + 0.3, false, { size: 22 });
      card(60, 500, 420, "Your fee was never real.", at("b", 0.6), { size: 26, center: true });
    });
    scene("C", "It means one of <mark>three</mark>", s => {
      C_(s, { moods: "calm" });
      ["Budget", "Comparison", "Doubt"].forEach((w, i) => card(220, 290 + i * 88, 270, w, at("c", 0.35 + i * 0.15), { size: 28, center: true, fill: TINT }));
    });
    scene("D", "Ask <mark>first</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 290, 275, "Compared to what? Is it the budget, another institute, or whether it will work?", s + 0.2, true, { size: 21 });
    });
    scene("E", "If it's the <mark>budget</mark>", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 290, 275, "What had you planned for? Let's see what we can make work.", s + 0.2, true, { size: 22 });
    });
    scene("F", "EMI comes <mark>last</mark>", s => {
      C_(s, { moods: "calm" });
      timeline(240, 320, 110, [["1. Sold on the course", "Outcome, batch, support", s + 0.2], ["2. Then EMI", "Only now talk payment plans", at("f", 0.5)]], { w: 230 });
    });
    scene("G", "Keep your <mark>fee</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 310, 270, "Real reason found", s + 0.2, true);
      row(220, 380, 270, "Fee kept", at("g", 0.55), true);
    });
    callEnd("H", "h", "On your <mark>next call</mark>", "Apart from the fee, is anything else stopping you?");
  },
};
