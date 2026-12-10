// Reel 11: "Price കൂടുതലാണ്." Don't discount: ask, make it small, show the loss.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "AH",
  build() {
    scene("A", "\"Price<br><mark>കൂടുതലാണ്.\"</mark>", s => {
      customer(130, 420, s, { scale: 0.9, moods: "stern" });
      chat(230, 300, 260, "Price കൂടുതലാണ്.", s + 0.3, { size: 26 });
      big(360, 560, "?", at("a", 0.6), { size: 110 });
    });
    scene("B", "<mark>Discount</mark> കൊടുക്കല്ലേ", s => {
      F(s, { moods: "stern", poses: "cross", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 290, 330, "ശരി sir, 10% discount തരാം.", s + 0.2, false, { size: 22 });
      card(40, 420, 150, "Margin ↓", at("b", 0.45), { size: 22, center: true });
      card(210, 420, 160, "Next deal ↓", at("b", 0.65), { size: 22, center: true });
    });
    scene("C", "Price അല്ല<br><mark>problem</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.3), "point"]] });
      ["Value", "Risk", "Timing"].forEach((w, i) => card(40, 290 + i * 84, 300, w, at("c", 0.35 + i * 0.15), { size: 28, center: true, fill: i === 0 ? TINT : PAPER }));
    });
    scene("D", "1. <mark>ചോദിക്കൂ</mark>", s => {
      F(s, { poses: "point", moods: "calm", head: [[at("d", 0.8), "nod"]] });
      sayThis(40, 300, 330, "Sir, ഏത് quote-മായിട്ടാണ് compare ചെയ്യുന്നത്? അതിൽ എന്തൊക്കെ include ആണ്?", s + 0.2, true, { size: 22 });
    });
    scene("E", "2. <mark>ചെറുതാക്കൂ</mark>", s => {
      F(s, { poses: "point", moods: "happy" });
      card(40, 290, 300, "₹36,000", s + 0.2, { size: 34, center: true });
      pen("M80,330h220", at("e", 0.6), { color: BAD, w: 6 });
      sayThis(40, 420, 330, "ദിവസം ഏകദേശം ₹100 sir.", at("e", 0.1), true, { size: 24 });
      example(s + 0.3, 370, 560);
    });
    scene("F", "3. <mark>Loss കാണിക്കൂ</mark>", s => {
      F(s, { poses: "point", head: [[at("f", 0.75), "nod"]] });
      const h = card(40, 290, 330, "5 orders miss = ₹40,000 / മാസം", s + 0.2, { size: 23, color: BAD });
      const h2 = card(40, 290 + h + 16, 330, "ഇതിന്: ₹3,000 / മാസം", at("f", 0.55), { size: 23, color: GOOD, fill: TINT });
      example(s + 0.3, 370, 290 + h + h2 + 46);
    });
    scene("G", "Price മാറിയില്ല.<br><mark>കാഴ്ച മാറി.</mark>", s => {
      F(s, { poses: "cross", moods: "happy" });
      card(40, 300, 330, "Discount വേണോ? പകരം എന്തെങ്കിലും വാങ്ങൂ.", at("g", 0.55), { size: 23, fill: TINT, color: ACCENT });
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Price objection scripts");
  },
};
