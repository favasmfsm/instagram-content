// Reel 16: "my child can't focus online". Don't defend: ask, then show what they'll see.
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"He can't <mark>focus online.\"</mark>", s => {
      parentBust(130, 420, s, { who: "mother", scale: 0.85, moods: "worried" });
      chat(235, 300, 255, "My child can't focus in online classes.", s + 0.3, { size: 22 });
    });
    scene("B", "Don't <mark>defend</mark>", s => {
      C_(s, { moods: "stern" });
      sayThis(215, 300, 275, "Our classes are very interactive!", s + 0.2, false, { size: 22 });
      card(220, 450, 270, "The parent digs in.", at("b", 0.6), { size: 22, center: true });
    });
    scene("C", "The real worry: <mark>not knowing</mark>", s => {
      C_(s, { moods: "thinking" });
      card(220, 300, 270, "Online", s + 0.2, { size: 24, center: true });
      cross(470, 330, at("c", 0.3), 14);
      card(220, 400, 270, "Not knowing what's happening", at("c", 0.55), { size: 22, center: true, fill: TINT, color: ACCENT });
    });
    scene("D", "Ask <mark>first</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "That's a fair worry. What happened in the online classes before?", s + 0.2, true, { size: 21 });
    });
    scene("E", "Show what <mark>they'll see</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 288, 270, "Attendance alerts", s + 0.2, true);
      row(220, 378, 270, "Camera-on tracked", at("e", 0.35), true);
      row(220, 468, 270, "Weekly report", at("e", 0.65), true);
    });
    scene("F", "A <mark>trial week</mark>", s => {
      C_(s, { moods: "calm" });
      timeline(250, 310, 90, [["Day 1", "Live class", s + 0.2], ["Day 4", "Call the parent", at("f", 0.55)], ["Day 7", "Short test + report", at("f", 0.8)]], { w: 210 });
    });
    scene("G", "Now they'll <mark>know</mark>", s => {
      C_(s, { moods: "happy" });
      chat(220, 300, 270, "He missed Tuesday's class.", s + 0.2, { size: 21, meta: "Attendance alert" });
      chat(220, 420, 270, "I'd get a message? That helps.", at("g", 0.5), { size: 21, side: "right" });
    });
    scene("H", "Before the <mark>trial starts</mark>", s => {
      C_(s, { moods: "happy" });
      card(220, 300, 270, "Send a sample alert + weekly report on WhatsApp", s + 0.2, { size: 21, fill: TINT });
      big(352, 520, "Save this", at("h", 0.8), { size: 30 });
    });
  },
};
