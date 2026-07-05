"use client";

import { useEffect, useRef } from "react";

// Cream pixel sky: scattered pastel pixel sparkles that softly twinkle.
const PALETTE = ["#ffd86b", "#ffa9d4", "#c9b6ff", "#a6d8ff", "#a9ecc8", "#ff9c9c"];

export default function GalaxyBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let sparks = [];
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const rand = (a, b) => a + Math.random() * (b - a);

    // a pixel sparkle: a plus/diamond made of little squares
    function drawSpark(x, y, s, color, alpha) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      // center
      ctx.fillRect(x - s, y - s, s * 2, s * 2);
      // arms
      ctx.fillRect(x - s, y - s * 3, s * 2, s * 2);
      ctx.fillRect(x - s, y + s, s * 2, s * 2);
      ctx.fillRect(x - s * 3, y - s, s * 2, s * 2);
      ctx.fillRect(x + s, y - s, s * 2, s * 2);
    }

    function build() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round((width * height) / 26000);
      sparks = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        s: Math.random() > 0.7 ? 2 : 1, // pixel unit size
        base: rand(0.35, 0.85),
        tw: rand(0.5, 1.8),
        phase: Math.random() * Math.PI * 2,
        color: PALETTE[(Math.random() * PALETTE.length) | 0],
      }));
    }

    let t = 0;
    function frame() {
      t += 1;
      ctx.clearRect(0, 0, width, height);
      for (const sp of sparks) {
        const a =
          sp.base + Math.sin(t * 0.02 * sp.tw + sp.phase) * 0.3;
        drawSpark(sp.x, sp.y, sp.s, sp.color, Math.max(0, Math.min(1, a)));
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    build();
    frame();

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="galaxy-canvas" aria-hidden="true" />;
}
