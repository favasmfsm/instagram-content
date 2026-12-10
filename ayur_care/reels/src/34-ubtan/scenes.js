// Reel 34: ubtan, the 3-ingredient face pack done right. Dr Farsana reacts to lemon and closes on the patch test.
const DR = (s, o = {}) => drFarsana(110, 450, s, { scale: 0.85, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "അമ്മൂമ്മയുടെ<br><mark>face pack</mark>", s => {
      oilBowl(270, 450, 1.9, s + 0.1);
      leaf(120, 560, 1.1, -20, s + 0.5); leaf(380, 560, 1.1, 200, s + 0.6); leaf(250, 330, 0.9, 30, s + 0.7);
    });
    scene("B", "Lemon =<br><mark>glow?</mark>", s => {
      DR(s, { moods: [[0, "thinking"], [at("b", 0.4), "calm"]] });
      row(250, 300, 240, "Lemon", s + 0.2, false);
      card(250, 380, 240, "Irritation, sun-ൽ പാടുകൾ", at("b", 0.5), { size: 20, center: true });
      big(370, 570, "അല്ല.", at("b", 0.3), { size: 56 });
    });
    scene("C", "3 ingredients,<br><mark>15 min</mark>", s => {
      big(270, 430, "3", s + 0.1, { size: 150 });
      text(270, 500, "ingredients", s + 0.35, { size: 28, weight: 700 });
      text(270, 560, "15 മിനിറ്റ്", at("c", 0.5), { size: 30, color: ACCENT, weight: 800 });
    });
    scene("D", "1. <mark>Base</mark>", s => {
      card(60, 290, 420, "2 സ്പൂൺ കടലമാവ്", s + 0.1, { size: 26, center: true, fill: TINT });
      oilBowl(270, 420, 1.6, s + 0.3);
      card(60, 520, 420, "Sensitive skin: ചെറുപയർ പൊടി", at("d", 0.55), { size: 21, center: true });
    });
    scene("E", "2. <mark>ഒരു നുള്ള്</mark> മഞ്ഞൾ", s => {
      drop(270, 320, 0.6, s + 0.3, { fill: "#d5b78d" });
      oilBowl(270, 390, 1.6, s + 0.1);
      card(60, 470, 420, "കസ്തൂരി മഞ്ഞൾ: ഒരു നുള്ള് മാത്രം", at("e", 0.2), { size: 22, center: true, fill: TINT });
      text(270, 590, "കൂടുതലായാൽ മഞ്ഞ നിറം നിൽക്കും", at("e", 0.55), { size: 20, color: ACCENT, weight: 700 });
    });
    scene("F", "3. <mark>Skin type</mark> നോക്കി", s => {
      [["Dry skin", "പാൽ / തൈര്"], ["Oily skin", "റോസ് വാട്ടർ"], ["Sensitive", "തണുത്ത പാൽ"]].forEach(([a, b], i) => {
        card(50, 300 + i * 80, 170, a, at("f", 0.05 + i * 0.3), { size: 20, center: true });
        card(230, 300 + i * 80, 260, b, at("f", 0.12 + i * 0.3), { size: 20, center: true, fill: TINT });
      });
    });
    scene("G", "Apply,<br><mark>മൃദുവായി</mark> കഴുകുക", s => {
      row(50, 300, 440, "കണ്ണിന് ചുറ്റും ഒഴിവാക്കുക", s + 0.1);
      big(270, 470, "10–15 min", at("g", 0.3), { size: 52 });
      row(50, 520, 440, "ഉണങ്ങും മുൻപ് മൃദുവായി കഴുകുക", at("g", 0.6));
    });
    scene("H", "ആഴ്ചയിൽ<br><mark>1–2 തവണ</mark>", s => {
      DR(s, { moods: "happy" });
      big(370, 370, "1–2×", s + 0.2, { size: 64 });
      text(370, 412, "ആഴ്ചയിൽ", s + 0.35, { size: 22 });
      card(250, 460, 240, "24 മണിക്കൂർ patch test ആദ്യം", at("h", 0.45), { size: 20, center: true, fill: TINT, color: ACCENT });
    });
    endCard("I", "i", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["കടലമാവ് / ചെറുപയർ", "ഒരു നുള്ള് കസ്തൂരി മഞ്ഞൾ", "Lemon വേണ്ട, patch test ആദ്യം"]);
  },
};
