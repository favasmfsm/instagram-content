// Reel 26: "what if my child doesn't get selected?" Never promise a rank; say what you do guarantee.
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"What if he's <mark>not selected?\"</mark>", s => {
      parentBust(130, 420, s, { who: "mother", scale: 0.85, moods: "worried" });
      chat(235, 300, 255, "What if my child doesn't get selected?", s + 0.3, { size: 22 });
      big(355, 520, "Buying signal", at("a", 0.6), { size: 32 });
    });
    scene("B", "Never promise a <mark>rank</mark>", s => {
      C_(s, { moods: "stern" });
      sayThis(215, 300, 275, "Don't worry, selection is guaranteed.", s + 0.2, false, { size: 22 });
      card(220, 450, 270, "Trust lost.", at("b", 0.65), { size: 24, center: true });
    });
    scene("C", "They're <mark>picturing joining</mark>", s => {
      C_(s, { moods: "calm" });
      card(220, 300, 270, "They don't need a guarantee.", s + 0.2, { size: 22 });
      card(220, 400, 270, "They need no surprises.", at("c", 0.55), { size: 22, fill: TINT, color: ACCENT });
    });
    scene("D", "Say it <mark>honestly</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "No one can honestly promise a selection. Here's what I can promise.", s + 0.2, true, { size: 21 });
    });
    scene("E", "What you <mark>can</mark> promise", s => {
      C_(s, { moods: "happy" });
      ["Every class, in writing", "Tests with feedback", "A named mentor"].forEach((w, i) => row(220, 285 + i * 90, 270, w, at("e", 0.1 + i * 0.25), true));
    });
    scene("F", "Scores <mark>every month</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 290, 275, "You'll see his scores every month. If something isn't working, we'll change the plan.", s + 0.2, true, { size: 20 });
    });
    scene("G", "They'll find out <mark>early</mark>", s => {
      C_(s, { moods: "happy" });
      const xs = [240, 300, 360, 420, 480], ys = [520, 500, 470, 480, 430];
      pen(`M${xs.map((x, i) => `${x},${ys[i]}`).join("L")}`, s + 0.2, { color: ACCENT, w: 4, dur: 1.2 });
      xs.forEach((x, i) => pop(x, ys[i], s + 0.25 + i * 0.22, () => el("circle", { cx: x, cy: ys[i], r: 8, fill: ACCENT, stroke: INK, "stroke-width": 2.5 })));
      card(220, 300, 270, "Monthly scores, shared", s + 0.2, { size: 21, center: true, fill: TINT });
      example(s + 0.4, 490, 580);
    });
    scene("H", "Refund policy <mark>in writing</mark>", s => {
      C_(s, { moods: "happy" });
      chat(215, 300, 275, "Our refund policy, in writing, before you pay.", s + 0.2, { size: 21, side: "right", meta: "WhatsApp" });
      big(352, 530, "Save this", at("h", 0.8), { size: 30 });
    });
  },
};
