"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Whatwedo.module.scss";

/* ── Data ── */
const CATEGORIES = [
  {
    id: "dev",
    label: "BRAND/ CONTENT/ INFLUENCE",
    cards: [
      {
        num: "01",
        title: "Social Media Management",
        body: "End-to-end Instagram, Facebook, LinkedIn & YouTube. Strategy, calendars, posting, community management, and reporting.",
      },
      {
        num: "02",
        title: "Content & Copywriting",
        body: "SEO blogs, ad copy, captions, scripts, taglines, website copy — written to match your voice and hit the right audience.",
      },
      {
        num: "03",
        title: "Reel & Video Production",
        body: "Trending reels, brand films, product videos, and BTS — shot, edited, and optimized for each platform.",
      },
      {
        num: "04",
        title: " Influencer Marketing",
        body: "Curated collaborations across nano, micro, and macro creators. Outreach, briefing, content approvals, and performance tracking.",
      },
      {
        num: "05",
        title: " Public Relations (PR)",
        body: "Media coverage, press releases, brand mentions in top publications, and reputation management. Credibility, where it matters.",
      },
      {
        num: "06",
        title: "Event & Launch Campaigns",
        body: "Product launches, openings, activations — full 360° campaigns combining digital, on-ground, influencers, and PR.",
      },
    ],
  },
];

export default function Brand() {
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