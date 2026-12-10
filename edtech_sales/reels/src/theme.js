// EdTech Sales Master reel theme. Only tokens from edtech_sales/_system/tokens.json (see ../../README.md).
// Text on orange is navy, never white.
const THEME = {
  brand: { name: "EdTech Sales Master", logo: "logo.png" },
  fonts: {
    css: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=DM+Sans:wght@500;600;700&display=block",
    head: '"Bricolage Grotesque", sans-serif', body: '"DM Sans", sans-serif', label: '"DM Sans", sans-serif',
    load: ['700 37px "Bricolage Grotesque"', '600 22px "DM Sans"', '700 22px "DM Sans"'],
    check: ["Bricolage Grotesque", "DM Sans"], lang: "en",
  },
  line: { wobble: 0 },
  day: {
    BG: "#f7f5f0", INK: "#1c2533", HEAD: "#0f1f3a", ACCENT: "#ff6b1a", GOOD: "#1f3a64", BAD: "#c2470a", PAPER: "#ffffff", TINT: "#e4ecf7",
    MUTED: "#1f3a64", LINE: "#0f1f3a", HI: "#ffc24b", MARK_INK: "#0f1f3a", CAP_BG: "#0f1f3a", CAP_INK: "#ffffff",
  },
  night: {
    BG: "#0f1f3a", INK: "#f7f5f0", ACCENT: "#ffc24b", GOOD: "#ffc24b", BAD: "#ff6b1a", PAPER: "#1f3a64", TINT: "#1f3a64",
    MUTED: "#e4ecf7", LINE: "#e4ecf7", CAP_BG: "#ff6b1a", CAP_INK: "#0f1f3a",
  },
  onAccent: "#0f1f3a",
  example: "Example",
  sayThis: "SAY THIS", notThis: "NOT THIS",
  endFoot: ["Follow for one script a day"],
};
