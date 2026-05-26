"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./Faqsection.module.scss";

const FAQS = [
  {
    id: 1,
    question: "Is the title of the property clear?",
    answer:
      "For all prestige properties, legal due diligence is carried out. We ensure that the land is freehold, marketable, and free from all encumbrances.",
  },
  {
    id: 2,
    question: "What are the payment plan options available?",
    answer:
      "For all prestige properties, legal due diligence is carried out. We ensure that the land is freehold, marketable, and free from all encumbrances.",
  },
  {
    id: 3,
    question: "Is the project RERA registered and approved?",
    answer:
      "For all prestige properties, legal due diligence is carried out. We ensure that the land is freehold, marketable, and free from all encumbrances.",
  },
  {
    id: 4,
    question: "What amenities are included in the project?",
    answer:
      "For all prestige properties, legal due diligence is carried out. We ensure that the land is freehold, marketable, and free from all encumbrances.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  /* Scroll-reveal: section fades in when it enters viewport */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const toggle = (id: number) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section
      ref={sectionRef}
      className={`${styles.outer} ${visible ? styles.visible : ""}`}
    >
      {/* Atmospheric blue glow — top-left */}
      <div className={styles.glow} aria-hidden />

      <div className={styles.container}>

        {/* Badge */}
        <div className={styles.badge}>FAQ</div>

        {/* Heading */}
        <h2 className={styles.heading}>Frequently Asked Questions</h2>

        {/* Accordion */}
        <ul className={styles.list}>
          {FAQS.map((faq, i) => {
            const isOpen = openId === faq.id;
            return (
              <li
                key={faq.id}
                className={styles.item}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                {/* Question button */}
                <button
                  className={`${styles.questionRow} ${isOpen ? styles.qOpen : ""}`}
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.questionText}>{faq.question}</span>

                  {/* + / × icon */}
                  <span
                    className={`${styles.iconWrap} ${isOpen ? styles.iconOpen : ""}`}
                    aria-hidden
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      {/* horizontal bar always visible */}
                      <line
                        x1="1" y1="9" x2="17" y2="9"
                        stroke="white" strokeWidth="1.6" strokeLinecap="round"
                      />
                      {/* vertical bar fades + rotates when open */}
                      <line
                        x1="9" y1="1" x2="9" y2="17"
                        stroke="white" strokeWidth="1.6" strokeLinecap="round"
                        className={styles.iconV}
                      />
                    </svg>
                  </span>
                </button>

                {/* Answer — smooth grid-row collapse */}
                <div
                  className={`${styles.answerWrap} ${isOpen ? styles.answerOpen : ""}`}
                >
                  <div className={styles.answerInner}>
                    <p className={styles.answerText}>{faq.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}