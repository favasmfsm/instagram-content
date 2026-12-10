// Reel 17: what goes on the plate shows on the face. A plate fills item by item; the "go easy" items slide off. No character.
const plate = (t0, cx = 270, cy = 460, r = 150) => { pen(circ(cx, cy, r), t0, { fill: PAPER, color: INK, w: 4, dur: 0.5 }); pen(circ(cx, cy, r - 24), t0 + 0.2, { color: MUTED, w: 2, dur: 0.5 }); };
const chip = (x, y, label, t0, r = 46, fill = TINT) => pop(x, y, t0, () => { el("circle", { cx: x, cy: y, r, fill, stroke: INK, "stroke-width": 3 }); text(x, y + 7, label, 0, { size: 18, weight: 700 }); });
const REEL = {
  dark: "A",
  build() {
    scene("A", "നിങ്ങളുടെ plate<br><mark>മുഖത്ത് കാണാം</mark>", s => {
      plate(s + 0.05);
      chip(215, 420, "നെല്ലിക്ക", s + 0.5); chip(325, 420, "ഇലക്കറി", s + 0.7); chip(270, 515, "വെള്ളം", s + 0.9);
    });
    scene("B", "Creams മാറ്റി,<br><mark>plate അതേപടി</mark>", s => {
      card(60, 300, 420, "Cream 1 → 2 → 3", s + 0.1, { size: 23, center: true });
      plate(at("b", 0.4), 270, 510, 95);
      chip(225, 510, "Fried", at("b", 0.55), 40, PAPER); chip(315, 510, "Sugar", at("b", 0.65), 40, PAPER);
    });
    scene("C", "അടുക്കളയിൽ<br><mark>തന്നെ ഉണ്ട്</mark>", s => {
      plate(s + 0.05);
      leaf(160, 330, 1.1, -30, s + 0.4); leaf(330, 600, 1.1, 160, s + 0.55); leaf(400, 320, 0.9, 40, s + 0.7);
    });
    scene("D", "1. <mark>നെല്ലിക്ക</mark>", s => {
      plate(s + 0.05);
      chip(270, 420, "നെല്ലിക്ക", s + 0.3, 60);
      text(270, 525, "Vitamin C", at("d", 0.3), { size: 28, color: ACCENT, weight: 800 });
      text(270, 560, "മിതമായി", at("d", 0.6), { size: 20 });
    });
    scene("E", "2. <mark>Seasonal</mark> fruits", s => {
      plate(s + 0.05);
      chip(205, 420, "പേരക്ക", s + 0.3, 50); chip(335, 420, "പപ്പായ", at("e", 0.2), 50); chip(270, 530, "മാങ്ങ", at("e", 0.3), 50);
    });
    scene("F", "ഇലക്കറി,<br><mark>protein</mark>", s => {
      plate(s + 0.05);
      [[190, 400, "ഇലക്കറി"], [350, 400, "പരിപ്പ്"], [270, 462, "പയർ"], [190, 525, "മുട്ട"], [350, 525, "മീൻ"]].forEach(([x, y, w], i) => chip(x, y, w, s + 0.2 + i * 0.25, 44));
      drop(470, 560, 0.9, at("f", 0.75), { fill: TINT });
      text(470, 610, "വെള്ളം", at("f", 0.78), { size: 18, weight: 700 });
    });
    scene("G", "കുറയ്ക്കുക:<br><mark>fried, sugar</mark>", s => {
      plate(s + 0.05, 270, 430, 120);
      [[215, 405, "Fried"], [325, 405, "എരിവ്"], [270, 480, "Sugar"]].forEach(([x, y, w], i) => slide(330, 0, at("g", 0.45 + i * 0.08), at("g", 0.7 + i * 0.08), () => chip(x, y, w, s + 0.2 + i * 0.12, 40, PAPER)));
      card(60, 575, 420, "Ghee മിതമായി", at("g", 0.4), { size: 21, center: true, fill: TINT });
    });
    scene("H", "ഒരു മാറ്റം<br><mark>മതി</mark>", s => {
      plate(s + 0.05, 270, 430, 120);
      big(270, 455, "+1", at("h", 0.2), { size: 80 });
      card(60, 575, 420, "ഇന്നത്തെ plate-ൽ എന്ത്?", at("h", 0.5), { size: 21, center: true, fill: TINT });
    });
    endCard("I", "i", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["നെല്ലിക്ക, seasonal fruits", "ഇലക്കറി, protein, വെള്ളം", "Fried, sugar കുറയ്ക്കുക"]);
  },
};
