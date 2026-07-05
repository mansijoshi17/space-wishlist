"use client";

// ------- pastel palette (from the reference image) -------
export const COLORS = [
  { name: "Sunny", hex: "#ffd86b" },
  { name: "Blossom", hex: "#ffa9d4" },
  { name: "Lilac", hex: "#c9b6ff" },
  { name: "Sky", hex: "#a6d8ff" },
  { name: "Mint", hex: "#a9ecc8" },
  { name: "Coral", hex: "#ff9c9c" },
  { name: "Grape", hex: "#b7a1f0" },
  { name: "Aqua", hex: "#9fe6de" },
];

// ------- build the plump pixel-star silhouette once -------
const SIZE = 17;

function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0],
      yi = pts[i][1];
    const xj = pts[j][0],
      yj = pts[j][1];
    const hit =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (hit) inside = !inside;
  }
  return inside;
}

function buildStarGrid() {
  const c = (SIZE - 1) / 2;
  const outerR = 8,
    innerR = 5.6;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push([c + r * Math.cos(a), c + r * Math.sin(a)]);
  }
  const grid = [];
  for (let y = 0; y < SIZE; y++) {
    grid[y] = [];
    for (let x = 0; x < SIZE; x++) grid[y][x] = pointInPoly(x, y, pts);
  }
  return grid;
}

const STAR_GRID = buildStarGrid();

// body cells and outline (edge) cells
const BODY = [];
const EDGE = [];
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    if (!STAR_GRID[y][x]) continue;
    const edge =
      x === 0 ||
      y === 0 ||
      x === SIZE - 1 ||
      y === SIZE - 1 ||
      !STAR_GRID[y - 1][x] ||
      !STAR_GRID[y + 1][x] ||
      !STAR_GRID[y][x - 1] ||
      !STAR_GRID[y][x + 1];
    (edge ? EDGE : BODY).push([x, y]);
  }
}

// ------- kawaii faces (eye + mouth cells on the 17-grid) -------
const FACE_COLOR = "#5b4a72";
const BLUSH = [
  [3, 10],
  [4, 10],
  [12, 10],
  [13, 10],
];

export const FACES = {
  happy: {
    eyes: [
      [5, 8], [6, 8], [5, 9], [6, 9],
      [10, 8], [11, 8], [10, 9], [11, 9],
    ],
    mouth: [[7, 11], [8, 11], [9, 11], [8, 12]],
  },
  joyful: {
    eyes: [
      [4, 9], [5, 8], [6, 8], [7, 9],
      [9, 9], [10, 8], [11, 8], [12, 9],
    ],
    mouth: [[7, 11], [8, 12], [9, 11]],
  },
  sleepy: {
    eyes: [[5, 9], [6, 9], [10, 9], [11, 9]],
    mouth: [[8, 11]],
  },
  surprised: {
    eyes: [
      [5, 8], [6, 8], [5, 9], [6, 9],
      [10, 8], [11, 8], [10, 9], [11, 9],
    ],
    mouth: [[8, 11], [8, 12]],
  },
  wink: {
    eyes: [
      [5, 8], [6, 8], [5, 9], [6, 9],
      [9, 9], [10, 8], [11, 8], [12, 9],
    ],
    mouth: [[7, 11], [8, 12], [9, 11]],
  },
  grumpy: {
    eyes: [[5, 8], [6, 9], [7, 9], [11, 8], [10, 9], [9, 9]],
    mouth: [[7, 12], [8, 11], [9, 12]],
  },
};

export const FACE_LIST = Object.keys(FACES);

// ------- accessories -------
export const ACCESSORIES = ["none", "glasses", "hat"];

const GLASSES = [
  // left lens ring (cols 4-7, rows 7-10)
  [4, 7], [5, 7], [6, 7], [7, 7],
  [4, 8], [7, 8], [4, 9], [7, 9],
  [4, 10], [5, 10], [6, 10], [7, 10],
  // right lens ring (cols 9-12)
  [9, 7], [10, 7], [11, 7], [12, 7],
  [9, 8], [12, 8], [9, 9], [12, 9],
  [9, 10], [10, 10], [11, 10], [12, 10],
  // bridge
  [8, 8],
];

const HAT_BODY = [
  [7, -4], [8, -4], [9, -4],
  [7, -3], [8, -3], [9, -3],
  [6, -2], [7, -2], [8, -2], [9, -2], [10, -2],
  [6, -1], [7, -1], [8, -1], [9, -1], [10, -1],
];
const HAT_BAND = [[5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0]];
const HAT_POM = [[8, -5]];

// darken a hex by a factor for the pixel outline
function darken(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return `rgb(${r},${g},${b})`;
}

export default function PixelStar({
  color = "#ffd86b",
  face = "happy",
  accessory = "none",
  size = 90,
  className = "",
}) {
  const f = FACES[face] || FACES.happy;
  const hasHat = accessory === "hat";
  // reserve space above for the party hat
  const top = hasHat ? -6 : 0;
  const vbH = SIZE - top;
  const px = size / SIZE; // one cell in px
  const height = size * (vbH / SIZE);
  const outlineColor = darken(color, 0.66);

  const cell = (x, y, fill, key, extra) => (
    <rect key={key} x={x} y={y} width="1.02" height="1.02" fill={fill} {...extra} />
  );

  return (
    <svg
      className={className}
      width={size}
      height={height}
      viewBox={`0 ${top} ${SIZE} ${vbH}`}
      shapeRendering="crispEdges"
    >
      {BODY.map(([x, y], i) => cell(x, y, color, `b${i}`))}
      {EDGE.map(([x, y], i) => cell(x, y, outlineColor, `e${i}`))}
      {BLUSH.map(([x, y], i) =>
        cell(x, y, "#ff8fbf", `bl${i}`, { opacity: 0.55 })
      )}
      {f.eyes.map(([x, y], i) => cell(x, y, FACE_COLOR, `ey${i}`))}
      {f.mouth.map(([x, y], i) => cell(x, y, FACE_COLOR, `mo${i}`))}

      {accessory === "glasses" &&
        GLASSES.map(([x, y], i) => cell(x, y, "#4a3d63", `g${i}`))}

      {hasHat && (
        <>
          {HAT_BODY.map(([x, y], i) => cell(x, y, "#ff9ecd", `hb${i}`))}
          {HAT_BAND.map(([x, y], i) => cell(x, y, "#fff6df", `hn${i}`))}
          {HAT_POM.map(([x, y], i) => cell(x, y, "#ffd86b", `hp${i}`))}
        </>
      )}
    </svg>
  );
}
