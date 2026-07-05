"use client";

// Tiny synth sound effects via the Web Audio API — no audio files needed,
// works fully offline. Sounds are triggered by user gestures (launch release),
// so autoplay policies are satisfied.

let ctx = null;
let muted = false;

export function setMuted(v) {
  muted = !!v;
}
export function isMuted() {
  return muted;
}

function getCtx() {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function blip(ac, freq, start, dur, peak, type = "sine") {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.value = freq;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(peak, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(ac.destination);
  o.start(start);
  o.stop(start + dur + 0.02);
}

// whoosh sweep + rising sparkle arpeggio — plays as the star blasts off
export function playLaunch() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;

  // whoosh: a triangle sweeping upward
  const osc = ac.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(200, now);
  osc.frequency.exponentialRampToValueAtTime(900, now + 0.34);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.22, now + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
  osc.connect(g).connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.55);

  // sparkle: C6 E6 G6 C7
  const notes = [1046, 1318, 1568, 2093];
  notes.forEach((f, i) => blip(ac, f, now + 0.12 + i * 0.07, 0.22, 0.16));
}

// soft two-note chime — plays when the star settles into the sky
export function playArrive() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [1568, 2093].forEach((f, i) => blip(ac, f, now + i * 0.1, 0.5, 0.14));
}
