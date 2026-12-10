// Reel 13: quotation ghosted. A Day 2 / Day 5 / Day 10 follow-up timeline in flat message bubbles. No character.
const dayTag = (x, y, label, t0) => pop(x + 50, y + 18, t0, () => { el("rect", { x, y, width: 100, height: 36, rx: 18, fill: ACCENT }); text(x + 50, y + 25, label, 0, { size: 18, weight: 800, color: THEME.onAccent, font: "var(--f-label)" }); });
const REEL = {
  dark: "AC",
  build() {
    scene("A", "Quotation അയച്ചു.<br><mark>പിന്നെ silence.</mark>", s => {
      card(60, 290, 300, "Quotation_Final.pdf · ₹4.8 L", s + 0.1, { size: 21, title: "SENT", side: "right" });
      text(300, 450, "Seen ✓✓", s + 0.6, { size: 18, color: MUTED, anchor: "end" });
      big(270, 530, ". . .", at("a", 0.6), { size: 70, color: MUTED });
      example(s + 0.3, 470, 620);
    });
    scene("B", "ഇത് <mark>വേണ്ട</mark>", s => {
      sayThis(52, 300, 436, "Sir, quotation കണ്ടോ? Seen ആയല്ലോ.", s + 0.2, false, { size: 23 });
      big(270, 520, "No reply.", at("b", 0.6), { size: 44, color: MUTED });
    });
    scene("C", "Silence ≠ <mark>No</mark>", s => {
      ["Busy ആണ്", "മറന്നു", "No പറയാൻ മടി"].forEach((w, i) => card(110, 290 + i * 86, 320, w, at("c", 0.3 + i * 0.17), { size: 26, center: true }));
    });
    scene("D", "Day 2: <mark>ഒരു choice</mark>", s => {
      dayTag(52, 280, "DAY 2", s + 0.1);
      sayThis(52, 350, 436, "Installation date ആണോ budget ആണോ ഇപ്പോൾ decide ചെയ്യാനുള്ളത്?", s + 0.3, true, { size: 23 });
    });
    scene("E", "Day 5: <mark>pitch വേണ്ട</mark>", s => {
      dayTag(52, 280, "DAY 5", s + 0.1);
      const h = chat(160, 350, 330, "Similar factory-യുടെ result: 3 മാസത്തിൽ 18% saving", at("e", 0.4), { size: 21, side: "right", fill: TINT });
      chat(160, 350 + h + 30, 330, "അല്ലെങ്കിൽ: 5-point checklist", at("e", 0.75), { size: 21, side: "right", fill: TINT });
      example(s + 0.3, 470, 600);
    });
    scene("F", "Day 10: <mark>close ചെയ്യട്ടേ?</mark>", s => {
      dayTag(52, 280, "DAY 10", s + 0.1);
      sayThis(52, 350, 436, "Suresh sir, ഇപ്പോൾ ഇത് priority അല്ലെന്ന് തോന്നുന്നു. ഈ file close ചെയ്യട്ടേ?", s + 0.3, true, { size: 23 });
    });
    scene("G", "Polite No ><br><mark>silent Maybe</mark>", s => {
      chat(52, 290, 360, "അയ്യോ close ചെയ്യല്ലേ! അടുത്ത ആഴ്ച MD-യുമായി discuss ചെയ്യാം.", s + 0.2, { size: 22, meta: "Suresh · 2 min" });
      tick(400, 470, at("g", 0.4), { w: 8 });
      example(s + 0.3, 470, 600);
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Breakup message template");
  },
};
