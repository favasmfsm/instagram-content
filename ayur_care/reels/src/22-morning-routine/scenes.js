// Reel 22: a 10-minute Ayurvedic morning. A clock moves from 7:00 to 7:10 while each step ticks off. No character.
const CLK = (s, m) => { clock(130, 390, 72, 7, m, s + 0.1); text(130, 500, `7:${String(m).padStart(2, "0")}`, s + 0.2, { size: 28, weight: 800, font: "var(--f-head)" }); };
const REEL = {
  dark: "A",
  build() {
    scene("A", "10 മിനിറ്റ്,<br><mark>ദിവസം fresh</mark>", s => {
      big(270, 450, "10", s + 0.1, { size: 160 });
      text(270, 510, "മിനിറ്റ്", s + 0.4, { size: 30, color: ACCENT });
      leaf(120, 560, 1.1, -20, s + 0.6); leaf(380, 560, 1.1, 200, s + 0.7);
    });
    scene("B", "Phone-ൽ<br><mark>തുടങ്ങുന്നോ?</mark>", s => {
      phone(210, 290, 120, 220, s + 0.1);
      text(270, 410, "7:00", s + 0.5, { size: 30, weight: 800 });
      big(270, 590, "ആദ്യം phone?", at("b", 0.4), { size: 40 });
    });
    scene("C", "Dinacharya:<br><mark>5 steps</mark>", s => {
      ["ഇളം ചൂടുവെള്ളം", "Tongue scraping", "Oil pulling", "മുഖം കഴുകൽ", "Light + ശ്വാസം"].forEach((w, i) => card(50, 288 + i * 68, 440, `${i + 1}. ${w}`, at("c", 0.15 + i * 0.13), { size: 21, fill: i === 0 ? TINT : PAPER }));
    });
    scene("D", "1. <mark>ചൂടുവെള്ളം</mark>, tongue", s => {
      CLK(s, 0);
      row(240, 300, 250, "ഇളം ചൂടുവെള്ളം", s + 0.2);
      row(240, 370, 250, "Tongue scraping", at("d", 0.45));
      text(365, 470, "5–7 തവണ, മൃദുവായി", at("d", 0.6), { size: 20, color: ACCENT, weight: 700 });
    });
    scene("E", "2. <mark>Oil pulling</mark>", s => {
      CLK(s, 2);
      card(240, 300, 250, "1 സ്പൂൺ വെളിച്ചെണ്ണ", s + 0.2, { size: 21, center: true, fill: TINT });
      big(365, 450, "3–5 min", at("e", 0.35), { size: 42 });
      row(240, 490, 250, "വിഴുങ്ങരുത്", at("e", 0.75), false);
    });
    scene("F", "3. <mark>മുഖം</mark> കഴുകൽ", s => {
      CLK(s, 7);
      row(240, 300, 250, "തണുത്ത വെള്ളം", s + 0.2);
      row(240, 370, 250, "1 മിനിറ്റ് massage", at("f", 0.4));
      for (const dx of [-40, 0, 40]) arrow(`M${365 + dx},540V470`, [365 + dx, 470], -Math.PI / 2, at("f", 0.6));
    });
    scene("G", "4. <mark>Light</mark>, ശ്വാസം", s => {
      CLK(s, 8);
      row(240, 300, 250, "5 മിനിറ്റ് light", s + 0.2);
      row(240, 370, 250, "10 ആഴത്തിലുള്ള ശ്വാസം", at("g", 0.3));
      row(240, 470, 250, "Phone ഇപ്പോൾ മാത്രം", at("g", 0.7));
    });
    scene("H", "10 മിനിറ്റ്,<br><mark>5 steps</mark>", s => {
      CLK(s, 10);
      ["ചൂടുവെള്ളം", "Tongue scraping", "Oil pulling", "മുഖം കഴുകൽ", "Light + ശ്വാസം"].forEach((w, i) => row(240, 285 + i * 62, 250, w, s + 0.15 + i * 0.12, true, { size: 19 }));
      text(270, 620, "നാളെ രാവിലെ മുതൽ", at("h", 0.6), { size: 22, color: ACCENT, weight: 700 });
    });
    endCard("I", "i", "Save <mark>ചെയ്യൂ</mark>", "Save / Follow ചെയ്യൂ", ["ചൂടുവെള്ളം, tongue scraping", "Oil pulling, മുഖം കഴുകൽ", "Light, ശ്വാസം, പിന്നെ phone"]);
  },
};
