// Reel 21: the first 30 seconds. Name, reason, permission, then one easy question.
function timer30(x, y, t0, t1) {
  // A ring that empties from t0 to t1.
  pop(x, y, t0, () => { pen(circ(x, y, 56), 0, { color: MUTED, w: 8, dur: 0.01 }); });
  const r = el("path", { d: circ(x, y, 56), fill: "none", stroke: ACCENT, "stroke-width": 8, "stroke-linecap": "round", pathLength: 1 });
  const n = text(x, y + 14, "30", t0, { size: 40, weight: 800, font: "var(--f-head)" });
  anims.push(t => { const p = prog(t, t0, t1); r.style.opacity = t >= t0 ? 1 : 0; r.setAttribute("stroke-dasharray", `${1 - p} 2`); n.textContent = Math.ceil(30 * (1 - p)); });
}
const REEL = {
  dark: "AB",
  build() {
    scene("A", "The first <mark>30 seconds</mark>", s => {
      timer30(270, 400, s + 0.1, at("a", 1));
      card(110, 510, 320, "Most calls are lost here", at("a", 0.4), { size: 22, center: true });
    });
    scene("B", "Pitch <mark>first?</mark>", s => {
      sayThis(60, 300, 420, "We have a great new batch with top faculty…", s + 0.2, false, { size: 24 });
      card(60, 440, 420, "They don't know why you called yet.", at("b", 0.6), { size: 22, center: true });
    });
    scene("C", "Name, reason, <mark>permission</mark>", s => {
      C_(s, { moods: "calm" });
      ["1. Their name", "2. Why you called", "3. Permission", "4. Easy question"].forEach((w, i) => card(220, 285 + i * 76, 270, w, at("c", 0.1 + i * 0.18), { size: 21, fill: i === 3 ? TINT : PAPER }));
    });
    scene("D", "Their <mark>name</mark> first", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 310, 275, "Hi Priya, this is Rahul from ABC Academy.", s + 0.2, true, { size: 22 });
      example(s + 0.4, 490, 470);
    });
    scene("E", "Say <mark>why</mark>, ask permission", s => {
      C_(s, { moods: "calm" });
      sayThis(215, 300, 275, "You filled in our NEET form yesterday. Is now a good time for 2 minutes?", s + 0.2, true, { size: 21 });
    });
    scene("F", "One <mark>easy</mark> question", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 300, 275, "Which class are you in right now?", s + 0.2, true, { size: 23 });
      card(220, 440, 270, "Leads who talk stay on the call.", at("f", 0.6), { size: 20, center: true, fill: TINT });
    });
    scene("G", "Still <mark>listening</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 300, 270, "No fee", s + 0.2, true);
      row(220, 370, 270, "No pitch", at("g", 0.25), true);
      row(220, 440, 270, "Still on at minute 2", at("g", 0.55), true);
    });
    scene("H", "Busy? <mark>Book a time</mark>", s => {
      C_(s, { moods: "calm" });
      clock(430, 300, 40, 7, 0, s + 0.2);
      sayThis(215, 370, 275, "Shall I call at 7 pm today?", at("h", 0.35), true, { size: 22 });
      big(352, 560, "Save this", at("h", 0.85), { size: 30 });
    });
  },
};
