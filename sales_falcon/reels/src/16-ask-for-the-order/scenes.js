// Reel 16: ask for the order. Give a choice, watch the buying signals, handle "let me think".
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "Meeting സൂപ്പർ.<br><mark>Order?</mark>", s => {
      customer(140, 430, s, { scale: 0.85, moods: "happy" });
      customer(380, 430, s + 0.2, { scale: 0.85, who: "manager", moods: "happy", flip: true });
      big(270, 300, "?", at("a", 0.55), { size: 90 });
    });
    scene("B", "ചോദിച്ചില്ലെങ്കിൽ<br><mark>= No</mark>", s => {
      F(s, { moods: "stern", poses: "cross", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 300, 330, "Sir, ആലോചിച്ചിട്ട് പറഞ്ഞാൽ മതി.", s + 0.2, false, { size: 22 });
    });
    scene("C", "Yes/No അല്ല,<br><mark>choice</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.55), "point"]] });
      card(40, 300, 150, "Yes/No", s + 0.2, { size: 24, center: true });
      cross(115, 410, at("c", 0.5), 16);
      card(200, 300, 170, "A or B?", at("c", 0.6), { size: 26, center: true, fill: TINT, color: GOOD });
    });
    scene("D", "1. <mark>Choice</mark> കൊടുക്കൂ", s => {
      F(s, { poses: "point", head: [[at("d", 0.85), "nod"]] });
      const h = sayThis(40, 290, 330, "1 pack വേണോ, 3 വേണോ?", s + 0.2, true, { size: 23 });
      sayThis(40, 290 + h + 28, 330, "ഏത് date-ൽ start ചെയ്യാം?", at("d", 0.5), true, { size: 23 });
    });
    scene("E", "2. <mark>Signals</mark> കാണൂ", s => {
      F(s, { poses: "point", moods: "happy" });
      chat(40, 290, 320, "Delivery എപ്പോൾ?", s + 0.2, { size: 23 });
      chat(40, 380, 320, "Payment terms?", at("e", 0.35), { size: 23 });
      big(165, 540, "ഇപ്പോൾ ചോദിക്കൂ", at("e", 0.65), { size: 26 });
    });
    scene("F", "3. <mark>\"ആലോചിക്കട്ടെ\"</mark>", s => {
      chat(40, 290, 320, "ഞാൻ ഒന്ന് ആലോചിക്കട്ടെ.", s + 0.1, { size: 22 });
      sayThis(40, 400, 330, "തീർച്ചയായും. Price ആണോ timing ആണോ ആലോചിക്കാനുള്ളത്?", at("f", 0.3), true, { size: 21 });
      F(s, { poses: "point", moods: "thinking" });
    });
    scene("G", "Date <mark>lock</mark>", s => {
      F(s, { poses: "cross", moods: [[0, "calm"], [at("g", 0.8), "happy"]], head: [[at("g", 0.85), "nod"]] });
      chat(40, 290, 320, "Timing ആണ്, March-ൽ budget വരും.", s + 0.1, { size: 22 });
      chat(60, 390, 310, "എങ്കിൽ March 3-ന് start date lock ചെയ്യട്ടേ?", at("g", 0.45), { size: 22, side: "right", fill: TINT });
      example(s + 0.3, 370, 560);
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save ചെയ്യൂ", ["Yes/No അല്ല, choice", "Signals വന്നാൽ ചോദിക്കൂ", "\"Price ആണോ timing ആണോ?\""]);
  },
};
