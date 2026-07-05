"use client";

import { useEffect, useState } from "react";
import GalaxyBackground from "@/components/GalaxyBackground";
import WishStar from "@/components/WishStar";
import StarCreator from "@/components/StarCreator";
import LaunchPad from "@/components/LaunchPad";
import WishReveal from "@/components/WishReveal";
import { loadStars, saveStars } from "@/lib/storage";
import { setMuted, playArrive } from "@/lib/sound";

export default function Home() {
  const [stars, setStars] = useState([]);
  const [ready, setReady] = useState(false);
  const [creating, setCreating] = useState(false);
  const [pending, setPending] = useState(null); // star draft on the launch pad
  const [selected, setSelected] = useState(null);
  const [launchingId, setLaunchingId] = useState(null);
  const [theme, setTheme] = useState("day");
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    setStars(loadStars());
    const savedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("wishing-sky-theme")
        : null;
    if (savedTheme === "night" || savedTheme === "day") setTheme(savedTheme);
    const savedSound =
      typeof window !== "undefined"
        ? window.localStorage.getItem("wishing-sky-sound")
        : null;
    if (savedSound === "off") setSoundOn(false);
    setReady(true);
  }, []);

  useEffect(() => {
    setMuted(!soundOn);
    try {
      window.localStorage.setItem("wishing-sky-sound", soundOn ? "on" : "off");
    } catch {
      /* ignore */
    }
  }, [soundOn]);

  useEffect(() => {
    if (ready) saveStars(stars);
  }, [stars, ready]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("wishing-sky-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // creator finished -> move the star draft onto the launch pad
  function handleReady(draft) {
    setCreating(false);
    setPending(draft);
  }

  // slingshot flight finished -> the star arrives in the sky
  function handleArrived(star) {
    setStars((prev) => [...prev, star]);
    setPending(null);
    setLaunchingId(star.id);
    setTimeout(() => {
      setLaunchingId(null);
      playArrive(); // soft chime as it settles into the sky
      setSelected(star);
    }, 900);
  }

  // believe in a wish -> bump the counter (and keep the open card in sync)
  function handleBelieve(id) {
    setStars((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, believers: (s.believers || 0) + 1 } : s
      )
    );
    setSelected((sel) =>
      sel && sel.id === id
        ? { ...sel, believers: (sel.believers || 0) + 1 }
        : sel
    );
  }

  // a wish came true -> turn it golden and shrink it (stays in the sky)
  function handleGrant(id) {
    setStars((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, granted: true, grantedAt: Date.now(), size: 46 }
          : s
      )
    );
    setSelected((sel) =>
      sel && sel.id === id ? { ...sel, granted: true } : sel
    );
  }

  return (
    <main className="stage">
      <div className="nebula" aria-hidden="true" />
      <GalaxyBackground />

      {!pending && (
        <div className="top-controls">
          <button
            className="icon-btn"
            onClick={() => setSoundOn((s) => !s)}
            aria-label={soundOn ? "Mute sound" : "Unmute sound"}
            title={soundOn ? "sound on" : "sound off"}
          >
            {soundOn ? "🔊" : "🔇"}
          </button>
          <button
            className="icon-btn"
            onClick={() => setTheme((t) => (t === "day" ? "night" : "day"))}
            aria-label={theme === "day" ? "Switch to night sky" : "Switch to day sky"}
            title={theme === "day" ? "night sky" : "day sky"}
          >
            {theme === "day" ? "☾" : "☀"}
          </button>
        </div>
      )}

      {!pending && (
        <header className="topbar">
          <h1 className="brand">Wishing Sky</h1>
          <p className="brand__row" aria-hidden="true">
            <span>✦</span>
            <span className="brand__tag">
              {ready
                ? `${stars.length} wish${
                    stars.length === 1 ? "" : "es"
                  } in the sky`
                : "loading the sky"}
            </span>
            <span>✦</span>
          </p>
        </header>
      )}

      <div className="sky">
        {stars.map((s, i) => (
          <WishStar
            key={s.id}
            star={s}
            index={i}
            onSelect={setSelected}
            launching={s.id === launchingId}
          />
        ))}
      </div>

      {ready && stars.length === 0 && !creating && !pending && (
        <div className="empty-sky">
          <p className="empty-sky__title">your sky is empty ✦</p>
          <p className="empty-sky__sub">
            make your first wish and watch it drift up here
          </p>
        </div>
      )}

      <div className="dock">
        <button className="make-wish" onClick={() => setCreating(true)}>
          <span className="make-wish__star">✦</span>
          make a wish
        </button>
        <p className="dock__hint">tap a star to read its wish ✦</p>
      </div>

      {creating && (
        <StarCreator onClose={() => setCreating(false)} onLaunch={handleReady} />
      )}
      {pending && (
        <LaunchPad
          star={pending}
          onLaunched={handleArrived}
          onCancel={() => {
            setPending(null);
            setCreating(true);
          }}
        />
      )}
      {selected && (
        <WishReveal
          star={selected}
          onBelieve={handleBelieve}
          onGrant={handleGrant}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}
