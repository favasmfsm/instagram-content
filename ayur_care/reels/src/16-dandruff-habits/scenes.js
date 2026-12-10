// Reel 16: six daily habits that make dandruff worse, each crossed out and swapped for a better choice. No character.
const REEL = {
  dark: "A",
  build() {
    scene("A", "ഈ ശീലങ്ങൾ<br><mark>dandruff കൂട്ടും</mark>", s => {
      pen("M150,520 C150,380 390,380 390,520", s + 0.1, { color: INK, w: 5, dur: 0.6 });
      for (let i = 0; i < 14; i++) { const x = 170 + ((i * 53) % 200), y = 400 + ((i * 37) % 120); pop(x, y, s + 0.4 + i * 0.05, () => el("ellipse", { cx: x, cy: y, rx: 7, ry: 4, fill: INK, transform: `rotate(${i * 25} ${x} ${y})` })); }
    });
    scene("B", "Flakes<br><mark>പോകുന്നില്ലേ?</mark>", s => {
      card(60, 300, 420, "Shampoo മാറ്റി. എണ്ണ മാറ്റി. എന്നിട്ടും?", s + 0.1, { size: 24, center: true });
      big(270, 520, "Daily habits", at("b", 0.55), { size: 48 });
    });
    scene("C", "6 habits,<br><mark>better choices</mark>", s => {
      big(270, 420, "6", s + 0.1, { size: 160 });
      tick(330, 520, at("c", 0.6));
    });
    scene("D", "1–2. <mark>Comb, shampoo</mark>", s => {
      swapRow(50, 300, 440, "Comb share ചെയ്യുന്നു", "സ്വന്തം comb മാത്രം", s + 0.1, at("d", 0.3));
      swapRow(50, 400, 440, "Shampoo പകുതി കഴുകുന്നു", "നന്നായി കഴുകി കളയുക", at("d", 0.45), at("d", 0.7));
    });
    scene("E", "3. <mark>കട്ടി എണ്ണ</mark> വേണ്ട", s => {
      swapRow(50, 300, 440, "Flaky scalp-ൽ കട്ടി എണ്ണ", "കുറച്ച്, light ആയ എണ്ണ", s + 0.1, at("e", 0.4));
      clock(270, 500, 60, 0, 45, at("e", 0.75));
    });
    scene("F", "4. <mark>ഇളം ചൂട്</mark> വെള്ളം", s => {
      swapRow(50, 300, 440, "നല്ല ചൂടുവെള്ളം", "ഇളം ചൂടുവെള്ളം", s + 0.1, at("f", 0.5));
      for (let i = 0; i < 5; i++) drop(170 + i * 50, 470 + (i % 2) * 30, 0.8, s + 0.3 + i * 0.08, { fill: TINT });
    });
    scene("G", "5–6. <mark>ഉറക്കം, stress</mark>", s => {
      swapRow(50, 300, 440, "നനഞ്ഞ മുടിയുമായി ഉറക്കം", "ഉണക്കിയ ശേഷം ഉറങ്ങുക", s + 0.1, at("g", 0.35));
      swapRow(50, 400, 440, "Stress, ഉറക്കക്കുറവ്", "നേരത്തെ ഉറക്കം, ഒരു break", at("g", 0.5), at("g", 0.72));
      moon(270, 545, 34, s + 0.5);
    });
    scene("H", "ചെറിയ മാറ്റങ്ങൾ,<br><mark>എല്ലാ ദിവസവും</mark>", s => {
      ["സ്വന്തം comb", "നന്നായി കഴുകുക", "Light എണ്ണ", "ഇളം ചൂടുവെള്ളം", "ഉണങ്ങിയ മുടി", "നല്ല ഉറക്കം"].forEach((t, i) =>
        row(50 + (i % 2) * 225, 290 + Math.floor(i / 2) * 66, 215, t, s + 0.1 + i * 0.1, true, { size: 19 }));
      card(60, 500, 420, "പുതിയ എണ്ണ / shampoo? Patch test ആദ്യം", at("h", 0.55), { size: 21, center: true, fill: TINT, color: ACCENT });
    });
    endCard("Z", "z", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["സ്വന്തം comb, നന്നായി കഴുകുക", "Light എണ്ണ, ഇളം ചൂടുവെള്ളം", "ഉണങ്ങിയ മുടി, നല്ല ഉറക്കം"]);
  },
};
