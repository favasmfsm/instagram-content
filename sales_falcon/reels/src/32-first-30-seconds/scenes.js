// Reel 32: the first 30 seconds of a cold call. Who, why them, permission.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
function bar30(x, y, w, parts, t0) {
  // A 30-second bar split into parts = [[label, secs, lightAt]]
  let cx = x;
  parts.forEach(([label, secs, t]) => {
    const pw = (w * secs) / 30, xx = cx;
    pop(xx + pw / 2, y + 26, t, () => { el("rect", { x: xx + 2, y, width: pw - 4, height: 52, rx: 10, fill: TINT, stroke: INK, "stroke-width": 2.5 }); text(xx + pw / 2, y + 33, label, 0, { size: 17, weight: 700 }); });
    cx += pw;
  });
}
const REEL = {
  dark: "A",
  build() {
    scene("A", "Call എടുത്തു.<br><mark>ആദ്യ 30 sec?</mark>", s => {
      big(270, 430, "0:30", s + 0.2, { size: 110 });
      customer(270, 520, at("a", 0.4), { scale: 0.55, moods: "thinking" });
    });
    scene("B", "\"How are you?\"<br><mark>വേണ്ട</mark>", s => {
      F(s, { moods: "stern", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 300, 330, "Sir, how are you? ഞാൻ ഒരു leading company-യിൽ നിന്നാണ്...", s + 0.2, false, { size: 22 });
      text(205, 520, "Patience ↓", at("b", 0.7), { size: 28, weight: 800, color: BAD, font: "var(--f-head)" });
    });
    scene("C", "30 sec, <mark>3 ഭാഗം</mark>", s => {
      F(s, { poses: "point" });
      [["ആര്", "5 sec"], ["എന്തിന് ഇവരെ", "15 sec"], ["Permission", "10 sec"]].forEach(([w, n], i) => {
        card(40, 290 + i * 80, 290, w, at("c", 0.2 + i * 0.22), { size: 23, fill: TINT });
        text(312, 290 + i * 80 + 41, n, at("c", 0.25 + i * 0.22), { size: 18, anchor: "end", weight: 700, color: MUTED });
      });
    });
    scene("D", "1. <mark>ആര്</mark>", s => {
      F(s, { poses: "point", moods: "happy" });
      card(40, 300, 330, "പേര് + company. ഒറ്റ line.", s + 0.2, { size: 24, center: true, fill: TINT });
      big(205, 480, "5 sec", at("d", 0.4), { size: 44 });
    });
    scene("E", "2. Reason <mark>അവരുടേത്</mark>", s => {
      F(s, { poses: "point" });
      ["പുതിയ branch", "LinkedIn post", "Common customer"].forEach((w, i) => row(40, 290 + i * 66, 330, w, at("e", 0.2 + i * 0.2), true, { size: 22 }));
    });
    scene("F", "Opener <mark>ഇങ്ങനെ</mark>", s => {
      F(s, { poses: "point", head: [[at("f", 0.85), "nod"]] });
      sayThis(40, 290, 330, "Hi Rajesh, Arun from Northwind Foods. Kakkanad-ൽ പുതിയ outlet തുറന്നു എന്ന് കണ്ടു. 2 മിനിറ്റ് ഉണ്ടോ?", s + 0.2, true, { size: 21 });
      example(s + 0.3, 370, 560);
    });
    scene("G", "ചോദിച്ചിട്ട് <mark>നിർത്തൂ</mark>", s => {
      F(s, { poses: "cross", moods: "calm" });
      [0, 1, 2].forEach(i => text(140 + i * 60, 420, "•", at("g", 0.3 + i * 0.12), { size: 80, color: ACCENT, weight: 800 }));
      text(205, 500, "അവർ answer ചെയ്യട്ടെ", at("g", 0.6), { size: 22 });
    });
    endCard("H", "h", "Save <mark>ചെയ്യൂ</mark>", "Save ചെയ്യൂ", ["Small talk വേണ്ട", "Reason അവരുടേത്", "Permission, പിന്നെ silence"]);
  },
};
