// Reel 17: give-get negotiation. Every discount is a trade.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "വാങ്ങാതെ<br><mark>കൊടുക്കരുത്</mark>", s => {
      card(60, 320, 180, "Discount", s + 0.2, { size: 26, center: true });
      arrow("M250,350H290", [290, 350], 0, s + 0.5);
      card(300, 320, 180, "?", at("a", 0.5), { size: 34, center: true, fill: TINT });
    });
    scene("B", "Free <mark>discount</mark>", s => {
      F(s, { moods: "stern", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 300, 330, "ശരി sir, 10% കുറയ്ക്കാം.", s + 0.2, false, { size: 24 });
      chat(40, 440, 300, "ഇനിയും കുറയും.", at("b", 0.6), { size: 23, meta: "Customer ചിന്തിക്കുന്നു" });
    });
    scene("C", "Trade, <mark>surrender അല്ല</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.4), "point"]] });
      card(40, 300, 150, "Give", s + 0.2, { size: 26, center: true });
      card(220, 300, 150, "Get", at("c", 0.35), { size: 26, center: true, fill: TINT, color: GOOD });
      arrow("M195,330H215", [215, 330], 0, at("c", 0.3));
    });
    scene("D", "പകരം <mark>ചോദിക്കാൻ</mark>", s => {
      F(s, { poses: "point", moods: "happy" });
      ["Advance payment", "Longer contract", "Referral", "Case study"].forEach((w, i) => card(40, 285 + i * 72, 280, w, at("d", 0.1 + i * 0.2), { size: 22, center: true, fill: TINT }));
    });
    scene("E", "എങ്ങനെ <mark>പറയാം</mark>", s => {
      F(s, { poses: "point", head: [[at("e", 0.85), "nod"]] });
      sayThis(40, 300, 330, "10% ചെയ്യാം, 12 മാസത്തെ contract ആണെങ്കിൽ. OK ആണോ?", s + 0.2, true, { size: 23 });
    });
    scene("F", "ഉടനെ <mark>yes</mark> വേണ്ട", s => {
      F(s, { poses: "cross", moods: "thinking" });
      row(40, 300, 330, "ഉടനെ yes", s + 0.2, false, { size: 23 });
      row(40, 380, 330, "\"പകരം എന്ത്?\"", at("f", 0.5), true, { size: 23 });
    });
    scene("G", "Cash flow +<br><mark>respect</mark>", s => {
      F(s, { poses: "cross", moods: "happy", head: [[at("g", 0.6), "nod"]] });
      card(40, 300, 330, "Advance-ന് പകരം 5%", s + 0.2, { size: 24, center: true, fill: TINT });
      row(40, 412, 330, "Cash flow", at("g", 0.45), true);
      row(40, 482, 330, "Respect", at("g", 0.7), true);
      example(s + 0.3, 370, 575);
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save ചെയ്യൂ", ["ഉടനെ yes പറയരുത്", "പകരം എന്ത്? ചോദിക്കൂ", "Discount = trade"]);
  },
};
