"use client";

import { useState } from "react";
import PixelStar, { COLORS, FACE_LIST, ACCESSORIES } from "./PixelStar";

const FACE_LABEL = {
  happy: "happy",
  joyful: "^_^",
  sleepy: "sleepy",
  surprised: "oh!",
  wink: "wink",
  grumpy: "grr",
};

const ACC_LABEL = { none: "none", glasses: "glasses", hat: "party hat" };

export default function StarCreator({ onClose, onLaunch }) {
  const [color, setColor] = useState(COLORS[0].hex);
  const [face, setFace] = useState("happy");
  const [accessory, setAccessory] = useState("none");
  const [wish, setWish] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function launch() {
    if (!wish.trim()) {
      setError("Whisper a wish into your star ✦");
      return;
    }
    onLaunch({
      id: `w-${Date.now()}-${Math.round(Math.random() * 9999)}`,
      name: name.trim().slice(0, 24),
      wish: wish.trim().slice(0, 220),
      color,
      face,
      accessory,
      x: 8 + Math.random() * 84,
      y: 8 + Math.random() * 52,
      size: 58 + Math.round(Math.random() * 26),
      createdAt: Date.now(),
    });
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
        <p className="creator__sub">
          pick your little star, then whisper a wish ✦
        </p>

        <div className="creator__grid">
          <div className="preview-wrap">
            <div className="preview-box">
              <PixelStar
                color={color}
                face={face}
                accessory={accessory}
                size={150}
              />
            </div>
            <p className="preview-name">
              {name.trim() ? name.trim() : "your star"}
            </p>
          </div>

          <div className="creator__form">
            <div className="field">
              <span>color</span>
              <div className="swatches">
                {COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`swatch${color === c.hex ? " swatch--on" : ""}`}
                    style={{ background: c.hex }}
                    onClick={() => setColor(c.hex)}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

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
