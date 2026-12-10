// Reel 33: "can we pay in instalments?" No character: a fee card that fills in.
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"Can we pay in <mark>parts?\"</mark>", s => {
      parentBust(130, 420, s, { scale: 0.85, moods: "thinking" });
      chat(235, 300, 255, "Can we pay in instalments?", s + 0.3, { size: 23 });
      big(355, 520, "How, not whether", at("a", 0.6), { size: 28 });
    });
    scene("B", "Don't <mark>confuse</mark> them", s => {
      sayThis(60, 300, 420, "EMI is available, details in the PDF.", s + 0.2, false, { size: 24 });
      card(60, 440, 420, "The doubt comes back.", at("b", 0.6), { size: 24, center: true });
    });
    scene("C", "Clear, honest, <mark>same call</mark>", s => {
      row(60, 300, 420, "Clear", s + 0.2, true);
      row(60, 370, 420, "Honest", at("c", 0.3), true);
      row(60, 440, 420, "Finished on the same call", at("c", 0.55), true);
    });
    scene("D", "Confirm the <mark>batch</mark> first", s => {
      sayThis(60, 300, 420, "Is this the batch you want for Aman?", s + 0.2, true, { size: 25 });
      chat(260, 440, 220, "Yes, the weekend one.", at("d", 0.7), { size: 21 });
    });
    scene("E", "Two options, <mark>not five</mark>", s => {
      card(60, 300, 200, "Full payment", s + 0.2, { size: 23, center: true, fill: TINT });
      card(280, 300, 200, "3 parts", at("e", 0.35), { size: 23, center: true, fill: TINT });
      timeline(300, 410, 62, [["10 Jan", "", at("e", 0.55)], ["10 Feb", "", at("e", 0.65)], ["10 Mar", "", at("e", 0.75)]]);
      example(s + 0.4, 480, 580);
    });
    scene("F", "Every number, <mark>out loud</mark>", s => {
      ["Amount", "Due date", "Any EMI charge"].forEach((w, i) => row(60, 290 + i * 66, 420, w, at("f", 0.05 + i * 0.15), true));
      pop(270, 520, at("f", 0.7), () => { box(140, 490, 260, 60, 0, { r: 30, fill: ACCENT, color: INK, w: 3, dur: 0.01 }); text(270, 528, "Pay first part", 0, { size: 22, weight: 700, color: THEME.onAccent }); });
      tick(410, 535, at("f", 0.85));
    });
    scene("G", "How to <mark>pay</mark>", s => {
      row(60, 310, 420, "Whether to join", s + 0.2, false);
      row(60, 390, 420, "How to pay", at("g", 0.5), true);
    });
    scene("H", "Same day, <mark>in writing</mark>", s => {
      chat(80, 300, 380, "Part 1: 10 Jan. Part 2: 10 Feb. Part 3: 10 Mar. Refund rule attached.", s + 0.2, { size: 21, side: "right", meta: "WhatsApp" });
      big(270, 530, "Save this", at("h", 0.8), { size: 34 });
    });
  },
};
