"use client";

import PixelStar from "./PixelStar";
import PixelArt from "./PixelArt";

export default function WishStar({ star, index, onSelect, launching }) {
  const size = star.size || 64;
  const granted = !!star.granted;
  const isDraw = !!star.pixels;
  // hand-drawn art keeps its own colors even when granted; only star kits go gold
  const displayColor = granted && !isDraw ? "#ffd86b" : star.color;
  // more believers -> stronger pixel glow (capped)
  const believers = star.believers || 0;
  const glow = granted ? 16 : Math.min(18, believers * 1.6);
  const style = {
    left: `${star.x}%`,
    top: `${star.y}%`,
    // deterministic-ish per-star drift timing so it feels alive
    animationDelay: `${(index % 7) * -1.3}s`,
    "--glow": displayColor,
    filter: glow > 0 ? `drop-shadow(0 0 ${glow}px ${displayColor})` : "none",
  };

  return (
    <button
      className={`wish-star${launching ? " wish-star--launch" : ""}${
        granted ? " wish-star--granted" : ""
      }`}
      style={style}
      onClick={() => onSelect(star)}
      aria-label={`A wish star${star.name ? " by " + star.name : ""}${
        granted ? " that came true" : ""
      }. Tap to read the wish.`}
    >
      {granted ? (
        <span className="wish-star__loved" aria-hidden="true">
          ✨
        </span>
      ) : (
        believers >= 3 && (
          <span className="wish-star__loved" aria-hidden="true">
            ✦
          </span>
        )
      )}
      <span className="wish-star__floaty">
        {isDraw ? (
          <PixelArt pixels={star.pixels} grid={star.grid || 16} size={size} />
        ) : (
          <PixelStar
            color={displayColor}
            face={star.face}
            accessory={star.accessory}
            size={size}
          />
        )}
      </span>
    </button>
  );
}
