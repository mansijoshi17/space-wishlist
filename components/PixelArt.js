"use client";

// Pick the most-used color in a drawing (used for the star's glow).
export function dominantColor(pixels) {
  const counts = {};
  let best = null;
  let bestN = 0;
  for (const c of pixels) {
    if (!c) continue;
    counts[c] = (counts[c] || 0) + 1;
    if (counts[c] > bestN) {
      bestN = counts[c];
      best = c;
    }
  }
  return best || "#ffd86b";
}

// Render a painted grid (array of hex-or-null, length grid*grid) as crisp pixels.
export default function PixelArt({ pixels, grid = 16, size = 90, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${grid} ${grid}`}
      shapeRendering="crispEdges"
    >
      {pixels.map((c, i) =>
        c ? (
          <rect
            key={i}
            x={i % grid}
            y={Math.floor(i / grid)}
            width="1.02"
            height="1.02"
            fill={c}
          />
        ) : null
      )}
    </svg>
  );
}
