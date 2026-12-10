// Reel 22: a parent names another institute. Don't attack, don't match: compare on four things.
const REEL = {
  dark: "AC",
  build() {
    scene("A", "\"The other one is <mark>cheaper\"</mark>", s => {
      parentBust(120, 420, s, { scale: 0.85, moods: "calm" });
      chat(230, 300, 260, "Another institute is cheaper.", s + 0.3, { size: 22 });
      big(270, 590, "Don't attack it.", at("a", 0.5), { size: 34 });
    });
    scene("B", "Both <mark>lose</mark> the parent", s => {
      C_(s, { moods: "worried" });
      const h = sayThis(215, 280, 275, "Their faculty isn't good.", s + 0.2, false, { size: 22 });
      sayThis(215, 280 + h + 28, 275, "We'll match that price.", at("b", 0.35), false, { size: 22 });
    });
    scene("C", "Comparing, <mark>not leaving</mark>", s => {
      phone(205, 280, 130, 230, s + 0.1);
      text(270, 360, "On call", s + 0.5, { size: 20, color: MUTED });
      big(270, 420, "04:12", s + 0.6, { size: 34 });
      tick(250, 480, at("c", 0.6));
    });
    scene("D", "Get <mark>curious</mark>", s => {
      C_(s, { moods: "happy" });
      sayThis(215, 290, 275, "That's a good option. What did you like about them?", s + 0.2, true, { size: 22 });
    });
    scene("E", "Compare on <mark>four</mark>", s => {
      C_(s, { moods: "calm" });
      let y = 286;
      ["Batch size", "Doubt support", "Tests and feedback", "Results"].forEach((w, i) => { y += row(215, y, 275, w, at("e", 0.3 + i * 0.13), true, { size: 21 }) + 10; });
    });
    scene("F", "A <mark>blank</mark> sheet", s => {
      pop(270, 420, s + 0.1, () => {
        box(70, 290, 400, 260, 0, { r: 18, w: 3, dur: 0.01 });
        text(230, 326, "Us", 0, { size: 20, weight: 700 }); text(380, 326, "Them", 0, { size: 20, weight: 700 });
        ["Batch", "Doubts", "Tests", "Results"].forEach((w, i) => { text(90, 380 + i * 46, w, 0, { size: 19, anchor: "start" }); el("path", { d: `M70,${348 + i * 46}h400`, stroke: MUTED, "stroke-width": 1.5 }); });
        el("path", { d: "M170,290V550M320,290V550", stroke: MUTED, "stroke-width": 1.5 });
      });
      big(395, 600, "Leave it blank", at("f", 0.6), { size: 26 });
    });
    scene("G", "They remember <mark>you</mark>", s => {
      C_(s, { moods: "happy" });
      row(220, 310, 270, "Fee kept", s + 0.2, true);
      row(220, 380, 270, "You helped them choose", at("g", 0.45), true, { size: 20 });
    });
    callEnd("H", "h", "On your <mark>next call</mark>", "Ask them three things: batch size, who clears doubts, and how often tests are reviewed.");
  },
};
