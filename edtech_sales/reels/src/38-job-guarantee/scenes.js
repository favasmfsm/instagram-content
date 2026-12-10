// Reel 38: "is there a job guarantee?" Never promise a job; promise the support.
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"Job <mark>guarantee?\"</mark>", s => {
      parentBust(130, 420, s, { scale: 0.85, moods: "thinking" });
      chat(235, 300, 255, "Is there a job guarantee?", s + 0.3, { size: 23 });
      big(355, 520, "Never promise a job", at("a", 0.55), { size: 26 });
    });
    scene("B", "\"100% <mark>placement\"</mark>", s => {
      C_(s, { moods: "stern" });
      sayThis(215, 300, 275, "100% placement!", s + 0.2, false, { size: 24 });
      card(220, 420, 270, "Sale today, angry reviews in 6 months.", at("b", 0.55), { size: 20 });
    });
    scene("C", "Say what you <mark>control</mark>", s => {
      C_(s, { moods: "calm" });
      card(220, 300, 270, "Who an employer hires", s + 0.2, { size: 21 });
      cross(470, 330, at("c", 0.3), 14);
      card(220, 400, 270, "What you control", at("c", 0.6), { size: 21, fill: TINT, color: ACCENT });
    });
    scene("D", "Be <mark>honest</mark> first", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "No one can guarantee a job, and I won't. Here's what we do guarantee.", s + 0.2, true, { size: 21 });
    });
    scene("E", "The <mark>support</mark>", s => {
      C_(s, { moods: "happy" });
      ["Portfolio projects", "Mock interviews", "Resume help", "Hiring partner referrals"].forEach((w, i) => row(220, 285 + i * 66, 270, w, at("e", 0.05 + i * 0.2), true, { size: 20 }));
    });
    scene("F", "Ask the <mark>role</mark>", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "Which role are you aiming for?", s + 0.2, true, { size: 23 });
      card(220, 440, 270, "Show where the course covers it", at("f", 0.55), { size: 20, fill: TINT });
    });
    scene("G", "Honesty + <mark>specifics</mark>", s => {
      C_(s, { moods: "happy" });
      big(355, 380, "Honesty builds trust.", s + 0.2, { size: 26, color: INK });
      big(355, 460, "Specifics sell.", at("g", 0.5), { size: 32 });
    });
    scene("H", "If it's not <mark>in writing</mark>…", s => {
      C_(s, { moods: "calm" });
      card(220, 300, 270, "…don't say it on the call.", s + 0.2, { size: 22, fill: TINT });
      big(352, 500, "Save this", at("h", 0.75), { size: 30 });
    });
  },
};
