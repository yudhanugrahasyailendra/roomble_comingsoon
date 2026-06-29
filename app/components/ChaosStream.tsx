"use client";

import { useEffect, useRef } from "react";
import styles from "../coming-soon.module.css";

const CHAOS_COMMENTS = [
  "dasar b*d*h ga ngerti apa-apa 😂",
  "SETUJU BANGET BROOO 🔥🔥🔥",
  "mana datanya??? omong doang",
  "wkwkwk ga nyambung sih mas",
  "ini jelas propaganda 🤡",
  "BOHONG SEMUA BOHONG 😡",
  "yang bener aja bro 💀",
  "bukan begitu caranya mikir 🤦",
  "capek banget baca komennya",
  "HADEH cape lihat orang kayak gini",
  "ga ada gunanya debat sama lo",
  "emang susah kalo ga sekolah 🙃",
];

const COL_HEIGHT = 230;

export default function ChaosStream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const commentIndexRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function spawnChaos() {
      const el = document.createElement("div");
      el.className = styles.cc;
      el.textContent =
        CHAOS_COMMENTS[commentIndexRef.current++ % CHAOS_COMMENTS.length];
      el.style.bottom = "-55px";
      el.style.opacity = "0";
      container!.appendChild(el);

      const start = performance.now();
      const dur = 4200 + Math.random() * 900;

      function tick(now: number) {
        const p = Math.min((now - start) / dur, 1);
        el.style.bottom = `${-55 + (COL_HEIGHT + 70) * p}px`;
        el.style.opacity =
          p < 0.08
            ? (p / 0.08).toFixed(3)
            : p > 0.8
              ? (1 - (p - 0.8) / 0.2).toFixed(3)
              : "1";
        if (p < 1) requestAnimationFrame(tick);
        else el.remove();
      }

      requestAnimationFrame(tick);
    }

    spawnChaos();
    const interval = setInterval(spawnChaos, 780);

    return () => clearInterval(interval);
  }, []);

  return <div ref={containerRef} className={styles.chaosCol} />;
}
