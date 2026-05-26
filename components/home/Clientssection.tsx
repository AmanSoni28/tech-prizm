"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Clientssection.module.scss";

const CLIENTS = [
  { name: "Snow Village", logo: "/home/snow-village-logo.png" },
  { name: "Novena Green", logo: "/home/Novena-Green-Logo.png" },
  { name: "Cozy", logo: "/home/cozy.png" },
  { name: "Game Luxe", logo: "/home/game-luxe-logo.png" },
];

export default function ClientsSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`${styles.section} ${active ? styles.active : ""}`}
    >
      <h2 className={styles.title}>CLIENT WE&apos;VE HELPED THRIVE</h2>

      <div className={styles.track}>
        {/* split moving lines */}
        <div className={`${styles.split} ${styles.leftMove}`}></div>
        <div className={`${styles.split} ${styles.rightMove}`}></div>

        {/* final side lines */}
        <div className={`${styles.side} ${styles.left}`}></div>
        <div className={`${styles.side} ${styles.right}`}></div>

        <div className={styles.line}></div>

        <div className={styles.logos}>
          {CLIENTS.map((c, i) => (
            <div key={c.name} className={`${styles.logo} ${styles[`l${i}`]}`}>
              <Image src={c.logo} alt={c.name} width={130} height={60} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
