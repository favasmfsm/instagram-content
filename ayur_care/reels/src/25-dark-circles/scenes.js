// Reel 25: dark circles, the causes and what actually helps. Dr Farsana explains the causes and the three habits.
const DR = (s, o = {}) => drFarsana(110, 450, s, { scale: 0.85, ...o });
const eye = (x, t0) => { pen(`M${x - 50},420Q${x},380 ${x + 50},420Q${x},458 ${x - 50},420Z`, t0, { fill: PAPER, color: INK, w: 3.5, dur: 0.4 }); pop(x, 420, t0 + 0.3, () => el("circle", { cx: x, cy: 420, r: 12, fill: INK })); };
const REEL = {
  dark: "A",
  build() {
    scene("A", "Concealer അല്ല<br><mark>ഉത്തരം</mark>", s => {
      eye(200, s + 0.1); eye(340, s + 0.2);
      pen("M155,455Q200,490 245,455", s + 0.6, { color: MUTED, w: 9, dur: 0.4 });
      pen("M295,455Q340,490 385,455", s + 0.7, { color: MUTED, w: 9, dur: 0.4 });
    });
    scene("B", "എന്തുകൊണ്ട്<br><mark>വരുന്നു?</mark>", s => {
      card(60, 300, 420, "Concealer = മറയ്ക്കൽ മാത്രം", s + 0.1, { size: 23, center: true });
      big(270, 540, "Why?", at("b", 0.45), { size: 72 });
    });
    scene("C", "<mark>കാരണങ്ങൾ</mark>", s => {
      DR(s, { moods: [[0, "thinking"], [at("c", 0.3), "calm"]] });
      ["Genetic", "ഉറക്കക്കുറവ്", "Screen", "Dehydration", "കണ്ണ് തിരുമ്മൽ"].forEach((w, i) => card(250, 285 + i * 64, 240, w, at("c", 0.15 + i * 0.15), { size: 20, center: true, fill: i === 0 ? TINT : PAPER }));
    });
    scene("D", "<mark>20-20-20</mark> rule", s => {
      DR(s);
      big(370, 380, "20 min", s + 0.2, { size: 44 });
      text(370, 425, "കഴിഞ്ഞാൽ", at("d", 0.3), { size: 20 });
      big(370, 510, "20 sec", at("d", 0.45), { size: 44 });
      text(370, 555, "ദൂരേക്ക് നോക്കുക", at("d", 0.6), { size: 21, color: ACCENT, weight: 700 });
    });
    scene("E", "ഉറക്കം +<br><mark>വെള്ളം</mark>", s => {
      DR(s, { moods: "happy" });
      moon(310, 340, 32, s + 0.2);
      big(410, 362, "7–8 h", s + 0.3, { size: 36 });
      drop(310, 445, 0.9, at("e", 0.4), { fill: TINT });
      text(410, 458, "വെള്ളം", at("e", 0.45), { size: 24, weight: 700 });
      card(250, 520, 240, "10:30-നുള്ളിൽ ഉറക്കം", at("e", 0.65), { size: 20, center: true, fill: TINT });
    });
    scene("F", "Cold compress,<br><mark>മോതിരവിരൽ</mark>", s => {
      DR(s);
      row(250, 290, 240, "5 min cold compress", s + 0.2, true, { size: 20 });
      row(250, 370, 240, "1 തുള്ളി ബദാം എണ്ണ", at("f", 0.3), true, { size: 20 });
      row(250, 450, 240, "മോതിരവിരൽ, മൃദുവായി", at("f", 0.45), true, { size: 20 });
      card(250, 540, 240, "പുതിയ എണ്ണ? Patch test ആദ്യം", at("f", 0.7), { size: 19, center: true, fill: TINT, color: ACCENT });
    });
    scene("G", "കണ്ണ്<br><mark>തിരുമ്മരുത്</mark>", s => {
      row(50, 300, 440, "കണ്ണ് തിരുമ്മൽ", s + 0.1, false);
      card(60, 390, 420, "Genetic dark circles പൂർണ്ണമായി മാറില്ല", at("g", 0.35), { size: 22, center: true });
      big(270, 590, "Habits സഹായിക്കും", at("g", 0.65), { size: 34 });
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["20-20-20 rule", "7–8 h ഉറക്കം, വെള്ളം", "Cold compress, തിരുമ്മരുത്"]);
  },
};
