// Reel 36: water the Ayurvedic way. Three myth cards flip to "False" while Dr Farsana reacts; then three Kerala waters.
const glass = (x, y, t0, fill) => pop(x, y, t0, () => {
  el("path", { d: `M${x - 26},${y - 15}L${x - 20},${y + 50}H${x + 20}L${x + 26},${y - 15}Z`, fill });
  el("path", { d: `M${x - 30},${y - 55}L${x - 22},${y + 50}H${x + 22}L${x + 30},${y - 55}`, fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" });
});
const myth = (k, id, n, q, fact) => scene(k, `Myth <mark>${n}/3</mark>`, s => {
  drFarsana(270, 548, s, { scale: 0.62, moods: [[0, "thinking"], [at(id, 0.3), "calm"]] });
  mythCard(60, 260, 420, 200, q, "FALSE", fact, s + 0.1, at(id, 0.3), { mythLabel: "TRUE OR FALSE?", verdictColor: INK });
});
const REEL = {
  dark: "B",
  build() {
    scene("A", "8 glass<br><mark>ഐസ് വെള്ളം?</mark>", s => {
      for (let i = 0; i < 8; i++) glass(150 + (i % 4) * 80, 360 + Math.floor(i / 4) * 140, s + 0.1 + i * 0.1, TINT);
    });
    scene("B", "True or <mark>false?</mark>", s => {
      card(60, 300, 200, "TRUE", s + 0.2, { size: 34, center: true, fill: TINT });
      card(280, 300, 200, "FALSE", s + 0.35, { size: 34, center: true, fill: TINT });
      text(270, 480, "A fun guide, not a diagnosis.", at("b", 0.6), { size: 22, color: MUTED });
    });
    myth("C", "c", 1, "ഐസ് വെള്ളം കൂടുതൽ നല്ലത്", "ഇളം ചൂടോ room temperature-ഓ ആണ് നല്ലത്.");
    myth("D", "d", 2, "ഒറ്റയടിക്ക് ഒരു bottle മതി", "ഇരുന്ന്, പതുക്കെ, ദിവസം മുഴുവൻ sip ചെയ്യുക.");
    myth("E", "e", 3, "ഭക്ഷണത്തോടൊപ്പം ധാരാളം വെള്ളം", "Small sips. 30 മിനിറ്റ് മുൻപോ ശേഷമോ.");
    scene("F", "Try <mark>ചെയ്യൂ</mark>", s => {
      [["ജീരകവെള്ളം", "ദഹനത്തിന്", "#d5b78d"], ["പതിമുഖം", "Cooling", "#8baf83"], ["ചുക്കുവെള്ളം", "തണുപ്പിൽ", TINT]].forEach(([w, d, f], i) => {
        const x = 110 + i * 160, t = at("f", 0.1 + i * 0.25);
        glass(x, 400, t, f);
        text(x, 500, w, t + 0.1, { size: 21, weight: 700 });
        text(x, 532, d, t + 0.15, { size: 18, color: ACCENT, weight: 700 });
      });
    });
    scene("G", "ശരീരം<br><mark>കേൾക്കൂ</mark>", s => {
      row(60, 300, 420, "ഇളം മഞ്ഞ urine", s + 0.15);
      row(60, 370, 420, "Soft lips", at("g", 0.2));
      row(60, 440, 420, "Steady energy", at("g", 0.35));
      text(270, 570, "ആവശ്യം ഓരോരുത്തർക്കും വ്യത്യസ്തം", at("g", 0.6), { size: 21, color: ACCENT, weight: 700 });
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["ഇളം ചൂട് / room temp", "ഇരുന്ന്, പതുക്കെ sip", "ഭക്ഷണത്തിനൊപ്പം small sips"]);
  },
};
