// Reel 17: "I don't have time". Map their week and find the 45 minutes. No character: a day planner.
// A weekday as a column of time blocks; slots = [[time, label, hot, t0]].
function day(y, slots) {
  slots.forEach(([time, label, hot, t0], i) => {
    const yy = y + i * 64;
    pop(270, yy + 26, t0, () => {
      box(60, yy, 420, 52, 0, { r: 12, w: 3, dur: 0.01, fill: hot ? ACCENT : PAPER });
      text(84, yy + 34, time, 0, { size: 19, anchor: "start", weight: 700, color: hot ? THEME.onAccent : MUTED });
      text(190, yy + 34, label, 0, { size: 21, anchor: "start", weight: 700, color: hot ? THEME.onAccent : INK });
    });
  });
}
const REEL = {
  dark: "A",
  build() {
    scene("A", "\"I don't have <mark>time.\"</mark>", s => {
      parentBust(130, 420, s, { scale: 0.85, moods: "worried" });
      chat(235, 300, 255, "I don't have time.", s + 0.3, { size: 24 });
      card(220, 450, 270, "= I can't see where it fits.", at("a", 0.5), { size: 21, center: true });
    });
    scene("B", "Don't <mark>argue</mark>", s => {
      sayThis(60, 300, 420, "It's only 2 hours a day!", s + 0.2, false, { size: 26 });
      card(60, 440, 420, "Telling them it's possible never works.", at("b", 0.55), { size: 23, center: true });
    });
    scene("C", "Show them <mark>their week</mark>", s => {
      day(290, [["8 am", "Work + commute", false, s + 0.3], ["7 pm", "Dinner + kids", false, s + 0.6]]);
      big(270, 480, "Where does it fit?", at("c", 0.5), { size: 30 });
    });
    scene("D", "Ask for their <mark>weekday</mark>", s => {
      sayThis(60, 300, 420, "Walk me through a normal weekday. Where's the quietest 45 minutes?", s + 0.2, true, { size: 23 });
    });
    scene("E", "Find the <mark>45 minutes</mark>", s => {
      day(285, [["7:20", "Train · 40 min", true, at("e", 0.25)], ["8 am", "Work + commute", false, s + 0.1], ["7 pm", "Dinner + kids", false, s + 0.2], ["9:30", "Kids asleep", true, at("e", 0.65)]]);
    });
    scene("F", "The <mark>busy-week</mark> plan", s => {
      row(60, 290, 420, "Weekdays: 45 minutes", s + 0.2, true);
      row(60, 360, 420, "Weekend: one 2-hour block", at("f", 0.4), true);
      row(60, 430, 420, "Missed a day: recordings", at("f", 0.7), true);
    });
    scene("G", "They <mark>found it</mark> themselves", s => {
      big(270, 400, "45 min", s + 0.2, { size: 96 });
      card(60, 470, 420, "The objection is gone.", at("g", 0.5), { size: 26, center: true, fill: TINT });
    });
    scene("H", "Weekday <mark>before</mark> the pitch", s => {
      sayThis(60, 300, 420, "Walk me through a normal weekday.", s + 0.2, true, { size: 26 });
      big(270, 520, "Follow for one script a day", at("h", 0.7), { size: 26 });
    });
  },
};
