// Reel 25: "I need to ask my partner". Find the deciders early, offer a joint call, send a forwardable summary.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "AB",
  build() {
    scene("A", "\"Partner-നോട്<br><mark>ചോദിക്കണം.\"</mark>", s => {
      chat(52, 300, 380, "Partner-നോട് ഒന്ന് ചോദിച്ചിട്ട് പറയാം.", s + 0.2, { size: 23, meta: "Rahul Menon" });
      big(270, 520, "1 മാസം…", at("a", 0.55), { size: 56, color: MUTED });
    });
    scene("B", "Pitch <mark>2 വരിയിൽ</mark>", s => {
      card(52, 300, 436, "നിങ്ങളുടെ 20 മിനിറ്റ് pitch", s + 0.2, { size: 23, center: true });
      arrow("M270,375V415", [270, 415], Math.PI / 2, at("b", 0.3));
      card(140, 425, 260, "\"ഒരു software ഉണ്ട്…\"", at("b", 0.45), { size: 21, center: true });
      text(270, 560, "Partner കേൾക്കുന്നത്", at("b", 0.6), { size: 18, color: MUTED });
    });
    scene("C", "Decision <mark>maker</mark> ആര്?", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.5), "point"]], moods: "thinking" });
      customer(120, 430, s + 0.2, { scale: 0.7, moods: "calm" });
      customer(260, 430, at("c", 0.45), { scale: 0.7, who: "manager", moods: "thinking" });
      text(260, 560, "?", at("c", 0.6), { size: 40, weight: 800, color: ACCENT });
    });
    scene("D", "1. ആദ്യ call-ൽ <mark>ചോദിക്കൂ</mark>", s => {
      F(s, { poses: "point", head: [[at("d", 0.85), "nod"]] });
      sayThis(40, 300, 330, "ഇതുപോലൊരു decision-ൽ നിങ്ങളെ കൂടാതെ ആരൊക്കെ ഉണ്ടാകും?", s + 0.2, true, { size: 23 });
    });
    scene("E", "2. <mark>Joint call</mark>", s => {
      F(s, { poses: "point", moods: "happy" });
      sayThis(40, 300, 330, "തീർച്ചയായും. അദ്ദേഹത്തിന് doubts ഉണ്ടാകും. 15 മിനിറ്റ് മൂന്നുപേരും കൂടി ഒരു call ആയാലോ?", s + 0.2, true, { size: 21 });
    });
    scene("F", "3. <mark>3-line</mark> summary", s => {
      F(s, { poses: "point" });
      ["Problem", "Solution", "Cost"].forEach((w, i) => row(40, 290 + i * 66, 330, w, at("f", 0.25 + i * 0.12), true, { size: 23 }));
      text(40, 510, "30 seconds-ൽ വായിക്കാം", at("f", 0.75), { size: 18, color: MUTED, anchor: "start" });
    });
    scene("G", "Answer-ന് ഒരു <mark>date</mark>", s => {
      F(s, { poses: "cross", moods: "happy" });
      row(40, 300, 330, "\"പിന്നെ പറയാം\"", s + 0.2, false, { size: 23 });
      row(40, 380, 330, "Friday 5 pm-ന് answer", at("g", 0.55), true, { size: 23 });
      example(s + 0.3, 370, 480);
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Summary template");
  },
};
