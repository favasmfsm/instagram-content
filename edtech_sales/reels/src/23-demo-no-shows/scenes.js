// Reel 23: demo no-shows. The fix is between the booking and the class. Counsellor only in the CTA.
const REEL = {
  dark: "A",
  build() {
    scene("A", "Demo <mark>no-shows</mark>", s => {
      card(60, 300, 200, "Booked", s + 0.1, { size: 22, center: true, title: "" });
      big(160, 450, "20", s + 0.3, { size: 80, color: INK });
      card(280, 300, 200, "Showed up", s + 0.2, { size: 22, center: true });
      big(380, 450, "7", at("a", 0.4), { size: 80 });
      example(s + 0.3, 480, 520);
    });
    scene("B", "Booking ≠ <mark>confirmation</mark>", s => {
      sayThis(60, 300, 420, "I'll send you the link.", s + 0.2, false, { size: 24 });
      card(60, 440, 420, "That's only a booking.", at("b", 0.5), { size: 24, center: true });
    });
    scene("C", "The gap is the <mark>fix</mark>", s => {
      card(50, 330, 140, "Booking", s + 0.1, { size: 22, center: true });
      card(350, 330, 140, "Class", s + 0.2, { size: 22, center: true });
      arrow("M200,360H340", [340, 360], 0, at("c", 0.4));
      big(270, 470, "Not more leads", at("c", 0.2), { size: 28, color: MUTED });
      big(270, 540, "This bit", at("c", 0.6), { size: 36 });
    });
    scene("D", "Lock it <mark>on the call</mark>", s => {
      row(60, 300, 420, "Pick the time together", s + 0.2, true);
      row(60, 372, 420, "Add the parent to the WhatsApp", at("d", 0.5), true);
    });
    scene("E", "Two <mark>reminders</mark>", s => {
      timeline(90, 300, 80, [["Booked", "Time agreed on the call", s + 0.1], ["24 hours before", "Reminder + link", at("e", 0.15)], ["1 hour before", "Reminder + link again", at("e", 0.5)], ["Class", "", at("e", 0.85)]]);
    });
    scene("F", "Give a <mark>reason</mark> to come", s => {
      pop(270, 410, s + 0.1, () => { box(90, 290, 360, 250, 0, { r: 18, w: 3, dur: 0.01, fill: TINT }); text(270, 334, "Solve these in class", 0, { size: 22, weight: 800, font: "var(--f-head)" }); });
      for (let i = 0; i < 5; i++) { const y = 380 + i * 34; pop(140, y - 7, at("f", 0.1 + i * 0.08), () => { el("circle", { cx: 140, cy: y - 7, r: 13, fill: ACCENT }); text(140, y - 1, i + 1, 0, { size: 16, weight: 700, color: THEME.onAccent }); }); text(166, y, `Question ${i + 1}`, at("f", 0.12 + i * 0.08), { size: 19, anchor: "start" }); }
    });
    scene("G", "More students <mark>in the room</mark>", s => {
      row(60, 300, 420, "More students in the room", s + 0.2, true);
      row(60, 372, 420, "No-shows rebooked the same day", at("g", 0.5), true);
    });
    scene("H", "Didn't join? <mark>15 minutes.</mark>", s => {
      C_(s, { moods: "happy" });
      clock(420, 300, 44, 0, 15, s + 0.2);
      sayThis(215, 370, 275, "No problem at all. Shall I book you into Sunday's 11 am demo?", at("h", 0.3), true, { size: 21 });
      big(352, 600, "Save this", at("h", 0.85), { size: 30 });
    });
  },
};
