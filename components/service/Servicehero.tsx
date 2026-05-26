"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Servicehero.module.scss";

export default function ServiceHero() {
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVis(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`${styles.section} ${vis ? styles.vis : ""}`}>
      {/* bg image is assumed to be set by parent/layout */}

      {/* ── Bottom-left text block ── */}
      <div className={styles.leftBlock}>
        <p className={styles.overline}>OUR SERVICE</p>
        <h1 className={styles.heading}>
          WHATEVER YOU’RE BUILDING, WE BRING<br /> THE FULL SPECTRUM
        </h1>
      </div>

      {/* ── Right side: italic tagline + badge + arrow ── */}
      <div className={styles.rightBlock}>
        <p className={styles.tagline}>
          We turn ambitious ideas into digital products, sharp<br /> brand identities, and campaigns that move <br /> numbers.
        </p>

        {/* Circular badge image */}
        <div className={styles.badge}>
          <Image
            src="/service/home-circle-img1.png"
            alt="AI Automation badge"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>

      {/* ── Scroll-down arrow button (bottom-right) ── */}
      <button
        className={styles.scrollBtn}
        aria-label="Scroll down"
        onClick={() =>
          window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
        }
      >
        <span className={styles.scrollCircle} />
        <svg
          className={styles.chevrons}
          viewBox="0 0 24 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polyline
            points="2,2 12,10 22,2"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="2,9 12,17 22,9"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
        </svg>
      </button>
    </section>
  );
}