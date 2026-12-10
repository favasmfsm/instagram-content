// Reel 07: what melasma is, its triggers, and the three habits that help. Dr Farsana from the triggers to the result.
const DR = (s, o = {}) => drFarsana(110, 450, s, { scale: 0.85, ...o });
const REEL = {
  dark: "B",
  build() {
    scene("A", "ഈ dark patches<br><mark>Melasma ആകാം</mark>", s => {
      pen(circ(270, 450, 125), s + 0.05, { fill: PAPER, color: INK, w: 4, dur: 0.6 });
      for (const [x, y] of [[225, 425], [315, 425]]) pop(x, y, s + 0.4, () => el("circle", { cx: x, cy: y, r: 7, fill: INK }));
      pen("M240,505q30,18 60,0", s + 0.5, { color: INK, w: 3.5, dur: 0.3 });
      for (const [x, y, rx, ry, t] of [[195, 470, 30, 18, 0.7], [345, 470, 30, 18, 0.85], [270, 365, 40, 14, 1.0], [270, 488, 22, 7, 1.15]])
        pop(x, y, s + t, () => el("ellipse", { cx: x, cy: y, rx, ry, fill: MUTED, opacity: 0.55 }));
    });
    scene("B", "Sunscreen ഉണ്ടായിട്ടും<br><mark>കൂടുന്നോ?</mark>", s => {
      row(60, 310, 420, "Sunscreen ഉപയോഗിക്കുന്നു", s + 0.1, true, { size: 23 });
      big(270, 520, "Patches കൂടുന്നു", at("b", 0.5), { size: 44 });
    });
    scene("C", "3 areas,<br><mark>4 triggers</mark>", s => {
      DR(s, { moods: [[0, "thinking"], [at("c", 0.4), "calm"]] });
      text(370, 300, "കവിൾ · നെറ്റി · മേൽചുണ്ട്", s + 0.2, { size: 19, color: ACCENT, weight: 700 });
      ["Sun", "Hormones", "അടുക്കളയിലെ ചൂട്", "Family history"].forEach((w, i) => card(250, 325 + i * 68, 240, w, at("c", 0.3 + i * 0.14), { size: 21, center: true, fill: i === 0 ? TINT : PAPER }));
    });
    scene("D", "വീട്ടിലും<br><mark>sunscreen</mark>", s => {
      DR(s);
      box(270, 300, 200, 160, s + 0.2, { w: 4, dur: 0.6 });
      pen("M370,300V460M270,380H470", s + 0.5, { color: INK, w: 3, dur: 0.4 });
      pop(425, 340, at("d", 0.3), () => { el("circle", { cx: 425, cy: 340, r: 20, fill: ACCENT }); });
      card(250, 500, 240, "ജനലിലൂടെയുള്ള light-ഉം", at("d", 0.55), { size: 20, center: true, fill: TINT });
    });
    scene("E", "2 വിരൽ<br><mark>നീളം</mark>", s => {
      DR(s, { moods: "happy" });
      pen(rr(318, 290, 44, 170, 22), s + 0.2, { fill: PAPER, color: INK, w: 3 });
      pen(rr(372, 280, 44, 180, 22), s + 0.3, { fill: PAPER, color: INK, w: 3 });
      pen("M340,305V440", at("e", 0.2), { color: ACCENT, w: 14, dur: 0.4 });
      pen("M394,295V440", at("e", 0.28), { color: ACCENT, w: 14, dur: 0.4 });
      big(370, 540, "2 മണിക്കൂർ", at("e", 0.55), { size: 34 });
      text(370, 578, "പുറത്താണെങ്കിൽ reapply", at("e", 0.6), { size: 19, color: ACCENT });
    });
    scene("F", "DIY hacks<br><mark>വേണ്ട</mark>", s => {
      DR(s, { moods: [[0, "thinking"], [at("f", 0.5), "calm"]] });
      row(250, 300, 240, "Lemon", s + 0.2, false);
      row(250, 370, 240, "Toothpaste", at("f", 0.25), false);
      row(250, 440, 240, "Scrub", at("f", 0.6), false);
      card(250, 530, 240, "Gentle care മാത്രം", at("f", 0.75), { size: 21, center: true, fill: TINT });
    });
    scene("G", "Overnight cure<br><mark>ഇല്ല</mark>", s => {
      DR(s);
      moon(370, 350, 42, s + 0.2);
      cross(370, 350, at("g", 0.3), 30);
      card(250, 440, 240, "Patches കൂടുന്നു? Doctor-നെ കാണുക", at("g", 0.55), { size: 21, center: true, fill: TINT });
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["വീട്ടിലും sunscreen", "2 വിരൽ, 2 മണിക്കൂർ", "DIY hacks വേണ്ട"]);
  },
};
