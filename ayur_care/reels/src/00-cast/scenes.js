// Character sheet, not a reel: shows drFarsana's moods, a SAY THIS card and the end card in this page's theme.
const REEL = {
  dark: "B",
  build() {
    scene("A", "<mark>Dr Farsana</mark> പറയുന്നു", s => {
      drFarsana(270, 430, s, { scale: 1.5, moods: [[0, "calm"], [s + 1.2, "happy"]] });
    });
    scene("B", "Moods, <mark>dark scene</mark>", s => {
      [["calm", 95], ["happy", 215], ["worried", 335], ["stern", 455]].forEach(([m, x]) => { drFarsana(x, 340, s, { scale: 0.62, moods: m }); text(x, 460, m, s + 0.3, { size: 18 }); });
      [["thinking", 155]].forEach(([m, x]) => { drFarsana(x, 540, s, { scale: 0.62, moods: m }); text(x, 660, m, s + 0.3, { size: 18 }); });
      bubble(260, 520, 230, 60, "Patch test മറക്കരു", s + 0.5);
    });
    scene("C", "<mark>Say</mark> this", s => {
      sayThis(52, 290, 436, "ചെറുചൂടുള്ള എണ്ണ, scalp-ൽ മൃദുവായി.", s + 0.2, true, { size: 21 });
      sayThis(52, 440, 436, "രാത്രി മുഴുവൻ കട്ടിയായി എണ്ണ.", s + 0.5, false, { size: 21 });
      tick(440, 560, s + 0.8); cross(100, 600, s + 0.9, 14);
      example(s + 0.5);
    });
    endCard("D", "d", "Save <mark>this</mark>", "Save ചെയ്യൂ / Follow ചെയ്യൂ", ["എണ്ണ ചെറുതായി ചൂടാക്കൂ", "Scalp-ൽ മൃദുവായി massage", "Patch test ആദ്യം"]);
  },
};
