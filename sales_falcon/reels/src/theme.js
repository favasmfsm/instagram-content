// The Sales Falcon reel theme. Only the palette from sales_falcon/_system/design-brief.md (see ../../README.md).
// Nothing from PyngDesk or Wabadesk: clean flat lines, no hand-drawn wobble.
const THEME = {
  brand: { name: "The Sales Falcon", logo: "logo.png" },
  fonts: {
    css: "https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Inter:ital,wght@0,500;0,600;0,700;1,600&family=Baloo+Chettan+2:wght@600;700;800&display=block",
    head: 'Montserrat, "Baloo Chettan 2", sans-serif', body: 'Inter, "Baloo Chettan 2", sans-serif', cap: '"Baloo Chettan 2", Inter, sans-serif', label: "Inter, sans-serif",
    load: ['800 37px Montserrat', '700 37px "Baloo Chettan 2"', '600 22px "Baloo Chettan 2"', '600 22px Inter', '700 16px Inter'],
    sample: "Aa മലയാളം", check: ["Montserrat", "Inter", "Baloo Chettan 2"],
    // No lang: "ml": it switches Baloo Chettan 2 to reformed script, so ച്ച shows as ച് + ച.
  },
  line: { wobble: 0 },
  day: {
    BG: "#F6F4EF", INK: "#111418", HEAD: "#111418", ACCENT: "#FFC21A", GOOD: "#1FA855", BAD: "#E5484D", PAPER: "#F6F4EF", TINT: "#FFC21A33",
    MUTED: "#8A8F98", LINE: "#111418", HI: "#FFC21A", MARK_INK: "#111418", CAP_BG: "#111418", CAP_INK: "#F6F4EF",
  },
  night: {
    BG: "#111418", INK: "#F6F4EF", ACCENT: "#FFC21A", GOOD: "#1FA855", BAD: "#E5484D", PAPER: "#111418", TINT: "#FFC21A22",
    MUTED: "#8A8F98", LINE: "#F6F4EF", CAP_BG: "#FFC21A", CAP_INK: "#111418",
  },
  onAccent: "#111418",
  example: "Example",
  sayThis: "SAY THIS", notThis: "NOT THIS",
  endFoot: ["Follow @thesalesfalcon"],
};
