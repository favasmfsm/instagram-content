// Dr Farsana's Ayur Care reel theme. Only colours from ayur_care/_system/ayur.css (see ../../README.md).
// The palette has no red: wrong or myth marks use the dark forest green.
const THEME = {
  brand: { name: "Dr Farsana's Ayur Care", logo: "logo.png" },
  fonts: {
    css: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@500;600;700&family=Manjari:wght@400;700&display=block",
    head: '"Playfair Display", Manjari, serif', body: '"DM Sans", Manjari, sans-serif', cap: 'Manjari, "DM Sans", sans-serif', label: '"DM Sans", sans-serif',
    load: ['700 37px "Playfair Display"', '700 37px Manjari', '400 22px Manjari', '600 22px "DM Sans"'],
    sample: "Aa മലയാളം", check: ["Playfair Display", "DM Sans", "Manjari"], lang: "ml",
  },
  line: { wobble: 0 },
  day: {
    BG: "#f3f7ef", INK: "#344238", HEAD: "#234b35", ACCENT: "#477a50", GOOD: "#477a50", BAD: "#234b35", PAPER: "#ffffff", TINT: "#dcebdd",
    MUTED: "#8baf83", LINE: "#234b35", HI: "#d5b78d", MARK_INK: "#234b35", CAP_BG: "#234b35", CAP_INK: "#f3f7ef",
  },
  night: {
    BG: "#234b35", INK: "#f3f7ef", ACCENT: "#d5b78d", GOOD: "#dcebdd", BAD: "#d5b78d", PAPER: "#234b35", TINT: "#477a50",
    MUTED: "#8baf83", LINE: "#dcebdd", CAP_BG: "#d5b78d", CAP_INK: "#234b35",
  },
  onAccent: "#ffffff",
  example: "ഉദാഹരണം",
  sayThis: "ശരി", notThis: "തെറ്റ്",
  endFoot: ["Everyone's skin is different.", "Personalised advice-ന് expert-നെ കാണുക."],
};
