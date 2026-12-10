// Reel 21: slow replies lose inbound leads. A stopwatch and three replies racing. No character.
function stopwatch(x, y, r, label, t0, o = {}) {
  pop(x, y, t0, () => {
    pen(circ(x, y, r), 0, { fill: PAPER, color: INK, w: 4, dur: 0.01 });
    el("rect", { x: x - 10, y: y - r - 16, width: 20, height: 14, rx: 4, fill: INK });
    text(x, y + r * 0.22, label, 0, { size: o.size ?? 30, weight: 800, font: "var(--f-head)", color: o.color ?? INK });
  });
}
const REEL = {
  dark: "AB",
  build() {
    scene("A", "തിരിച്ചു വിളിച്ചപ്പോൾ<br><mark>വാങ്ങി കഴിഞ്ഞു</mark>", s => {
      chat(52, 300, 380, "Hi, 20 users-ന് pricing അറിയണം.", s + 0.2, { size: 22, meta: "Website enquiry · 10:02" });
      chat(108, 440, 380, "Hi! Pricing ഇതാ…", at("a", 0.45), { size: 22, side: "right", meta: "You · 4:30 pm" });
      chat(52, 540, 300, "Thanks, already വാങ്ങി.", at("a", 0.75), { size: 22 });
    });
    scene("B", "Shared <mark>inbox</mark>", s => {
      sayThis(52, 300, 436, "Lunch കഴിഞ്ഞ് ആരെങ്കിലും നോക്കും.", s + 0.2, false, { size: 24 });
      stopwatch(270, 500, 56, "4 h", at("b", 0.5), { size: 28, color: BAD });
    });
    scene("C", "ആദ്യ reply <mark>ജയിക്കും</mark>", s => {
      ["Company A", "Company B", "You"].forEach((w, i) => {
        card(52, 290 + i * 84, 250, w, s + 0.2 + i * 0.1, { size: 22, fill: i === 2 ? TINT : PAPER });
        text(470, 330 + i * 84, ["2 min", "1 h", "?"][i], at("c", 0.3 + i * 0.15), { size: 26, weight: 800, anchor: "end", font: "var(--f-head)", color: i === 0 ? GOOD : INK });
      });
    });
    scene("D", "<mark>15 മിനിറ്റ്</mark> rule", s => {
      stopwatch(270, 380, 70, "15", s + 0.2, { size: 46 });
      card(52, 480, 436, "Work hours-ൽ ഓരോ lead-നും ഒരു human reply", at("d", 0.45), { size: 22, fill: TINT });
      example(s + 0.3, 488, 620);
    });
    scene("E", "ഒരു lead,<br><mark>ഒരു owner</mark>", s => {
      card(52, 300, 190, "New lead", s + 0.2, { size: 24, center: true });
      arrow("M250,330H290", [290, 330], 0, s + 0.4);
      card(298, 300, 190, "Arjun", at("e", 0.35), { size: 24, center: true, fill: TINT, color: GOOD });
      tick(250, 450, at("e", 0.6), { w: 7 });
    });
    scene("F", "Off-hours-ൽ <mark>instant</mark>", s => {
      chat(52, 290, 340, "Hi, 20 users-ന് pricing അറിയണം.", s + 0.1, { size: 21, meta: "Fathima A. · 9:40 pm" });
      sayThis(52, 420, 436, "Thanks Fathima! നാളെ 10 മണിക്ക് Arjun വിളിക്കും. ആ സമയം OK ആണോ?", at("f", 0.25), true, { size: 22 });
    });
    scene("G", "പറഞ്ഞ സമയം =<br><mark>promise</mark>", s => {
      clock(270, 400, 80, 10, 0, s + 0.2);
      row(110, 520, 320, "10:00 call", at("g", 0.5), true, { size: 24 });
    });
    scene("H", "ഇന്ന് <mark>test</mark> ചെയ്യൂ", s => {
      card(52, 300, 436, "Website form fill ചെയ്യൂ", s + 0.2, { size: 26, center: true, fill: TINT });
      stopwatch(270, 470, 56, "?", at("h", 0.5), { size: 40 });
      text(270, 590, THEME.endFoot[0], at("h", 0.75), { size: 18, color: MUTED });
    });
  },
};
