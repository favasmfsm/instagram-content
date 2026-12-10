// Character sheet, not a reel: shows counsellor's moods, a SAY THIS card and the end card in this page's theme.
const REEL = {
  dark: "B",
  build() {
    scene("A", "Meet your <mark>counsellor</mark>", s => {
      counsellor(270, 430, s, { scale: 1.5, moods: [[0, "calm"], [s + 1.2, "happy"]] });
    });
    scene("B", "Moods, <mark>dark scene</mark>", s => {
      [["calm", 95], ["happy", 215], ["worried", 335], ["stern", 455]].forEach(([m, x]) => { counsellor(x, 340, s, { scale: 0.62, moods: m }); text(x, 460, m, s + 0.3, { size: 18 }); });
      [["thinking", 155]].forEach(([m, x]) => { counsellor(x, 540, s, { scale: 0.62, moods: m }); text(x, 660, m, s + 0.3, { size: 18 }); });
      bubble(260, 520, 230, 60, "Here's what to say", s + 0.5);
    });
    scene("C", "<mark>Say</mark> this", s => {
      sayThis(52, 290, 436, "Let's compare the cost of one more year lost.", s + 0.2, true, { size: 21 });
      sayThis(52, 440, 436, "That's too expensive.", s + 0.5, false, { size: 21 });
      tick(440, 560, s + 0.8); cross(100, 600, s + 0.9, 14);
      example(s + 0.5);
    });
    endCard("D", "d", "Save <mark>this</mark>", "Save this", ["Ask what the price is compared to", "Show the outcome, then the fee", "Offer a call with a past parent"]);
  },
};
