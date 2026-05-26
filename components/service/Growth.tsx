"use client"

import { useEffect, useRef, useState } from "react";
import styles from "./DesignAndBranding.module.scss";

/* ── Data ── */
const CATEGORIES = [
  {
    id: "dev",
    label: "GROWTH MARKETING ECOSYSTEM",
    cards : [
      {
        num: "01",
        title: "Performance Marketing",
        body: "Meta Ads, Google Ads, YouTube Ads — every rupee tracked, every campaign optimized for ROAS, not vanity metrics.",
      },
      {
        num: "02",
        title: "Search Engine Optimization (SEO)",
        body: "On-page, off-page, and technical SEO that gets your brand to page one. Keyword research, content strategy, backlinks, audits.",
      },
      {
        num: "03",
        title: "Conversion Rate Optimization (CRO)",
        body: "We don’t just bring traffic — we make sure it converts. Landing page optimization, A/B testing, and funnel improvements.",
      },
      {
        num: "04",
        title: "Email Marketing & Automation",
        body: "Newsletters, drip campaigns, lead nurturing flows — built on Mailchimp, Klaviyo, or custom SMTP setups.",
      },
    ],
  },
];

export default function Growth() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [vis, setVis] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  /* Intersection observer — animate when in view */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVis(true);
      },
      { threshold: 0.12 },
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
              setAnimKey((k) => k + 1);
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
