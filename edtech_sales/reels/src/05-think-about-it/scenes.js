// Reel 05: "I'll think about it". They don't need time; they need one doubt answered.
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"I'll think<br><mark>about it\"</mark>", s => {
      parentBust(120, 420, s, { scale: 0.85, who: "mother", moods: "thinking" });
      chat(230, 300, 260, "I'll think about it.", s + 0.2, { size: 24 });
      card(230, 420, 260, "= I'm not sure yet.", at("a", 0.5), { size: 24, center: true, fill: TINT });
    });
    scene("B", "Where admissions <mark>die</mark>", s => {
      C_(s, { moods: "worried" });
      sayThis(215, 290, 275, "Sure, take your time. Call me back.", s + 0.2, false, { size: 22 });
      big(352, 520, "Admission lost", at("b", 0.7), { size: 30, color: BAD });
    });
    scene("C", "One <mark>doubt</mark>", s => {
      C_(s, { moods: "calm" });
      row(220, 300, 270, "More time", s + 0.2, false);
      row(220, 372, 270, "One doubt answered", at("c", 0.45), true);
    });
    scene("D", "<mark>Ask</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 290, 275, "Of course. Is it more about the course, the timing or the fee?", s + 0.2, true, { size: 22 });
    });
    scene("E", "If it's <mark>family</mark>", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 290, 275, "What do you think they'll ask?", s + 0.2, true, { size: 22 });
      chat(215, 430, 275, "Answers to their questions, sent on WhatsApp", at("e", 0.6), { size: 20, side: "right", fill: TINT });
    });
    scene("F", "Maybe → <mark>objection</mark>", s => {
      C_(s, { moods: "happy" });
      card(220, 300, 270, "\"Maybe\"", s + 0.2, { size: 28, center: true });
      arrow("M355,370V420", [355, 420], Math.PI / 2, at("f", 0.3));
      card(220, 430, 270, "Real objection", at("f", 0.45), { size: 28, center: true, fill: TINT });
    });
    callEnd("G", "g", "Before you <mark>hang up</mark>", "Is tomorrow at 7 or Saturday morning better?", "Follow for one script a day");
  },
};
