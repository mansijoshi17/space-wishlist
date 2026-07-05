"use client";

import { useEffect, useRef, useState } from "react";
import PixelStar from "./PixelStar";
import PixelArt from "./PixelArt";
import { playLaunch } from "@/lib/sound";

const STAR_SIZE = 96;

// The star rests at the bottom of the screen. Pull it back (drag) and release
// to slingshot it up into space with a hyperspace warp flash.
export default function LaunchPad({ star, onLaunched, onCancel }) {
  const [pos, setPos] = useState(null); // {x, y} in px
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState("aim"); // aim | fly

  const restRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const rafRef = useRef(0);
  const doneRef = useRef(false);

  // radial warp streaks (fixed set so they don't reshuffle each render)
  const [lines] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      angle: (360 / 30) * i + (Math.random() * 8 - 4),
      len: 42 + Math.random() * 55,
      delay: Math.random() * 0.12,
    }))
  );

  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rest = { x: w / 2, y: h - 150 };
    restRef.current = rest;
    posRef.current = { ...rest };
    setPos({ ...rest });
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  function onDown(e) {
    if (phase !== "aim") return;
    e.preventDefault();
    draggingRef.current = true;
    setDragging(true);
  }
  function onMove(e) {
    if (!draggingRef.current) return;
    const p = { x: e.clientX, y: e.clientY };
    posRef.current = p;
    setPos(p);
  }
  function onUp() {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    launch();
  }

  function launch() {
    const rest = restRef.current;
    const cur = posRef.current;
    let dx = rest.x - cur.x;
    let dy = rest.y - cur.y;
    let pull = Math.hypot(dx, dy);
    if (pull < 26) {
      // a gentle tap just sends it straight up
      dx = 0;
      dy = -1;
      pull = 130;
    }
    const norm = Math.hypot(dx, dy) || 1;
    const speed = Math.min(48, 13 + pull * 0.14);
    velRef.current = { x: (dx / norm) * speed, y: (dy / norm) * speed };
    playLaunch(); // whoosh + sparkle as it blasts off
    setPhase("fly");
    rafRef.current = requestAnimationFrame(step);
  }

  function step() {
    const v = velRef.current;
    const p = posRef.current;
    p.x += v.x;
    p.y += v.y;
    v.x *= 1.055;
    v.y *= 1.055; // accelerate into the distance
    posRef.current = { x: p.x, y: p.y };
    setPos({ x: p.x, y: p.y });

    const off =
      p.y < -160 ||
      p.x < -160 ||
      p.x > window.innerWidth + 160 ||
      p.y > window.innerHeight + 160;
    if (off) {
      finish();
      return;
    }
    rafRef.current = requestAnimationFrame(step);
  }

  function finish() {
    if (doneRef.current) return;
    doneRef.current = true;
    cancelAnimationFrame(rafRef.current);
    onLaunched(star);
  }

  if (!pos) return null;

  const rest = restRef.current;
  const flying = phase === "fly";
  const angle =
    (Math.atan2(velRef.current.y, velRef.current.x) * 180) / Math.PI + 90;

  return (
    <div
      className="launchpad"
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
    >
      {phase === "aim" && (
        <>
          <div className="launchpad__top">
            <p className="launchpad__hint">
              Pull your star back &amp; let go to blast it into space 🚀
            </p>
            <button className="launchpad__cancel" onClick={onCancel}>
              ✕ back
            </button>
          </div>

          {/* slingshot aim band */}
          {dragging && (
            <svg className="launchpad__band" width="100%" height="100%">
              <line
                x1={rest.x}
                y1={rest.y}
                x2={pos.x}
                y2={pos.y}
                stroke="rgba(107,91,126,0.55)"
                strokeWidth="3"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </>
      )}

      {/* hyperspace warp */}
      {flying && (
        <div className="warp">
          <div className="warp__flash" />
          <div className="warp__lines">
            {lines.map((l, i) => (
              <span
                key={i}
                className="warp__line"
                style={{
                  "--a": `${l.angle}deg`,
                  "--len": `${l.len}vmax`,
                  animationDelay: `${l.delay}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div
        className={`launch-star${dragging ? " is-drag" : ""}${
          flying ? " is-fly" : ""
        }`}
        style={{
          left: pos.x,
          top: pos.y,
          "--glow": star.color,
          transform: flying
            ? `translate(-50%, -50%) rotate(${angle}deg)`
            : "translate(-50%, -50%)",
        }}
        onPointerDown={onDown}
      >
        {flying && <span className="launch-star__tail" />}
        {star.pixels ? (
          <PixelArt pixels={star.pixels} grid={star.grid || 16} size={STAR_SIZE} />
        ) : (
          <PixelStar
            color={star.color}
            face={star.face}
            accessory={star.accessory}
            size={STAR_SIZE}
          />
        )}
      </div>
    </div>
  );
}
