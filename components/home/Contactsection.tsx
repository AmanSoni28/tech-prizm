"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import styles from "./Contactsection.module.scss";

/* ── Icons ──────────────────────────────────────────── */
const LocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
      fill="currentColor"
    />
    <circle cx="12" cy="9" r="2.5" fill="#0a0a0f" />
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="4"
      width="20"
      height="16"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M2 8l10 6 10-6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="2"
      width="20"
      height="20"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
  </svg>
);

const ArrowIcon = ({ active }: { active?: boolean }) => (
  <svg width="80" height="80" viewBox="0 0 20 20" fill="none">
    <circle
      cx="10"
      cy="10"
      r="9"
      stroke={active ? "#1e9cff" : "rgba(255,255,255,0.35)"}
      strokeWidth="0.4"
      style={{ transition: "stroke 0.4s ease" }}
    />
    <path
      d="M6 10h8M11 6.5l3.5 3.5-3.5 3.5"
      stroke={active ? "#1e9cff" : "rgba(255,255,255,0.55)"}
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transition: "stroke 0.4s ease" }}
    />
  </svg>
);

/* ── Form steps ─────────────────────────────────────── */
const STEPS = [
  { id: "name", label: "Enter your Full name", type: "text" },
  { id: "email", label: "Enter your Email address", type: "email" },
  { id: "message", label: "Your message...", type: "text" },
];

const CONTACTS = [
  {
    icon: <LocationIcon />,
    title: "Location",
    value: "H-97, sec 63, Noida, 201301",
    href: "https://maps.google.com",
  },
  {
    icon: <MailIcon />,
    title: "Email",
    value: "info@mangalayagroup.in",
    href: "mailto:info@mangalayagroup.in",
  },
  {
    icon: <InstagramIcon />,
    title: "Instagram",
    value: "@mangalya_group",
    href: "https://instagram.com/mangalya_group",
  },
];

export default function ContactSection() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [exiting, setExiting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isInitialMount = useRef(true); // Track initial mount to prevent auto-scroll

  /* focus input on step change - but skip initial mount */
  useEffect(() => {
    // Skip focus on initial page load/refresh
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Only focus when user advances to next step
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [step]);

  const currentKey = STEPS[step].id as keyof typeof values;
  const isLast = step === STEPS.length - 1;
  const hasValue = values[currentKey].trim().length > 0;
  const progressPct = (step / (STEPS.length - 1)) * 100;

  /* slide to next step with exit animation */
  const goNext = () => {
    if (!hasValue) return;
    if (isLast) {
      setSubmitted(true);
      return;
    }
    setExiting(true);
    setTimeout(() => {
      setStep((s) => s + 1);
      setExiting(false);
    }, 320);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") goNext();
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {/* ══════════════════════════════
            LEFT  — contact info + form
        ══════════════════════════════ */}
        <div className={styles.left}>
          {/* Header */}
          <div className={styles.headerBlock}>
            <span className={styles.howTo}>How To Contact Us</span>
            <div className={styles.titleRow}>
              <div className={styles.titleBar} />
              <h2 className={styles.title}>CONTACT</h2>
            </div>
          </div>

          {/* Contact items */}
          <ul className={styles.contactList}>
            {CONTACTS.map((c) => (
              <li key={c.title} className={styles.contactItem}>
                <a
                  href={c.href}
                  className={styles.iconCircle}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={c.title}
                >
                  {c.icon}
                </a>
                <div>
                  <p className={styles.contactTitle}>{c.title}</p>
                  <p className={styles.contactValue}>{c.value}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* GET IN TOUCH heading */}
          <div className={styles.gitBlock}>
            <div className={styles.gitBar} />
            <h3 className={styles.gitHeading}>GET IN TOUCH</h3>
          </div>

          {/* ── Multi-step form ── */}
          {!submitted ? (
            <div className={styles.formWrap}>
              {/* Input with slide animation */}
              <div
                className={`${styles.inputWrap} ${exiting ? styles.inputExit : styles.inputEnter}`}
              >
                <input
                  ref={inputRef}
                  key={step} /* remount = reset */
                  type={STEPS[step].type}
                  placeholder={STEPS[step].label}
                  value={values[currentKey]}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [currentKey]: e.target.value }))
                  }
                  onKeyDown={handleKey}
                  className={styles.input}
                  autoComplete="off"
                />
                <div className={styles.inputLine}>
                  <div
                    className={styles.inputLineFill}
                    style={{ width: hasValue ? "100%" : "0%" }}
                  />
                </div>
              </div>

              {/* Progress dots + Next button */}
              <div className={styles.progressRow}>
                {/* Track */}
                <div className={styles.track}>
                  {/* Filled bar */}
                  <div
                    className={styles.trackFill}
                    style={{ width: `${progressPct}%` }}
                  />
                  {/* Dots */}
                  {STEPS.map((s, i) => (
                    <div
                      key={s.id}
                      className={`${styles.dot} ${i <= step ? styles.dotActive : ""} ${i < step ? styles.dotDone : ""}`}
                      style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }}
                    />
                  ))}
                </div>

                {/* Next / Send */}
                <button
                  className={`${styles.nextBtn} ${hasValue ? styles.nextBtnActive : ""}`}
                  onClick={goNext}
                  disabled={!hasValue}
                  aria-label={isLast ? "Send" : "Next"}
                >
                  <span className={styles.nextLabel}>
                    {isLast ? "Send" : "Next"}
                  </span>
                  <ArrowIcon active={hasValue} />
                </button>
              </div>
            </div>
          ) : (
            /* ── Thank-you state ── */
            <div className={styles.thanks}>
              <div className={styles.thanksCheck}>✓</div>
              <p className={styles.thanksText}>
                Thanks <strong>{values.name.split(" ")[0]}</strong>! We'll be in
                touch soon.
              </p>
            </div>
          )}
        </div>

        {/* ══════════════════════════════
            RIGHT — map image
        ══════════════════════════════ */}
        <div className={styles.right}>
          <div className={styles.mapContainer}>
            <Image
              src="/home/map-new.png"
              alt="Location map"
              fill
              style={{ objectFit: "contain", objectPosition: "center" }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
