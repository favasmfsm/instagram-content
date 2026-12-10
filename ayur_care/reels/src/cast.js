// Ayur Care cast. The recurring character is Dr Farsana (../../README.md): a Malayali lady doctor, white coat,
// stethoscope, details in the brand greens. Same face, hair, coat and stethoscope every time: draw her only through drFarsana().
const LOOKS = {
  drFarsana: { skin: "#b9805b", hair: "bun", hairColor: "#1f1814", top: "#477a50", coat: "#ffffff", stetho: "#234b35" },
  // Supporting people.
  patient: { skin: "#c68b63", hair: "long", top: "#d5b78d" },
  friend: { skin: "#b07650", hair: "bob", top: "#8baf83" },
};
const drFarsana = (x, y, t0, o) => bust(x, y, t0, LOOKS.drFarsana, o);
// Small props drawn in the palette.
function leaf(x, y, s, rot, t0) { const outer = g; g = el("g", { transform: `translate(${x} ${y}) rotate(${rot})` }); pen(`M0,0Q${30 * s},${-34 * s} ${64 * s},0Q${30 * s},${34 * s} 0,0Z`, t0, { fill: "#8baf83", color: "#234b35", w: 2.4 }); g = outer; }
function oilBowl(x, y, s, t0) {
  pen(`M${x - 50 * s},${y}Q${x},${y + 60 * s} ${x + 50 * s},${y}Z`, t0, { fill: "#d5b78d", color: "#234b35", w: 3 });
  pen(`M${x - 50 * s},${y}h${100 * s}`, t0 + 0.2, { color: "#234b35", w: 3 });
}
