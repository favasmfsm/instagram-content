// Reel 38: the angry customer call. Listen, repeat, own it, fix with a date.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "Customer<br><mark>ദേഷ്യത്തിലാണ്</mark>", s => {
      customer(150, 430, s, { scale: 0.9, moods: "stern" });
      chat(250, 300, 240, "ഇത് മൂന്നാമത്തെ തവണയാണ്!", s + 0.3, { size: 22 });
      big(370, 520, "ഇനി?", at("a", 0.55), { size: 44 });
    });
    scene("B", "<mark>Blame</mark> ചെയ്യല്ലേ", s => {
      F(s, { moods: "stern", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 300, 330, "അത് delivery team-ന്റെ പ്രശ്നമാണ് sir.", s + 0.2, false, { size: 23 });
      text(205, 500, "Customer പോയി.", at("b", 0.65), { size: 26, weight: 800, color: BAD, font: "var(--f-head)" });
    });
    scene("C", "ആദ്യം <mark>കേൾക്കൂ</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.5), "point"]] });
      row(40, 300, 330, "Explanation", s + 0.2, false, { size: 24 });
      row(40, 380, 330, "കേൾക്കൽ", at("c", 0.5), true, { size: 24 });
    });
    scene("D", "കേട്ട്, <mark>തിരിച്ച് പറയൂ</mark>", s => {
      F(s, { poses: "point", moods: "calm" });
      card(40, 290, 330, "ഇടയിൽ കയറരുത്", s + 0.2, { size: 23, center: true });
      sayThis(40, 400, 330, "ഞാൻ മനസ്സിലാക്കിയത് ഇതാണ്...", at("d", 0.55), true, { size: 23 });
    });
    scene("E", "<mark>Own</mark> ചെയ്യൂ", s => {
      F(s, { poses: "point", head: [[at("e", 0.85), "nod"]] });
      sayThis(40, 300, 330, "Delay ഞങ്ങളുടെ side-ൽ നിന്നാണ്, sorry. Replacement വെള്ളിയാഴ്ച 12-ന് മുൻപ് എത്തും.", s + 0.2, true, { size: 22 });
      example(s + 0.3, 370, 560);
    });
    scene("F", "<mark>Specific</mark> fix", s => {
      F(s, { poses: "point" });
      row(40, 290, 330, "\"ഞങ്ങൾ നോക്കാം\"", s + 0.1, false, { size: 22 });
      card(40, 380, 300, "എന്ത് + ആര് + ഏത് date", at("f", 0.45), { size: 20, center: true, fill: TINT });
    });
    scene("G", "Date-ന് മുൻപ്<br><mark>നിങ്ങൾ വിളിക്കൂ</mark>", s => {
      F(s, { poses: "cross", moods: "happy", head: [[at("g", 0.7), "nod"]] });
      chat(40, 300, 320, "Replacement എത്തിയോ sir?", s + 0.2, { size: 22, side: "right", fill: TINT });
      chat(40, 410, 320, "എത്തി, thank you!", at("g", 0.45), { size: 22 });
      text(205, 560, "Angry → loyal", at("g", 0.7), { size: 26, weight: 800, color: GOOD, font: "var(--f-head)" });
    });
    endCard("H", "h", "Team-ന് <mark>share</mark>", "Share ചെയ്യൂ", ["മുഴുവൻ കേൾക്കൂ", "Own ചെയ്യൂ", "Fix + date"]);
  },
};
