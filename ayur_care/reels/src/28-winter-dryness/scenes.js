// Reel 28: winter dryness for skin, scalp and heels. Dr Farsana explains Vata and the abhyanga habit.
const DR = (s, o = {}) => drFarsana(110, 450, s, { scale: 0.85, ...o });
const flake = (x, y, r, t0) => pop(x, y, t0, () => { for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3; el("path", { d: `M${x - Math.cos(a) * r},${y - Math.sin(a) * r}L${x + Math.cos(a) * r},${y + Math.sin(a) * r}`, stroke: MUTED, "stroke-width": 4, "stroke-linecap": "round" }); } });
const REEL = {
  dark: "A",
  build() {
    scene("A", "തണുപ്പിൽ skin<br><mark>മുറുകുന്നോ?</mark>", s => {
      [[150, 340, 30], [380, 320, 24], [270, 440, 44], [140, 540, 22], [400, 520, 34]].forEach(([x, y, r], i) => flake(x, y, r, s + 0.1 + i * 0.15));
    });
    scene("B", "Skin, scalp,<br><mark>heels</mark>", s => {
      ["Dry skin", "Flaky scalp", "Cracked heels"].forEach((w, i) => card(40 + i * 155, 320, 145, w, s + 0.15 + i * 0.2, { size: 20, center: true }));
      flake(170, 520, 26, at("b", 0.5)); flake(370, 540, 30, at("b", 0.6));
    });
    scene("C", "<mark>Vata</mark> കൂടുന്ന കാലം", s => {
      DR(s, { moods: [[0, "thinking"], [at("c", 0.3), "calm"]] });
      ["Dryness", "Roughness", "Cracking"].forEach((w, i) => card(250, 295 + i * 72, 240, w, at("c", 0.3 + i * 0.15), { size: 22, center: true, fill: i === 0 ? TINT : PAPER }));
      flake(370, 560, 26, at("c", 0.7));
    });
    scene("D", "10 മിനിറ്റ്<br><mark>abhyanga</mark>", s => {
      DR(s, { moods: "happy" });
      oilBowl(370, 330, 1.2, s + 0.2);
      text(370, 410, "എള്ളെണ്ണ / വെളിച്ചെണ്ണ", at("d", 0.2), { size: 20, color: ACCENT, weight: 700 });
      big(370, 500, "10 min", at("d", 0.4), { size: 46 });
      text(370, 545, "കുളിക്കുന്നതിന് മുൻപ്", at("d", 0.55), { size: 19 });
    });
    scene("E", "<mark>ഇളം ചൂട്</mark> വെള്ളം", s => {
      swapRow(50, 300, 440, "നല്ല ചൂടുവെള്ളം", "ഇളം ചൂട്, 10 min-ൽ താഴെ", s + 0.1, at("e", 0.35));
      row(50, 400, 440, "കുളി കഴിഞ്ഞ് ഉടൻ moisturiser", at("e", 0.7));
      for (let i = 0; i < 5; i++) drop(170 + i * 50, 540 + (i % 2) * 30, 0.8, s + 0.3 + i * 0.08, { fill: TINT });
    });
    scene("F", "Flakes =<br><mark>dandruff?</mark>", s => {
      mythCard(60, 280, 420, 220, "വെളുത്ത flakes എല്ലാം dandruff", "എപ്പോഴും അല്ല", "Winter-ൽ dry scalp ആകാം.", s + 0.1, at("f", 0.4), { mythLabel: "TRUE OR FALSE?", verdictColor: INK });
    });
    scene("G", "Heels: <mark>socks</mark> ഇട്ട്", s => {
      timeline(90, 310, 95, [["10 min", "ഇളം ചൂടുവെള്ളത്തിൽ", s + 0.2], ["നെയ്യ് / എണ്ണ", "", at("g", 0.4)], ["Socks ഇട്ട് ഉറങ്ങുക", "", at("g", 0.65)]]);
      moon(420, 570, 30, at("g", 0.75));
    });
    scene("H", "ഉള്ളിൽ നിന്നും<br><mark>ഈർപ്പം</mark>", s => {
      ["Soup", "കഞ്ഞി", "ഇളം ചൂടുവെള്ളം"].forEach((w, i) => card(40 + i * 155, 310, 145, w, s + 0.15 + i * 0.2, { size: 19, center: true, fill: TINT }));
      card(60, 470, 420, "പുതിയ എണ്ണ? Patch test മറക്കരുത്", at("h", 0.6), { size: 21, center: true, color: ACCENT });
    });
    endCard("I", "i", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["കുളിക്ക് മുൻപ് abhyanga", "ഇളം ചൂടുവെള്ളം, moisturiser", "Heels: എണ്ണ + socks"]);
  },
};
