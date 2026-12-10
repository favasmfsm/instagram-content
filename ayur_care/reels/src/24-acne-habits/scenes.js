// Reel 24: six daily habits that make acne worse, each crossed out and swapped for a better choice. No character.
const REEL = {
  dark: "A",
  build() {
    scene("A", "Pimples<br><mark>മാറുന്നില്ലേ?</mark>", s => {
      pen(circ(270, 450, 125), s + 0.05, { fill: PAPER, color: INK, w: 4, dur: 0.6 });
      for (const [x, y] of [[225, 425], [315, 425]]) pop(x, y, s + 0.4, () => el("circle", { cx: x, cy: y, r: 7, fill: INK }));
      for (const [x, y, t] of [[195, 480, 0.6], [215, 500, 0.7], [345, 475, 0.8], [290, 370, 0.9], [240, 360, 1.0]]) pop(x, y, s + t, () => el("circle", { cx: x, cy: y, r: 6, fill: ACCENT }));
    });
    scene("B", "6 daily<br><mark>habits</mark>", s => {
      big(270, 440, "6", s + 0.1, { size: 160 });
      text(270, 530, "ദിവസവും ചെയ്യുന്നത്", at("b", 0.4), { size: 24, color: ACCENT, weight: 700 });
    });
    scene("C", "ഓരോ habit-നും<br><mark>ഒരു swap</mark>", s => {
      card(50, 320, 180, "Habit", s + 0.1, { size: 26, center: true });
      arrow("M245,350H295", [295, 350], 0, s + 0.4);
      card(310, 320, 180, "Swap", at("c", 0.4), { size: 26, center: true, fill: TINT });
      tick(255, 480, at("c", 0.7));
    });
    scene("D", "1–2. <mark>Phone, pillow</mark>", s => {
      swapRow(50, 300, 440, "Phone screen തുടയ്ക്കാറില്ല", "ദിവസവും wipe ചെയ്യുക", s + 0.1, at("d", 0.3));
      swapRow(50, 400, 440, "ഒരേ pillowcase", "ആഴ്ചയിൽ 2 തവണ മാറ്റുക", at("d", 0.45), at("d", 0.7));
    });
    scene("E", "3. <mark>പൊട്ടിക്കരുത്</mark>", s => {
      swapRow(50, 300, 440, "Pimple ഞെക്കുന്നു", "തൊടാതെ വിടുക", s + 0.1, at("e", 0.4));
      card(60, 420, 420, "Inflammation ↑, പാടുകൾ ബാക്കി", at("e", 0.55), { size: 22, center: true, fill: TINT });
    });
    scene("F", "4. <mark>Pitta</mark> കുറയ്ക്കാൻ", s => {
      text(270, 310, "Ayurveda: acne ↔ Pitta", s + 0.1, { size: 22, color: ACCENT, weight: 700 });
      swapRow(50, 340, 440, "Fried, spicy, late-night snacks", "ലഘുവായി, നേരത്തെ dinner", at("f", 0.3), at("f", 0.6));
    });
    scene("G", "5–6. <mark>കഴുകൽ, makeup</mark>", s => {
      swapRow(50, 300, 440, "Harsh scrub, പലവട്ടം കഴുകൽ", "ദിവസം 2 തവണ, gentle", s + 0.1, at("g", 0.35));
      swapRow(50, 400, 440, "Makeup ഇട്ട് ഉറക്കം", "Makeup മാറ്റി ഉറങ്ങുക", at("g", 0.5), at("g", 0.72));
      moon(270, 550, 34, at("g", 0.6));
    });
    scene("H", "ആദ്യം<br><mark>habits</mark>", s => {
      ["Phone wipe", "Pillowcase", "പൊട്ടിക്കരുത്", "ലഘു ഭക്ഷണം", "2 തവണ കഴുകൽ", "Makeup off"].forEach((t, i) =>
        row(50 + (i % 2) * 225, 290 + Math.floor(i / 2) * 66, 215, t, s + 0.1 + i * 0.1, true, { size: 19 }));
      card(60, 500, 420, "Products-ന് മുൻപ് habits", at("h", 0.5), { size: 22, center: true, fill: TINT, color: ACCENT });
    });
    endCard("I", "i", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["Phone, pillowcase വൃത്തിയായി", "പൊട്ടിക്കരുത്, scrub വേണ്ട", "Fried, spicy കുറയ്ക്കുക"]);
  },
};
