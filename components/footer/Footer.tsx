"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Footer.module.scss";

/* ── SVG Icons ─────────────────────────────────────── */
const TelegramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M21.8 2.3L1.5 10.1c-1.3.5-1.3 1.3-.2 1.6l5.2 1.6 2 6.2c.3.8.5 1.1 1.1 1.1.5 0 .7-.2 1-.5l2.5-2.4 5.2 3.8c1 .5 1.6.3 1.9-.9L23 3.4c.4-1.5-.6-2.2-1.2-1.1z"
      fill="currentColor"
    />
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
      d="M2 7l10 7 10-7"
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
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

const ChevronRight = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path
      d="M4.5 2.5L8.5 6.5L4.5 10.5"
      stroke="#1e9cff"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path
      d="M3 9h12M10 4l5 5-5 5"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ── Social links ─────────────────────────────────── */
const SOCIALS = [
  { label: "Telegram", href: "https://t.me/", icon: <TelegramIcon /> },
  { label: "Email", href: "mailto:info@mangalayagroup.in", icon: <MailIcon /> },
  {
    label: "Instagram",
    href: "https://instagram.com/",
    icon: <InstagramIcon />,
  },
];

/* ── Quick links ──────────────────────────────────── */
const QUICK_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Condition", href: "/terms" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up newsletter API
    setEmail("");
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* ══════════════════════════════════
            COL 1 — Stay Connected
        ══════════════════════════════════ */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Stay Connected</h3>
          <p className={styles.colSub}>Follow us for updates and news</p>

          {/* Social icons */}
          <div className={styles.socials}>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className={styles.socialBtn}
                target="_blank"
                rel="noreferrer"
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* Newsletter */}
          {/* <div className={styles.nlBlock}>
            <p className={styles.nlTitle}>Subscribe to our newsletter</p>
            <p className={styles.nlSub}>
              Enter you email address to get the latest updates
            </p>
            <form className={styles.nlForm} onSubmit={handleSubscribe}>
              <input
                className={styles.nlInput}
                type="email"
                placeholder="Enter you email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className={styles.nlBtn}
                aria-label="Subscribe"
              >
                <ArrowRight />
              </button>
            </form>
          </div> */}
        </div>

        {/* ══════════════════════════════════
            COL 2 — Quick Links
        ══════════════════════════════════ */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            {QUICK_LINKS.map((l) => (
              <li key={l.label} className={styles.linkItem}>
                <Link href={l.href} className={styles.linkAnchor}>
                  <ChevronRight />
                  <span>{l.label}</span>
                </Link>
                <div className={styles.linkDivider} />
              </li>
            ))}
          </ul>
        </div>

        {/* ══════════════════════════════════
            COL 3 — Contact Us
        ══════════════════════════════════ */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Contact Us</h3>

          <div className={styles.contactBlock}>
            <p className={styles.contactLabel}>Location</p>
            <p className={styles.contactValue}>H-97, sec 63, Noida, 201301</p>
          </div>

          <div className={styles.contactBlock}>
            <p className={`${styles.contactLabel} ${styles.contactLabelBlue}`}>
              Email
            </p>
            <a
              href="mailto:info@mangalayagroup.in"
              className={styles.contactValue}
            >
              info@mangalayagroup.in
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottomBar}>
        <span className={styles.copyright}>© 2026. All rights reserved.</span>
      </div>
    </footer>
  );
}
