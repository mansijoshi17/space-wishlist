"use client";

import { useState } from "react";
import PixelStar, { COLORS, FACE_LIST, ACCESSORIES } from "./PixelStar";
import PixelCanvas from "./PixelCanvas";
import PixelArt, { dominantColor } from "./PixelArt";

const FACE_LABEL = {
  happy: "happy",
  joyful: "^_^",
  sleepy: "sleepy",
  surprised: "oh!",
  wink: "wink",
  grumpy: "grr",
};

const ACC_LABEL = { none: "none", glasses: "glasses", hat: "party hat" };

const GRID = 16;
const EMPTY = () => Array(GRID * GRID).fill(null);

export default function StarCreator({ onClose, onLaunch }) {
  const [mode, setMode] = useState("pick"); // "pick" | "draw"
  const [color, setColor] = useState(COLORS[0].hex);
  const [face, setFace] = useState("happy");
  const [accessory, setAccessory] = useState("none");
  const [pixels, setPixels] = useState(EMPTY);
  const [erasing, setErasing] = useState(false);
  const [wish, setWish] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function paint(i) {
    setPixels((prev) => {
      const next = prev.slice();
      next[i] = erasing ? null : color;
      return next;
    });
  }

  function launch() {
    if (!wish.trim()) {
      setError("whisper a wish into your star ✦");
      return;
    }
    const base = {
      id: `w-${Date.now()}-${Math.round(Math.random() * 9999)}`,
      name: name.trim().slice(0, 24),
      wish: wish.trim().slice(0, 220),
      // keep clear of the header (top) and the dock (bottom)
      x: 8 + Math.random() * 80,
      y: 22 + Math.random() * 40,
      size: 58 + Math.round(Math.random() * 26),
      createdAt: Date.now(),
    };

    if (mode === "draw") {
      const painted = pixels.filter(Boolean).length;
      if (painted < 6) {
        setError("draw a little something first ✏️");
        return;
      }
      onLaunch({
        ...base,
        type: "draw",
        pixels,
        grid: GRID,
        color: dominantColor(pixels),
      });
    } else {
      onLaunch({ ...base, color, face, accessory });
    }
  }

  return (
    <div className="modal-veil" onClick={onClose}>
      <div
        className="creator"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Create your wish star"
      >
        <button className="creator__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <h2 className="creator__title">make a wish star</h2>

        <div className="mode-switch">
          <button
            type="button"
            className={`mode-btn${mode === "pick" ? " on" : ""}`}
            onClick={() => {
              setMode("pick");
              setError("");
            }}
          >
            ⭐ pick a star
          </button>
          <button
            type="button"
            className={`mode-btn${mode === "draw" ? " on" : ""}`}
            onClick={() => {
              setMode("draw");
              setError("");
            }}
          >
            ✏️ draw your own
          </button>
        </div>

        <div className="creator__grid">
          <div className="preview-wrap">
            {mode === "pick" ? (
              <div className="preview-box">
                <PixelStar
                  color={color}
                  face={face}
                  accessory={accessory}
                  size={150}
                />
              </div>
            ) : (
              <>
                <PixelCanvas
                  grid={GRID}
                  pixels={pixels}
                  onPaint={paint}
                  size={272}
                />
                <div className="draw-tools">
                  <button
                    type="button"
                    className={`chip${erasing ? " chip--on" : ""}`}
                    onClick={() => setErasing((e) => !e)}
                  >
                    {erasing ? "🧽 erasing" : "🧽 eraser"}
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => setPixels(EMPTY())}
                  >
                    ↺ clear
                  </button>
                </div>
              </>
            )}
            {mode === "pick" && (
              <p className="preview-name">
                {name.trim() ? name.trim() : "your star"}
              </p>
            )}
          </div>

          <div className="creator__form">
            <div className="field">
              <span>{mode === "draw" ? "brush color" : "color"}</span>
              <div className="swatches">
                {COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`swatch${
                      color === c.hex && !(mode === "draw" && erasing)
                        ? " swatch--on"
                        : ""
                    }`}
                    style={{ background: c.hex }}
                    onClick={() => {
                      setColor(c.hex);
                      if (mode === "draw") setErasing(false);
                    }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            {mode === "pick" && (
              <>
                <div className="field">
                  <span>face</span>
                  <div className="picker">
                    {FACE_LIST.map((fk) => (
                      <button
                        key={fk}
                        type="button"
                        className={`face-chip${face === fk ? " on" : ""}`}
                        onClick={() => setFace(fk)}
                      >
                        <PixelStar color={color} face={fk} size={30} />
                        <span>{FACE_LABEL[fk]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <span>accessory</span>
                  <div className="picker">
                    {ACCESSORIES.map((a) => (
                      <button
                        key={a}
                        type="button"
                        className={`face-chip${accessory === a ? " on" : ""}`}
                        onClick={() => setAccessory(a)}
                      >
                        <PixelStar
                          color={color}
                          face="happy"
                          accessory={a}
                          size={a === "hat" ? 34 : 30}
                        />
                        <span>{ACC_LABEL[a]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {mode === "draw" && (
              <p className="draw-hint">
                click &amp; drag to paint · tap a color to switch ✦
              </p>
            )}

            <label className="field">
              <span>your wish</span>
              <textarea
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                placeholder="i wish to..."
                maxLength={220}
                rows={3}
              />
              <small>{wish.length}/220</small>
            </label>

            <label className="field">
              <span>from (optional)</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your name"
                maxLength={24}
              />
            </label>
          </div>
        </div>

        {error && <p className="creator__error">{error}</p>}

        <button className="launch-btn" onClick={launch} type="button">
          to the launch pad ✦
        </button>
      </div>
    </div>
  );
}
