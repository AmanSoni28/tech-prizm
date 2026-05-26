"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Quotesection.module.scss";

export default function QuoteSection() {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.section} ${vis ? styles.vis : ""}`}>
      <p className={styles.quote}>
        <span className={styles.mark}>"</span>
        Code that ships. Campaigns that hit. Content
        <br />
        that converts. All in one room.
        <span className={styles.mark}>"</span>
      </p>
    </section>
  );
}