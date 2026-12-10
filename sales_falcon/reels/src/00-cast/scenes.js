// Character sheet, not a reel: the Falcon's poses, moods and talking, a SAY THIS card and the end card.
const REEL = {
  dark: "B",
  build() {
    scene("A", "Meet the <mark>Falcon</mark>", s => {
      falcon(250, 660, s, { scale: 0.95, poses: [[0, "cross"], [at("a", 0.5), "point"]], head: [[at("a", 0.2), "tilt"]], talk: "falcon" });
    });
    scene("B", "Moods, <mark>dark scene</mark>", s => {
      [["calm", 80], ["happy", 205], ["stern", 330], ["worried", 455]].forEach(([m, x]) => { falcon(x, 440, s, { scale: 0.4, moods: m, poses: m === "worried" ? "stand" : "cross", talk: false }); text(x, 470, m, s + 0.3, { size: 18 }); });
      falcon(150, 650, s, { scale: 0.4, moods: "thinking", poses: "stand", talk: false }); text(150, 676, "thinking · stand", s + 0.3, { size: 18 });
      falcon(380, 650, s, { scale: 0.4, moods: "happy", poses: "point", talk: false }); text(380, 676, "happy · point", s + 0.3, { size: 18 });
    });
    scene("C", "<mark>Say</mark> this", s => {
      sayThis(52, 270, 436, "ഏത് option-മായാണ് compare ചെയ്യുന്നത്?", s + 0.2, true, { size: 21 });
      sayThis(52, 400, 300, "Discount തരാം sir.", s + 0.5, false, { size: 21 });
      falcon(430, 660, s, { scale: 0.5, moods: [[0, "stern"], [s + 1, "happy"]], poses: "point", head: [[s + 0.6, "shake"], [s + 1.4, "nod"]], talk: "falcon", flip: true });
      example(s + 0.5, 120, 655);
    });
    endCard("D", "d", "Save <mark>this</mark>", "Save ചെയ്യൂ", ["Compare ചെയ്യുന്നത് ചോദിക്കൂ", "Value ആദ്യം, price പിന്നെ", "ഒരു small yes ചോദിക്കൂ"]);
  },
};
