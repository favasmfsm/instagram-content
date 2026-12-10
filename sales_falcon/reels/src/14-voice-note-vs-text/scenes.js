// Reel 14: voice note or text? A two-column card, then the right combo. No character.
function voiceNote(x, y, w, len, t0, o = {}) {
  // A voice-note bubble: play button, waveform, duration.
  pop(x + w / 2, y + 30, t0, () => {
    box(x, y, w, 60, 0, { r: 18, w: 2.6, dur: 0.01, fill: o.fill ?? PAPER });
    el("circle", { cx: x + 32, cy: y + 30, r: 16, fill: ACCENT });
    el("path", { d: `M${x + 27},${y + 21}L${x + 40},${y + 30}L${x + 27},${y + 39}Z`, fill: INK });
    for (let i = 0; i < Math.floor((w - 130) / 9); i++) { const h = 8 + Math.abs(Math.sin(i * 1.7)) * 22; el("rect", { x: x + 60 + i * 9, y: y + 30 - h / 2, width: 5, height: h, rx: 2.5, fill: MUTED }); }
    text(x + w - 16, y + 37, len, 0, { size: 17, anchor: "end", weight: 700 });
  });
}
const REEL = {
  dark: "A",
  build() {
    scene("A", "Voice note?<br><mark>Text?</mark>", s => {
      voiceNote(52, 300, 436, "0:24", s + 0.2);
      chat(52, 400, 436, "Delivery 12th, extra charge ഇല്ല.", s + 0.5, { size: 23 });
      big(270, 560, "?", at("a", 0.6), { size: 80 });
    });
    scene("B", "Price <mark>voice note-ൽ</mark>", s => {
      voiceNote(52, 300, 436, "2:10", s + 0.2, { fill: PAPER });
      card(52, 400, 436, "Price പിന്നെ തിരയാൻ പറ്റില്ല.", at("b", 0.55), { size: 24, center: true, color: BAD });
    });
    scene("C", "രണ്ടിനും <mark>ഒരു സമയം</mark>", s => {
      card(52, 300, 210, "TEXT", s + 0.2, { size: 22, center: true, fill: TINT });
      card(278, 300, 210, "VOICE NOTE", at("c", 0.4), { size: 22, center: true, fill: TINT });
    });
    scene("D", "Numbers: <mark>text</mark>", s => {
      card(52, 290, 210, "TEXT", s, { size: 22, center: true, fill: TINT });
      card(278, 290, 210, "VOICE NOTE", s, { size: 22, center: true });
      ["Price", "Quotation", "Date", "Address"].forEach((w, i) => row(52, 370 + i * 62, 210, w, at("d", 0.1 + i * 0.18), true, { size: 21 }));
    });
    scene("E", "Feelings: <mark>voice</mark>", s => {
      card(52, 290, 210, "TEXT", s, { size: 22, center: true });
      card(278, 290, 210, "VOICE NOTE", s, { size: 22, center: true, fill: TINT });
      ["Sorry", "Explain", "Deal രക്ഷിക്കാൻ"].forEach((w, i) => row(278, 370 + i * 62, 210, w, at("e", 0.1 + i * 0.25), true, { size: 21 }));
    });
    scene("F", "<mark>30 seconds</mark> rule", s => {
      voiceNote(52, 290, 436, "0:30", s + 0.2);
      big(270, 450, "≤ 30 sec", at("f", 0.2), { size: 56 });
      chat(52, 490, 436, "Summary: date, price, next step", at("f", 0.6), { size: 22, side: "right", fill: TINT });
    });
    scene("G", "ശരിയായ <mark>combo</mark>", s => {
      voiceNote(110, 285, 378, "0:24", s + 0.1, { fill: TINT });
      chat(110, 365, 378, "Summary: delivery 12th, extra charge ഇല്ല. OK ആണോ?", at("g", 0.35), { size: 21, side: "right", fill: TINT });
      chat(52, 500, 260, "OK, thanks!", at("g", 0.75), { size: 23, meta: "Priya Menon" });
      example(s + 0.3, 488, 640);
    });
    scene("H", "\"voice\" or <mark>\"text\"?</mark>", s => {
      card(52, 300, 210, "voice", s + 0.2, { size: 34, center: true, fill: TINT });
      card(278, 300, 210, "text", s + 0.35, { size: 34, center: true, fill: TINT });
      text(270, 470, "Comment ചെയ്യൂ", at("h", 0.5), { size: 28, weight: 800, font: "var(--f-head)" });
      text(270, 530, THEME.endFoot[0], at("h", 0.7), { size: 18, color: MUTED });
    });
  },
};
