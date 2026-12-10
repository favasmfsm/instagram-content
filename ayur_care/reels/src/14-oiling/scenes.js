// Reel 14: hair oiling, the three things that matter (how much, how warm, how long).
const REEL = {
  dark: "B",
  build() {
    scene("A", "Hair oiling<br><mark>ശരിയായാണോ?</mark>", s => {
      oilBowl(270, 470, 1.9, s + 0.1);
      for (const [dx, dy, t] of [[-40, -120, 0.4], [10, -150, 0.6], [55, -115, 0.8]]) drop(270 + dx, 470 + dy, 0.9, s + t);
      leaf(120, 560, 1.1, -20, s + 0.5); leaf(380, 560, 1.1, 200, s + 0.6);
    });
    scene("B", "കൂടുതൽ എണ്ണ =<br><mark>കൂടുതൽ മുടി?</mark>", s => {
      for (let i = 0; i < 6; i++) drop(150 + (i % 3) * 120, 330 + Math.floor(i / 3) * 110, 1.1, s + 0.15 * i);
      big(270, 600, "അല്ല.", at("b", 0.35), { size: 60 });
    });
    scene("C", "3 കാര്യം<br><mark>മാത്രം</mark>", s => {
      drFarsana(120, 430, s, { scale: 0.9, moods: "happy" });
      ["എത്ര?", "എങ്ങനെ?", "എത്ര നേരം?"].forEach((w, i) => card(240, 290 + i * 92, 250, w, at("c", 0.1 + i * 0.18), { size: 28, center: true, fill: i === 0 ? TINT : PAPER }));
    });
    scene("D", "1. <mark>എത്ര?</mark>", s => {
      drFarsana(110, 450, s, { scale: 0.85 });
      big(350, 400, "1–2", at("d", 0.3), { size: 96 });
      text(350, 450, "tablespoon", at("d", 0.45), { size: 30, color: ACCENT });
      oilBowl(350, 530, 0.9, at("d", 0.5));
    });
    scene("E", "2. <mark>ഇളം ചൂട്</mark>", s => {
      drFarsana(110, 450, s, { scale: 0.85, moods: [[0, "calm"], [at("e", 0.6), "happy"]] });
      oilBowl(360, 380, 1.2, s + 0.2);
      for (const dx of [-24, 0, 24]) pen(`M${360 + dx},330q-10,-14 0,-28q10,-14 0,-28`, s + 0.5, { color: MUTED, w: 3, dur: 0.6 });
      card(250, 470, 240, "കൈയിൽ തൊട്ട് test", at("e", 0.55), { size: 22, center: true, fill: TINT });
      tick(345, 600, at("e", 0.75));
    });
    scene("F", "3. <mark>മൃദുവായി</mark> massage", s => {
      drFarsana(110, 450, s, { scale: 0.85 });
      big(360, 380, "5–10", at("f", 0.25), { size: 84 });
      text(360, 428, "മിനിറ്റ്", at("f", 0.35), { size: 28, color: ACCENT });
      row(250, 480, 240, "വിരൽത്തുമ്പ്", at("f", 0.4), true);
      row(250, 548, 240, "നഖം", at("f", 0.75), false);
    });
    scene("G", "രാത്രി മുഴുവൻ<br><mark>വേണ്ട</mark>", s => {
      drFarsana(110, 450, s, { scale: 0.85 });
      clock(360, 360, 70, 1, 30, s + 0.2);
      big(360, 480, "1–2 മണിക്കൂർ", at("g", 0.35), { size: 34 });
      card(250, 505, 240, "Dandruff ഉണ്ടെങ്കിൽ എണ്ണ കുറയ്ക്കുക", at("g", 0.7), { size: 18, fill: TINT });
    });
    scene("H", "കുറച്ച് എണ്ണ,<br><mark>ശരിയായ രീതി</mark>", s => {
      drFarsana(120, 450, s, { scale: 0.9, moods: "happy" });
      row(250, 300, 240, "1–2 tbsp", s + 0.2); row(250, 366, 240, "ഇളം ചൂട്", s + 0.35); row(250, 432, 240, "5–10 മിനിറ്റ്", s + 0.5); row(250, 498, 240, "1–2 മണിക്കൂർ", s + 0.65);
      card(60, 580, 420, "പുതിയ എണ്ണ? Patch test ആദ്യം", at("h", 0.55), { size: 21, center: true, fill: TINT, color: ACCENT });
    });
    endCard("I", "i", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["1–2 tablespoon എണ്ണ", "ഇളം ചൂട്, വിരൽത്തുമ്പ്", "1–2 മണിക്കൂർ മതി"]);
  },
};
