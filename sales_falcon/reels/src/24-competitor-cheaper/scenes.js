// Reel 24: "the competitor is cheaper". Don't attack them: ask, compare like for like, lead with what only you have.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "AC",
  build() {
    scene("A", "\"അവർക്ക്<br><mark>ഇതിലും കുറവാണ്\"</mark>", s => {
      customer(130, 420, s, { scale: 0.9, moods: "calm" });
      card(240, 300, 240, "Them: ₹4.2 L", s + 0.3, { size: 24, center: true, color: GOOD });
      card(240, 380, 240, "You: ₹4.8 L", s + 0.5, { size: 24, center: true, color: BAD });
      example(s + 0.3, 480, 500);
    });
    scene("B", "Competitor-നെ<br><mark>കുറ്റം പറയല്ലേ</mark>", s => {
      F(s, { moods: "stern", poses: "cross", head: [[at("b", 0.12), "shake"]] });
      sayThis(40, 300, 330, "അവരുടെ quality മോശമാണ് sir.", s + 0.2, false, { size: 22 });
    });
    scene("C", "Cheaper അല്ല.<br><mark>Clearer.</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.5), "point"]], moods: "happy" });
      big(200, 380, "Cheaper", s + 0.2, { size: 50, color: MUTED });
      pen("M80,366h240", at("c", 0.35), { color: BAD, w: 6 });
      big(200, 490, "Clearer", at("c", 0.55), { size: 60 });
    });
    scene("D", "1. <mark>ആദ്യം ചോദിക്കൂ</mark>", s => {
      F(s, { poses: "point", head: [[at("d", 0.8), "nod"]] });
      sayThis(40, 300, 330, "നല്ലത്. അവരുടെ offer-ൽ എന്തൊക്കെയാണ് ഉള്ളത്?", s + 0.2, true, { size: 23 });
    });
    scene("E", "2. <mark>Like for like</mark>", s => {
      F(s, { poses: "point" });
      ["Delivery time", "Installation", "Support", "Warranty"].forEach((w, i) => row(40, 286 + i * 64, 330, w, at("e", 0.05 + i * 0.12), true, { size: 21 }));
    });
    scene("F", "3. <mark>നിങ്ങൾക്ക് മാത്രം</mark>", s => {
      F(s, { poses: "point", moods: "happy" });
      big(170, 370, "48 hrs", s + 0.2, { size: 70 });
      sayThis(40, 420, 330, "ഞങ്ങൾ 48 മണിക്കൂറിൽ site-ൽ എത്തും. നിങ്ങളുടെ factory-ക്ക് അത് എത്ര important ആണ്?", at("f", 0.2), true, { size: 20 });
      example(s + 0.3, 480, 300);
    });
    scene("G", "Margin കളഞ്ഞ്<br><mark>ജയിക്കേണ്ട</mark>", s => {
      F(s, { poses: "cross", moods: "calm", head: [[at("g", 0.85), "nod"]] });
      card(40, 300, 330, "Lowest price മാത്രം വേണോ? Politely വിടൂ.", s + 0.3, { size: 23, fill: TINT, color: ACCENT });
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Competitor scripts");
  },
};
