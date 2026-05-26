"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Whyus.module.scss";

const CARDS = [
  {
    id: "01",
    number: "01",
    body: "Where bold ideas meet technical precision fluent in code and creativity.",
    posClass: "card01",
    delay: 0,
  },
  {
    id: "02",
    number: "02",
    body: "Turning digital challenges into scalable, results-driven solutions.",
    posClass: "card02",
    delay: 0.18,
  },
  {
    id: "03",
    number: "03",
    body: "High-performance backend solutions built for brands that demand reliability and sophistication.",
    posClass: "card03",
    delay: 0.08,
  },
  {
    id: "04",
    number: "04",
    body: "PR that transforms brand presence into industry-defining influence.",
    posClass: "card04",
    delay: 0.26,
  },
];

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.outer} ${visible ? styles.visible : ""}`}
    >
      {/* ── GHOST "WHY US" BG TEXT ── */}
      <span className={styles.bgText} aria-hidden>
        WHY US
      </span>

      {/* ── INNER ── */}
      <div className={styles.inner}>

        {/* ── DIAMOND ── */}
        <div className={styles.diamondWrap}>
          <Image
            src="/home/diamond-v.png"
            alt="Tech Prizm Diamond"
            fill
            priority
            style={{ objectFit: "contain", objectPosition: "center bottom" }}
          />
        </div>

        {/* ── CARDS ── */}
        {CARDS.map((card) => (
          <div
            key={card.id}
            className={`${styles.card} ${styles[card.posClass as keyof typeof styles]}`}
            style={{ transitionDelay: `${card.delay}s` }}
          >
            <span className={styles.num}>{card.number}</span>
            <p className={styles.cardBody}>{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}