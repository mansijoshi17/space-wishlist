"use client";

const KEY = "starfield-wishes-v2";

// A few gentle sample wishes so the sky is never empty on first visit.
function seedStars() {
  return [
    {
      id: "seed-1",
      name: "Luna",
      wish: "To travel somewhere I've never been and watch the stars from a new sky.",
      color: "#ffa9d4",
      face: "happy",
      accessory: "hat",
      x: 24,
      y: 28,
      size: 78,
      believers: 12,
      createdAt: 0,
    },
    {
      id: "seed-2",
      name: "Nova",
      wish: "To finish the little project I keep dreaming about.",
      color: "#a6d8ff",
      face: "joyful",
      accessory: "glasses",
      x: 72,
      y: 24,
      size: 70,
      believers: 5,
      createdAt: 0,
    },
    {
      id: "seed-3",
      name: "Comet",
      wish: "To be a little braver every single day.",
      color: "#ffd86b",
      face: "wink",
      accessory: "none",
      x: 52,
      y: 40,
      size: 46,
      granted: true,
      grantedAt: 0,
      createdAt: 0,
    },
    {
      id: "seed-4",
      name: "Pixie",
      wish: "To laugh more and worry less.",
      color: "#a9ecc8",
      face: "sleepy",
      accessory: "none",
      x: 16,
      y: 55,
      size: 60,
      createdAt: 0,
    },
  ];
}

export function loadStars() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return seedStars();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedStars();
    return parsed;
  } catch {
    return seedStars();
  }
}

export function saveStars(stars) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(stars));
  } catch {
    /* storage might be full or blocked — sky just won't persist */
  }
}
