"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Processsection.module.scss";

export default function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.section} ${vis ? styles.vis : ""}`}>

      {/* ── Deep blue radial bg glow ── */}
      <div className={styles.bgGlow} aria-hidden />

      {/* ═══════════════════════════
          ROBOT IMAGE  (absolute, left)
      ═══════════════════════════ */}
      <div className={styles.robot}>
        {/* Replace with your robot image path: src="/images/robot-hand.png" */}
        <Image
          src="/home/robot-hand.png"
          alt="Robot hand"
          fill
          priority
          style={{ objectFit: "contain", objectPosition: "bottom right" }}
        />
      </div>

      {/* ═══════════════════════════
          BADGE + HEADING  (absolute, top-left)
      ═══════════════════════════ */}
      <div className={styles.leftContent}>
        <span className={styles.badge}>OUR PROCESS</span>
        <h2 className={styles.heading}>
          THE SHAPE OF<br />OUR WORK
        </h2>
        <p className={styles.desc}>
          We don't start with templates. We start with questions, and end
          with work that actually moves the needle.
        </p>
      </div>

      {/* ═══════════════════════════
          GHOST TEXT  (behind cards)
      ═══════════════════════════ */}
      <div className={styles.ghost} aria-hidden>
        <span>ORE/</span>
        <span>RING/</span>
        <span>AFT/</span>
      </div>

      {/* ═══════════════════════════
          CARD 02 — WHITE · top-center-left
      ═══════════════════════════ */}
      <div className={`${styles.card} ${styles.c02}`}>
        <span className={styles.num02}>02</span>
        <div className={styles.cardBottom}>
          <h3 className={styles.title02}>STRATEGIES</h3>
          <p className={styles.body02}>
            Insight becomes a plan. Every deliverable has a reason — and every
            reason comes from Discovery
          </p>
        </div>
        {/* Fold corner decoration */}
        <div className={styles.fold} aria-hidden />
      </div>

      {/* ═══════════════════════════
          CARD 04 — DARK · top-right
      ═══════════════════════════ */}
      <div className={`${styles.card} ${styles.c04}`}>
        <span className={styles.num}>04</span>
        <div className={styles.cardBottom}>
          <h3 className={styles.cardTitle}>QA &amp; TESTING</h3>
          <p className={styles.cardBody}>
            We break it here so it doesn't break in public
          </p>
        </div>
      </div>

      {/* ═══════════════════════════
          CARD 01 — DARK · bottom-left
      ═══════════════════════════ */}
      <div className={`${styles.card} ${styles.c01}`}>
        <span className={styles.num}>01</span>
        <div className={styles.cardBottom}>
          <h3 className={styles.cardTitle}>DISCOVER</h3>
          <p className={styles.cardBody}>
            We start with the outcome you want , traffic, footfall, trust,
            revenue , not the deliverable.
          </p>
        </div>
      </div>

      {/* ═══════════════════════════
          CARD 03 — BLUE · bottom-center
      ═══════════════════════════ */}
      <div className={`${styles.card} ${styles.c03}`}>
        <span className={styles.num03}>03</span>
        <div className={styles.cardBottom}>
          <h3 className={styles.cardTitle03}>BUILT</h3>
          <p className={styles.cardBody03}>
            Design and development run side by side — so what's being designed
            is already being built.
          </p>
        </div>
      </div>

      {/* ═══════════════════════════
          RIGHT  — tagline + CTA
      ═══════════════════════════ */}
      <div className={styles.right}>
        <p className={styles.tagline}>
          We stay till month{" "}
          <span className={styles.hi}>six</span>
          {" "}when the work actually{" "}
          <span className={styles.hi}>compounds</span>
        </p>
        <Link href="/contact" className={styles.cta}>
          CONTACT US
        </Link>
      </div>

    </section>
  );
}