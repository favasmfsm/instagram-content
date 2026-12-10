// Reel 30: premature greying, the causes and what slows it down. Dr Farsana at the causes and the result.
const DR = (s, o = {}) => drFarsana(110, 450, s, { scale: 0.85, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "25-ൽ<br><mark>നര?</mark>", s => {
      big(270, 430, "25", s + 0.1, { size: 150 });
      [150, 200, 250, 300, 350, 400].forEach((x, i) => pen(`M${x},610q22,-50 0,-110`, s + 0.4 + i * 0.08, { color: i === 3 ? PAPER === "#ffffff" ? MUTED : "#f3f7ef" : MUTED, w: i === 3 ? 6 : 4, dur: 0.4 }));
    });
    scene("B", "<mark>പറിക്കണോ?</mark>", s => {
      card(60, 300, 420, "ഒരു നര കണ്ടു → പറിച്ചു", s + 0.1, { size: 24, center: true });
      big(270, 530, "കൂടുതൽ നരയ്ക്കുമോ?", at("b", 0.45), { size: 34 });
    });
    scene("C", "<mark>കാരണങ്ങൾ</mark>", s => {
      DR(s, { moods: [[0, "thinking"], [at("c", 0.4), "calm"]] });
      ["Genetics", "B12, iron കുറവ്", "Stress", "ഉറക്കക്കുറവ്", "Pitta"].forEach((w, i) => card(250, 285 + i * 64, 240, w, at("c", 0.1 + i * 0.13), { size: 20, center: true, fill: i === 4 ? TINT : PAPER }));
    });
    scene("D", "പറിച്ചാൽ<br><mark>കൂടുമോ?</mark>", s => {
      mythCard(60, 280, 420, 230, "ഒരു നര പറിച്ചാൽ കൂടുതൽ നരയ്ക്കും", "FALSE", "പക്ഷേ പറിക്കുന്നത് follicle-നെ കേടാക്കും.", s + 0.1, at("d", 0.35), { mythLabel: "TRUE OR FALSE?", verdictColor: INK });
    });
    scene("E", "Plate-ൽ<br><mark>ചേർക്കാം</mark>", s => {
      ["ദിവസവും നെല്ലിക്ക", "കറിവേപ്പില", "മുരിങ്ങയില", "എള്ള്", "ഇലക്കറികൾ"].forEach((w, i) => card(i === 0 ? 50 : 50 + ((i - 1) % 2) * 225, i === 0 ? 290 : 362 + Math.floor((i - 1) / 2) * 72, i === 0 ? 440 : 215, w, s + 0.15 + i * 0.15, { size: 21, center: true, fill: i === 0 ? TINT : PAPER }));
      leaf(140, 570, 1.1, -20, at("e", 0.7)); leaf(390, 570, 1.1, 200, at("e", 0.75));
    });
    scene("F", "കറിവേപ്പില<br><mark>എണ്ണ</mark>", s => {
      oilBowl(270, 320, 1.4, s + 0.1);
      card(60, 380, 420, "ആഴ്ചയിൽ 2 തവണ", s + 0.3, { size: 24, center: true });
      card(60, 460, 420, "പുതിയ എണ്ണ? Patch test", at("f", 0.35), { size: 21, center: true, fill: TINT, color: ACCENT });
      row(60, 545, 420, "B12, iron levels check ചെയ്യുക", at("f", 0.7), true, { size: 21 });
    });
    scene("G", "അത് <mark>OK</mark> ആണ്", s => {
      DR(s, { moods: "happy" });
      card(250, 290, 240, "Genetic നര പൂർണ്ണമായി മാറില്ല", s + 0.2, { size: 20, center: true });
      big(370, 470, "OK", at("g", 0.3), { size: 72 });
      card(250, 510, 240, "Habits പതുക്കെയാക്കും", at("g", 0.6), { size: 20, center: true, fill: TINT });
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["നര പറിക്കരുത്", "നെല്ലിക്ക, കറിവേപ്പില, എള്ള്", "B12, iron check ചെയ്യുക"]);
  },
};
