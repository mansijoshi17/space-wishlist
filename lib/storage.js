"use client";

// Per-device storage: each person only ever sees the wishes they made in
// their own browser. No sample/other-people's wishes are shown.
const KEY = "starfield-wishes-v3";

export function loadStars() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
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
