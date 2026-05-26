"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Brandbanner.module.scss";

export default function BrandBanner() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.05 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.section} ${vis ? styles.vis : ""}`}>
      {/* ── Top-center blue atmospheric glow ── */}
      <div className={styles.topGlow} aria-hidden />

      {/* ── RIGHT crystal star (user provides img) ── */}
      <div className={styles.starRight}>
        {/*
          Replace src with your crystal star image.
          e.g. src="/images/crystal-star.png"
        */}
        <Image
          src="/home/star.png"
          alt=""
          fill
          priority
          style={{ objectFit: "contain", objectPosition: "top right" }}
        />
      </div>

      {/* ── Main content ── */}
      <div className={styles.content}>
        {/* ── Heading ── */}
        <h2 className={styles.heading}>
          <span className={styles.line}>
            WHERE BRANDS STOP BEING INVISIBLE <br></br>AND START BEIGN IMPOSSIBLE TO IGNORE IN
            <br></br>THEIR MARKETS
          </span>
        </h2>

        {/* ── Bottom-right: body + CTA ── */}
        <div className={styles.bottomRight}>
          <p className={styles.body}>
            we deliver solutions that drive real business results. Ready to
            transform&nbsp; your digital presence? Let's build something
            extraordinary together.
          </p>
          <Link href="/contact" className={styles.cta}>
            CONTACT US
          </Link>
        </div>
      </div>
    </section>
  );
}
