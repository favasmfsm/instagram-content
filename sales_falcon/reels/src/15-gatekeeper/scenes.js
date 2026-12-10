// Reel 15: the gatekeeper. Their name, a specific reason, the best time, follow up through them.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"Sir <mark>busy ആണ്.\"</mark>", s => {
      customer(150, 430, s, { who: "customer2", scale: 0.9, moods: "stern" });
      chat(250, 300, 240, "Sir busy ആണ്, പിന്നെ വിളിക്കൂ.", s + 0.3, { size: 22 });
    });
    scene("B", "വാതിൽ <mark>അടയും</mark>", s => {
      F(s, { moods: "stern", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 300, 330, "Sir-നോട് ഒരു കാര്യം സംസാരിക്കാനാണ്.", s + 0.2, false, { size: 23 });
    });
    scene("C", "Wall അല്ല,<br><mark>ally</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.55), "point"]] });
      card(40, 300, 330, "Boss-ന്റെ calendar അവരുടെ കൈയിൽ", s + 0.2, { size: 22 });
      card(40, 410, 330, "Ally ആക്കൂ", at("c", 0.7), { size: 26, center: true, fill: TINT, color: GOOD });
    });
    scene("D", "1. <mark>പേര്</mark> ചോദിക്കൂ", s => {
      F(s, { poses: "point", moods: "happy" });
      row(40, 300, 330, "\"Hello\"", s + 0.2, false, { size: 24 });
      row(40, 380, 330, "\"Hi Deepa\"", at("d", 0.6), true, { size: 24 });
      example(s + 0.3, 370, 480);
    });
    scene("E", "2. <mark>കാരണം</mark> പറയൂ", s => {
      F(s, { poses: "point", head: [[at("e", 0.8), "nod"]] });
      sayThis(40, 300, 330, "Last month-ലെ dispatch delay-യെ കുറിച്ച് 5 മിനിറ്റ് സംസാരിക്കാനാണ്.", s + 0.2, true, { size: 22 });
    });
    scene("F", "3. <mark>Best time?</mark>", s => {
      F(s, { poses: "point" });
      sayThis(40, 290, 330, "Sir-നെ കിട്ടാൻ ഏറ്റവും നല്ല സമയം ഏതാണ്, Deepa?", s + 0.2, true, { size: 22 });
      row(40, 460, 280, "\"Free ആണോ?\"", at("f", 0.7), false, { size: 22 });
    });
    scene("G", "ഇപ്പോൾ <mark>നിങ്ങളുടെ side</mark>", s => {
      chat(52, 300, 400, "Deepa പറഞ്ഞതുപോലെ Thursday വിളിക്കുന്നു.", s + 0.2, { size: 23, side: "right", fill: TINT });
      chat(52, 420, 260, "Sure, 11 മണിക്ക്.", at("g", 0.55), { size: 23, meta: "Deepa" });
      example(s + 0.3, 488, 600);
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Gatekeeper opener");
  },
};
