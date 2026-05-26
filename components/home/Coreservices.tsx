"use client";

import { useState } from "react";
import styles from "./Coreservices.module.scss";

const SERVICES = [
  "WebApp Development",
  "Digital Marketing Services",
  "Video Editing & Production",
  "PR & Reputation Building",
  "UI/UX Designing",
];

const KEY_FEATURES = [
  { plain: "Client", bold: "Focus" },
  { plain: "Smart", bold: "Strategy" },
  { plain: "Brand", bold: "Impact" },
  { plain: "Seamless", bold: "Execution" },
  { plain: "Scalable", bold: "Growth" },
];

export default function CoreServices() {
  const [active, setActive] = useState("Video Editing & Production");
  const [connected, setConnected] = useState(true);

  return (
    <section className={styles.section}>
      {/* ══════════════════════ LEFT — AI Glass Card ══════════════════════ */}
      <div className={styles.cardWrap}>
        <div className={styles.card}>
          {/* Top row */}
          <div className={styles.cardTop}>
            {/* AI Icon — solid blue gradient square */}
            <div className={styles.aiIcon}>
              <span className={styles.aiLabel}>AI</span>
            </div>
            {/* Badge */}
            <span className={styles.badge}>
              {/* flame icon */}
              <svg
                width="33"
                height="33"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M12 2c-.5 2-2 3.5-3.5 4.5C7 7.8 6 9.5 6 11.5 6 15.09 8.69 18 12 18s6-2.91 6-6.5c0-2-1-3.7-2.5-5C14 8.5 13 6 12 2z"
                  fill="#ffffffc7"
                  opacity="0.85"
                />
              </svg>
              Popular Integrations
            </span>
          </div>

          {/* Ghost "AI" — blue tinted */}
          <span className={styles.cardGhost} aria-hidden>
            AI
          </span>

          {/* Content */}
          <h3 className={styles.cardHeading}>Artificial Intelligence</h3>
          <p className={styles.cardBody}>
            At Tech Prizm, we use AI to move faster, think smarter, and deliver
            sharper results
          </p>

          {/* Divider */}
          <hr className={styles.divider} />

          {/* Toggle row */}
          <div className={styles.toggleRow}>
            <span className={styles.toggleLabel}>Connected</span>
            <button
              role="switch"
              aria-checked={connected}
              className={`${styles.toggle} ${connected ? styles.toggleOn : ""}`}
              onClick={() => setConnected((v) => !v)}
              aria-label="Toggle connection"
            >
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════ RIGHT — Content ══════════════════════ */}
      <div className={styles.right}>
        <div className={styles.headingBlock}>
          <h2 className={styles.headingTop}>OUR CORE SERVICE DRIVES</h2>
          <h2 className={styles.headingBottom}>BRAND DOMINANCE</h2>
        </div>

        <div className={styles.pills}>
          {SERVICES.map((svc) => (
            <button
              key={svc}
              className={`${styles.pill} ${active === svc ? styles.pillActive : ""}`}
              onClick={() => setActive(svc)}
            >
              {svc}
            </button>
          ))}
        </div>

        <a href="/contact" className={styles.openLabel}>
          CONTACT US
        </a>

        <div className={styles.features}>
          <p className={styles.featuresLabel}>
            <em>key</em> <strong>Feature</strong>
          </p>
          <ul className={styles.featureList}>
            {KEY_FEATURES.map((f) => (
              <li key={f.bold} className={styles.featureItem}>
                <span className={styles.featurePlain}>{f.plain} </span>
                <strong className={styles.featureBold}>{f.bold}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
