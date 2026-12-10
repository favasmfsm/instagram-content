// Reel 18: sleep as a free beauty treatment, with a simple night routine.
const REEL = {
  dark: "ABG",
  build() {
    scene("A", "ഉറക്കം: ഒരു<br><mark>free beauty treatment</mark>", s => {
      moon(270, 430, 90, s + 0.1);
      for (const [x, y, t] of [[130, 320, 0.4], [420, 300, 0.55], [400, 540, 0.7], [140, 540, 0.85]]) pop(x, y, s + t, () => text(x, y, "✦", 0, { size: 30, color: ACCENT }));
      text(330, 360, "z", s + 0.9, { size: 34, color: INK, weight: 700 }); text(360, 330, "z", s + 1.1, { size: 26, color: INK, weight: 700 });
    });
    scene("B", "Late nights<br><mark>മുഖത്ത് കാണാം</mark>", s => {
      clock(140, 330, 54, 2, 0, s + 0.1, { fill: PAPER });
      ["Dullness", "Dark circles", "Hair fall"].forEach((w, i) => card(220, 290 + i * 80, 260, w, at("b", 0.45 + i * 0.15), { size: 24, center: true }));
    });
    scene("C", "ഉറങ്ങുമ്പോൾ<br><mark>skin repair</mark>", s => {
      drFarsana(120, 440, s, { scale: 0.9, moods: "happy" });
      card(240, 300, 250, "Skin: repair", at("c", 0.15), { size: 24, center: true, fill: TINT });
      card(240, 390, 250, "Hair follicles: വിശ്രമം", at("c", 0.55), { size: 22, center: true, fill: TINT });
      moon(370, 540, 34, at("c", 0.7));
    });
    scene("D", "<mark>10 PM</mark>-ന് മുൻപ്", s => {
      drFarsana(110, 450, s, { scale: 0.85 });
      clock(360, 380, 86, 10, 0, s + 0.2);
      card(250, 500, 240, "Dinacharya: നേരത്തെ ഉറങ്ങുക, നേരത്തെ ഉണരുക", at("d", 0.3), { size: 18, fill: TINT });
    });
    scene("E", "1 മണിക്കൂർ മുൻപ്<br><mark>screens off</mark>", s => {
      drFarsana(110, 450, s, { scale: 0.85 });
      phone(310, 290, 110, 190, s + 0.2);
      cross(365, 385, at("e", 0.3), 30);
      row(250, 510, 240, "Dinner നേരത്തെ, ലഘുവായി", at("e", 0.6), true, { size: 18 });
    });
    scene("F", "ഉള്ളംകാലിൽ<br><mark>foot massage</mark>", s => {
      drFarsana(110, 450, s, { scale: 0.85, moods: "happy" });
      pen("M330,320 C300,320 296,420 310,470 C320,510 380,520 390,480 C400,430 380,330 350,320 Z", s + 0.2, { fill: "#e8efe5", color: INK, w: 3.5, dur: 0.6 });
      oilBowl(440, 420, 0.6, s + 0.5); drop(345, 410, 0.6, at("f", 0.3));
      card(250, 520, 240, "പുതിയ എണ്ണ? Patch test", at("f", 0.6), { size: 19, center: true, fill: TINT, color: ACCENT });
    });
    scene("G", "ഒരേ സമയം,<br><mark>എല്ലാ ദിവസവും</mark>", s => {
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((d, i) => { const x = 80 + i * 63; text(x, 340, d, s + 0.1 + i * 0.06, { size: 17, color: MUTED }); moon(x, 395, 20, s + 0.15 + i * 0.06); });
      big(270, 530, "₹0", at("g", 0.55), { size: 90 });
    });
    endCard("Z", "z", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["10 PM-ന് മുൻപ് ഉറക്കം", "1 മണിക്കൂർ മുൻപ് screens off", "Dinner നേരത്തെ, ലഘുവായി"]);
  },
};
