// Reel 26: payment follow-up. A timeline from close to day 7, with an invoice and messages. No character.
const step = (x, y, label, t0, w = 30 + label.length * 12) => pop(x + w / 2, y + 18, t0, () => { el("rect", { x, y, width: w, height: 36, rx: 18, fill: ACCENT }); text(x + w / 2, y + 25, label, 0, { size: 17, weight: 800, color: THEME.onAccent, font: "var(--f-label)" }); });
function invoice(x, y, t0, status) {
  pop(x + 110, y + 70, t0, () => {
    box(x, y, 220, 140, 0, { r: 14, w: 3, dur: 0.01 });
    text(x + 20, y + 36, "INVOICE #2041", 0, { size: 16, anchor: "start", weight: 700, color: MUTED });
    text(x + 20, y + 84, "₹1.8 L", 0, { size: 38, anchor: "start", weight: 800, font: "var(--f-head)" });
    if (status) text(x + 20, y + 118, status, 0, { size: 18, anchor: "start", weight: 700, color: BAD });
  });
}
const REEL = {
  dark: "AB",
  build() {
    scene("A", "Deal close.<br><mark>Payment?</mark>", s => {
      invoice(160, 300, s + 0.2, "UNPAID");
      example(s + 0.3, 488, 480);
    });
    scene("B", "Vague <mark>ചോദ്യം</mark>", s => {
      sayThis(52, 300, 436, "Sir, payment എപ്പോൾ ആകും?", s + 0.2, false, { size: 25 });
      chat(52, 450, 300, "നോക്കട്ടെ…", at("b", 0.6), { size: 23 });
    });
    scene("C", "Payment വരും വരെ<br><mark>sale അല്ല</mark>", s => {
      timeline(90, 300, 76, [["Close", "", s + 0.1], ["2 days before", "", s + 0.25], ["Due date", "", s + 0.4], ["Day 7", "", s + 0.55]]);
    });
    scene("D", "Close-ൽ തന്നെ <mark>എഴുതൂ</mark>", s => {
      step(52, 280, "CLOSE", s + 0.1);
      ["Payment date", "Amount", "ആര് approve ചെയ്യും"].forEach((w, i) => row(52, 340 + i * 66, 436, w, at("d", 0.3 + i * 0.15), true, { size: 23 }));
    });
    scene("E", "2 ദിവസം <mark>മുൻപ്</mark>", s => {
      step(52, 280, "2 DAYS BEFORE", s + 0.1);
      chat(88, 340, 400, "Hi Anitha, invoice #2041 (₹1.8L) വ്യാഴാഴ്ച due ആണ്.", s + 0.3, { size: 21, side: "right", fill: TINT });
      card(52, 470, 436, "മുൻപ് = reminder. ശേഷം = chasing.", at("e", 0.6), { size: 22, center: true });
      example(s + 0.3, 488, 600);
    });
    scene("F", "Due date-ൽ <mark>specific</mark>", s => {
      step(52, 280, "DUE DATE", s + 0.1);
      sayThis(52, 350, 436, "₹1.8L ഇന്ന് due ആണ്. ഇന്ന് process ആകുമോ, അതോ ഏത് date-ൽ ഇടാം?", s + 0.3, true, { size: 23 });
    });
    scene("G", "Day 7: <mark>call</mark>", s => {
      step(52, 280, "DAY 7", s + 0.1);
      row(52, 340, 436, "Message", s + 0.3, false, { size: 23 });
      ["Approval?", "Cash?", "Complaint?"].forEach((w, i) => card(52 + i * 148, 430, 140, w, at("g", 0.4 + i * 0.15), { size: 19, center: true, fill: TINT }));
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Reminder messages");
  },
};
