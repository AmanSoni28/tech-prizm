"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Whatwedo.module.scss";

/* ── Data ── */
const CATEGORIES = [
  {
    id: "dev",
    label: "Development and Engineering",
    cards: [
      {
        num: "01",
        title: "Full-Stack Web Development",
        body: "High-performance websites and web apps using MERN & Next.js. From landing pages to complex platforms — fast, scalable, conversion-focused.",
      },
      {
        num: "02",
        title: "Web Application Development",
        body: "Custom-built web software tailored to your business workflows. From dashboards to SaaS platforms, we turn ideas into powerful digital products.",
      },
      {
        num: "03",
        title: "Generative AI Integrations",
        body: "Integrate ChatGPT, Claude & AI tools into your product. From AI chatbots to automation systems, we build smarter digital experiences.",
      },
      {
        num: "04",
        title: "API Development & Integrations",
        body: "Secure, scalable APIs and seamless third-party integrations. Payments, CRMs, AI tools — everything connected, everything smooth.",
      },
      {
        num: "05",
        title: "Cloud Deployment & Optimization",
        body: "Modern cloud infrastructure with performance-first architecture. Fast load times, high uptime, and scalable systems that grow with you.",
      },
      {
        num: "06",
        title: "Performance & Maintenance",
        body: "Lightning-fast load speeds, smooth UX, and ongoing support. Because slow websites lose revenue — and good products need to evolve.",
      },
    ],
  },
];

export default function WhatWeDo() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [vis, setVis] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  /* Intersection observer — animate when in view */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVis(true); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const active = CATEGORIES[activeIdx];

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${vis ? styles.vis : ""}`}
    >
      {/* ── Heading ── */}
      <div className={styles.headWrap}>
        <h2 className={styles.mainTitle}>WHAT WE DO</h2>
        <p className={styles.mainSub}>Everything Under one Roof</p>
      </div>

      {/* ── Category pill (centered) ── */}
      <div className={styles.pillRow}>
        {CATEGORIES.map((cat, i) => (
          <button
            key={cat.id}
            className={`${styles.catPill} ${i === activeIdx ? styles.catActive : ""}`}
            onClick={() => {
              setActiveIdx(i);
              setAnimKey(k => k + 1);
            }}
          >
            {cat.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* ── Cards grid with dotted-corner overlay ── */}
      <div
        className={`${styles.gridWrap} ${vis ? styles.gridVis : ""}`}
        key={animKey}
      >
        {/* Corner dots on the outer grid boundary */}
        <span className={`${styles.dot} ${styles.dotTL}`} />
        <span className={`${styles.dot} ${styles.dotTR}`} />
        <span className={`${styles.dot} ${styles.dotBL}`} />
        <span className={`${styles.dot} ${styles.dotBR}`} />
        {/* Mid-row dots (between row 1 and row 2) */}
        <span className={`${styles.dot} ${styles.dotML}`} />
        <span className={`${styles.dot} ${styles.dotMR}`} />

        <div className={styles.grid}>
          {active.cards.map((card, i) => (
            <div
              className={styles.card}
              key={card.num}
              style={{ transitionDelay: `${0.06 * i}s` }}
            >
              {/* corner dots per card intersection */}
              <span className={`${styles.cdot} ${styles.cdotTL}`} />
              <span className={`${styles.cdot} ${styles.cdotTR}`} />
              <span className={`${styles.cdot} ${styles.cdotBL}`} />
              <span className={`${styles.cdot} ${styles.cdotBR}`} />

              <div className={styles.cardHead}>
                <span className={styles.num}>{card.num}</span>
                <h3 className={styles.cardTitle}>{card.title}</h3>
              </div>
              <p className={styles.cardBody}>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}