"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../coming-soon.module.css";

type Side = "pro" | "kontra";
type Badge = "pro" | "kontra" | "data" | "opini";

type ArgCard = {
  side: Side;
  av: string;
  name: string;
  ver: boolean;
  b1: Badge;
  b2: Badge;
  text: string;
};

const ARG_CARDS: ArgCard[] = [
  {
    side: "pro",
    av: "A",
    name: "Ahmad R.",
    ver: true,
    b1: "pro",
    b2: "data",
    text: "Produktivitas naik 22% dalam uji coba di 61 perusahaan Inggris.",
  },
  {
    side: "kontra",
    av: "R",
    name: "Rizky M.",
    ver: true,
    b1: "kontra",
    b2: "opini",
    text: "Budaya kerja kita masih berbasis jam hadir, bukan output.",
  },
  {
    side: "pro",
    av: "S",
    name: "Sari W.",
    ver: false,
    b1: "pro",
    b2: "opini",
    text: "Burnout adalah musuh produktivitas jangka panjang.",
  },
  {
    side: "kontra",
    av: "D",
    name: "Dewi A.",
    ver: true,
    b1: "kontra",
    b2: "data",
    text: "GDP kita $4.900 — negara sukses rata-rata $40.000+.",
  },
];

const BADGE_CLASS: Record<Badge, string> = {
  pro: styles.abadgePro,
  kontra: styles.abadgeKontra,
  data: styles.abadgeData,
  opini: styles.abadgeOpini,
};

function TypingIndicator({
  side,
  show,
}: {
  side: Side;
  show: boolean;
}) {
  return (
    <div
      className={`${styles.atyping} ${side === "pro" ? styles.atypingPro : styles.atypingKontra} ${show ? styles.atypingShow : ""}`}
    >
      <div className={styles.tdot} />
      <div className={styles.tdot} />
      <div className={styles.tdot} />
    </div>
  );
}

function ArgCardItem({
  card,
  visible,
}: {
  card: ArgCard;
  visible: boolean;
}) {
  return (
    <div
      className={`${styles.acard} ${card.side === "pro" ? styles.acardPro : styles.acardKontra} ${visible ? styles.acardVis : ""}`}
    >
      <div className={styles.auser}>
        <div
          className={`${styles.aav} ${card.side === "pro" ? styles.aavPro : styles.aavKontra}`}
        >
          {card.av}
        </div>
        <span className={styles.aname}>{card.name}</span>
        {card.ver && <span className={styles.aver}>✓ Verified</span>}
      </div>
      <div className={styles.abadges}>
        <span className={`${styles.abadge} ${BADGE_CLASS[card.b1]}`}>
          {card.b1.toUpperCase()}
        </span>
        <span className={`${styles.abadge} ${BADGE_CLASS[card.b2]}`}>
          {card.b2.toUpperCase()}
        </span>
      </div>
      <div
        className={`${styles.atext} ${card.side === "pro" ? styles.atextPro : styles.atextKontra}`}
      >
        {card.text}
      </div>
    </div>
  );
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function ProKontraCards() {
  const [cards, setCards] = useState<
    { card: ArgCard; visible: boolean; key: number }[]
  >([]);
  const [typingSide, setTypingSide] = useState<Side | null>(null);
  const runIdRef = useRef(0);

  useEffect(() => {
    const runId = ++runIdRef.current;
    let cancelled = false;

    async function runCards() {
      while (!cancelled && runIdRef.current === runId) {
        setCards([]);
        setTypingSide(null);

        await wait(2000);
        if (cancelled) return;

        for (const card of ARG_CARDS) {
          if (cancelled) return;

          setTypingSide(card.side);
          await wait(1100);
          if (cancelled) return;

          setTypingSide(null);

          const key = Date.now() + Math.random();
          setCards((prev) => [...prev, { card, visible: false, key }]);

          await wait(50);
          if (cancelled) return;

          setCards((prev) =>
            prev.map((item) =>
              item.key === key ? { ...item, visible: true } : item,
            ),
          );

          await wait(700);
        }

        await wait(4500);
      }
    }

    runCards();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={styles.pkCol}>
      <div className={styles.topicLbl}>4 HARI KERJA DI INDONESIA?</div>

      {cards.map(({ card, visible, key }) => (
        <ArgCardItem key={key} card={card} visible={visible} />
      ))}

      <TypingIndicator side="pro" show={typingSide === "pro"} />
      <TypingIndicator side="kontra" show={typingSide === "kontra"} />
    </div>
  );
}
