"use client";

import { useState } from "react";
import PixelStar from "./PixelStar";
import PixelArt from "./PixelArt";

export default function WishReveal({ star, onClose, onBelieve, onGrant }) {
  const [pop, setPop] = useState(0);
  if (!star) return null;
  const believers = star.believers || 0;
  const granted = !!star.granted;
  const isDraw = !!star.pixels;
  const displayColor = granted && !isDraw ? "#ffd86b" : star.color;

  function believe() {
    setPop((p) => p + 1);
    onBelieve && onBelieve(star.id);
  }

  return (
    <div className="modal-veil" onClick={onClose}>
      <div
        className={`reveal${granted ? " reveal--granted" : ""}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="A wish"
        style={{ "--glow": displayColor }}
      >
        <button className="creator__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {granted && <p className="reveal__crown">✨ this wish came true ✨</p>}

        <div className="reveal__star">
          {isDraw ? (
            <PixelArt pixels={star.pixels} grid={star.grid || 16} size={132} />
          ) : (
            <PixelStar
              color={displayColor}
              face={star.face}
              accessory={star.accessory}
              size={132}
            />
          )}
        </div>
        <p className="reveal__wish">“{star.wish}”</p>
        <p className="reveal__by">— {star.name ? star.name : "a wandering dreamer"}</p>

        <button className="believe-btn" onClick={believe} type="button">
          <span className="believe-btn__spark">✦</span> believe in this wish
        </button>
        <p className="reveal__believers">
          {believers > 0
            ? `${believers} ${believers === 1 ? "soul believes" : "souls believe"} in this ✦`
            : "be the first to believe ✦"}
          {pop > 0 && (
            <span key={pop} className="believe-pop" aria-hidden="true">
              +✦
            </span>
          )}
        </p>

        {!granted && (
          <button
            className="grant-btn"
            type="button"
            onClick={() => onGrant && onGrant(star.id)}
          >
            ⭐ it came true!
          </button>
        )}
      </div>
    </div>
  );
}
