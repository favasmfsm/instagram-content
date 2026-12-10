// Reel 33: qualify early. Four questions on the first call; no answer is an answer too.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "AB",
  build() {
    scene("A", "എല്ലാ lead-ഉം<br><mark>customer അല്ല</mark>", s => {
      ["Lead 1", "Lead 2", "Lead 3", "Lead 4"].forEach((w, i) => card(52 + (i % 2) * 226, 300 + Math.floor(i / 2) * 90, 210, w, s + 0.15 * i, { size: 22, center: true }));
      cross(240, 322, at("a", 0.5), 12); cross(466, 412, at("a", 0.6), 12);
    });
    scene("B", "3 മാസം <mark>follow-up</mark>", s => {
      timeline(90, 300, 80, [["Month 1", "Follow-up", s + 0.1], ["Month 2", "Follow-up", s + 0.3], ["Month 3", "Budget ഇല്ല. Decider വേറെ.", at("b", 0.55)]]);
    });
    scene("C", "4 <mark>questions</mark>", s => {
      F(s, { poses: "point" });
      ["Problem", "Timeline", "Budget", "Decider"].forEach((w, i) => card(40 + (i % 2) * 170, 300 + Math.floor(i / 2) * 90, 160, w, at("c", 0.2 + i * 0.15), { size: 22, center: true, fill: TINT }));
    });
    scene("D", "Problem + <mark>timeline</mark>", s => {
      F(s, { poses: "point", moods: "calm" });
      const h = sayThis(40, 290, 330, "ഇപ്പോൾ എന്താണ് പ്രശ്നം?", s + 0.2, true, { size: 23 });
      sayThis(40, 290 + h + 30, 330, "എപ്പോഴേക്ക് start ചെയ്യണം?", at("d", 0.5), true, { size: 23 });
    });
    scene("E", "Budget + <mark>decider</mark>", s => {
      F(s, { poses: "point", head: [[at("e", 0.85), "nod"]] });
      const h = sayThis(40, 290, 330, "₹2L-ന് അടുത്തോ, ₹10L-ന് അടുത്തോ?", s + 0.2, true, { size: 23 });
      sayThis(40, 290 + h + 30, 330, "നിങ്ങളെ കൂടാതെ ആരൊക്കെ decide ചെയ്യും?", at("e", 0.5), true, { size: 23 });
      example(s + 0.3, 370, 590);
    });
    scene("F", "No answer =<br><mark>answer</mark>", s => {
      F(s, { poses: "point", moods: "thinking" });
      row(40, 290, 330, "Problem ഇല്ല", s + 0.1, false, { size: 22 });
      row(40, 356, 330, "Timeline ഇല്ല", s + 0.25, false, { size: 22 });
      sayThis(40, 450, 330, "March-ൽ ഒന്ന് വിളിക്കട്ടേ?", at("f", 0.6), true, { size: 23 });
    });
    scene("G", "ചെറിയ, <mark>real</mark> pipeline", s => {
      F(s, { poses: "cross", moods: "happy", head: [[at("g", 0.6), "nod"]] });
      row(40, 300, 300, "Maybe ×20", s + 0.2, false, { size: 23 });
      row(40, 370, 300, "Real ×5", at("g", 0.45), true, { size: 23 });
      example(s + 0.3, 340, 470);
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "4 qualifying questions");
  },
};
