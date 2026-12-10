// Reel 20: five beauty myths. Each card pops up, Dr Farsana reacts, and it flips to "False" with the fact.
const myth = (k, id, n, q, fact) => scene(k, `Myth <mark>${n}/5</mark>`, s => {
  drFarsana(270, 548, s, { scale: 0.62, moods: [[0, "thinking"], [at(id, 0.3), "calm"]] });
  mythCard(60, 260, 420, 200, q, "FALSE", fact, s + 0.1, at(id, 0.3), { mythLabel: "TRUE OR FALSE?", verdictColor: INK });
});
const REEL = {
  dark: "B",
  build() {
    scene("A", "ഈ beauty myths<br><mark>വിശ്വസിച്ചിരുന്നോ?</mark>", s => {
      ["Fair = healthy?", "Natural = safe?", "വെട്ടിയാൽ വളരും?"].forEach((w, i) => card(70 + (i % 2) * 120, 300 + i * 95, 280, w, s + 0.2 + i * 0.25, { size: 24, center: true }));
    });
    scene("B", "True or <mark>false?</mark>", s => {
      card(60, 300, 200, "TRUE", s + 0.2, { size: 34, center: true, fill: TINT });
      card(280, 300, 200, "FALSE", s + 0.35, { size: 34, center: true, fill: TINT });
      text(270, 480, "A fun guide, not a diagnosis.", at("b", 0.6), { size: 22, color: MUTED });
    });
    myth("C", "c", 1, "Fair skin = healthy skin", "Healthy skin-ന് ഒരു നിറമില്ല. Even tone, glow.");
    myth("D", "d", 2, "Natural products-ന് reaction ഇല്ല", "Natural ആയാലും patch test നിർബന്ധം.");
    myth("E", "e", 3, "മുടി വെട്ടിയാൽ വേഗം വളരും", "വളർച്ച scalp-ൽ നിന്ന്. Trim അറ്റം പൊട്ടൽ കുറയ്ക്കും.");
    myth("F", "f", 4, "Oily skin-ന് moisturiser വേണ്ട", "Oily skin-നും light moisturiser വേണം.");
    myth("G", "g", 5, "Melasma ഒറ്റ രാത്രിയിൽ മാറും", "Patience-ഉം long-term care-ഉം വേണം.");
    scene("H", "ഏതാണ് നിങ്ങൾ<br><mark>വിശ്വസിച്ചത്?</mark>", s => {
      chat(60, 300, 300, "ഞാൻ #3 വിശ്വസിച്ചിരുന്നു", s + 0.2, { size: 22 });
      chat(180, 400, 300, "എനിക്ക് #2!", s + 0.6, { size: 22, side: "right", fill: TINT });
      big(270, 580, "Comment ചെയ്യൂ", at("h", 0.55), { size: 36 });
    });
    endCard("Z", "z", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["നിറമല്ല, healthy skin", "Natural-ഉം patch test", "Oily skin-നും moisturiser"]);
  },
};
