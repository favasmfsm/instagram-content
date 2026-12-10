// Reel 04: the student says yes, the parent pays. Bring both into one call.
const REEL = {
  dark: "A",
  build() {
    scene("A", "Student says yes.<br><mark>Parent pays.</mark>", s => {
      parentBust(150, 400, s, { who: "student", scale: 0.8, moods: "happy" });
      parentBust(390, 400, s + 0.2, { who: "mother", scale: 0.8, moods: "thinking" });
      big(150, 600, "Yes!", at("a", 0.15), { size: 40 });
      big(390, 600, "₹ ?", at("a", 0.55), { size: 40 });
    });
    scene("B", "Pitch to <mark>one</mark>, lose both", s => {
      C_(s, { moods: "worried" });
      card(220, 300, 270, "Student only", s + 0.2, { size: 24, center: true });
      card(220, 380, 270, "Parent only", s + 0.35, { size: 24, center: true });
      cross(470, 330, at("b", 0.5), 14); cross(470, 410, at("b", 0.6), 14);
      big(355, 540, "No for both", at("b", 0.7), { size: 30 });
    });
    scene("C", "Two people, <mark>two decisions</mark>", s => {
      C_(s, { moods: "calm" });
      card(220, 295, 270, "Do I want it?", s + 0.2, { size: 22, title: "STUDENT", fill: TINT });
      card(220, 420, 270, "Is it worth it?", at("c", 0.5), { size: 22, title: "PARENT", fill: TINT });
    });
    scene("D", "Ask <mark>who decides</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "Who usually decides on classes at home?", s + 0.2, true, { size: 22 });
      chat(260, 470, 200, "My mom.", at("d", 0.75), { size: 22 });
    });
    scene("E", "Bring her <mark>on the call</mark>", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 300, 275, "Could we get her on the call for 5 minutes? I'd like her to hear the plan too.", s + 0.2, true, { size: 21 });
    });
    scene("F", "One plan, <mark>both answered</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 290, 275, "What worries you most about this year?", s + 0.2, true, { size: 22 });
      card(220, 430, 270, "One plan for both", at("f", 0.65), { size: 24, center: true, fill: TINT });
    });
    scene("G", "Two <mark>yeses</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 310, 270, "Student: yes", s + 0.2, true);
      row(220, 380, 270, "Parent: yes", at("g", 0.4), true);
      row(220, 450, 270, "Nothing second-hand", at("g", 0.7), true);
    });
    scene("H", "Then <mark>3 lines</mark> on WhatsApp", s => {
      C_(s, { moods: "happy" });
      chat(215, 290, 275, "Goal: top 500. Concern: mock scores. Plan: weekly tracked tests.", s + 0.3, { size: 20, side: "right", meta: "To the parent" });
      big(352, 560, "Save this", at("h", 0.8), { size: 30 });
    });
  },
};
