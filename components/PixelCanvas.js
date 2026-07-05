"use client";

import { useRef } from "react";

// A simple pixel-art paint grid. Click/drag to paint cells with the current
// color (or erase). Works with mouse and touch.
export default function PixelCanvas({ grid, pixels, onPaint, size = 272 }) {
  const ref = useRef(null);
  const drawing = useRef(false);
  const last = useRef(-1);

  function cellFromEvent(e) {
    const rect = ref.current.getBoundingClientRect();
    const cx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const cy = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    const gx = Math.floor((cx / rect.width) * grid);
    const gy = Math.floor((cy / rect.height) * grid);
    if (gx < 0 || gy < 0 || gx >= grid || gy >= grid) return -1;
    return gy * grid + gx;
  }

  function paintAt(e) {
    const i = cellFromEvent(e);
    if (i < 0 || i === last.current) return;
    last.current = i;
    onPaint(i);
  }

  function down(e) {
    e.preventDefault();
    drawing.current = true;
    last.current = -1;
    paintAt(e);
  }
  function move(e) {
    if (!drawing.current) return;
    e.preventDefault();
    paintAt(e);
  }
  function up() {
    drawing.current = false;
    last.current = -1;
  }

  return (
    <div
      className="pxcanvas"
      ref={ref}
      style={{ width: size, height: size, "--g": grid }}
      onMouseDown={down}
      onMouseMove={move}
      onMouseUp={up}
      onMouseLeave={up}
      onTouchStart={down}
      onTouchMove={move}
      onTouchEnd={up}
    >
      {pixels.map((c, i) => (
        <div
          key={i}
          className="pxcell"
          style={c ? { background: c } : undefined}
        />
      ))}
    </div>
  );
}
