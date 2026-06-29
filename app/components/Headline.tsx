"use client";

import { useEffect, useState } from "react";
import styles from "../coming-soon.module.css";

type WordPart = {
  text: string;
  variant?: "em" | "orange";
};

const LINES: WordPart[][] = [
  [{ text: "Adu" }, { text: "gagasan,", variant: "em" }],
  [{ text: "bukan" }, { text: "adu emosi.", variant: "orange" }],
];

export default function Headline() {
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    let delay = 350;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    let wordIndex = 0;

    for (const line of LINES) {
      for (const _word of line) {
        wordIndex++;
        const index = wordIndex;
        timeouts.push(
          setTimeout(() => setLitCount(index), delay),
        );
        delay += 155;
      }
    }

    return () => timeouts.forEach(clearTimeout);
  }, []);

  let wordIndex = 0;

  return (
    <h1 className={styles.headline}>
      {LINES.map((line, lineIdx) => (
        <div key={lineIdx}>
          {line.map((word, wordIdx) => {
            wordIndex++;
            const currentIndex = wordIndex;
            const isLit = currentIndex <= litCount;

            return (
              <span
                key={wordIdx}
                className={`${styles.hw} ${isLit ? styles.hwLit : ""}`}
              >
                {word.variant === "em" ? (
                  <em className={styles.hwEm}>{word.text}</em>
                ) : word.variant === "orange" ? (
                  <span className={styles.hwOrange}>{word.text}</span>
                ) : (
                  word.text
                )}
                {"\u00A0"}
              </span>
            );
          })}
        </div>
      ))}
    </h1>
  );
}
