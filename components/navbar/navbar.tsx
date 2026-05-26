"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./navbar.module.scss";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Service", href: "/service" },
];

export default function Nav() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const prevScrollY = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);

  // hide on scroll-down, show on scroll-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > prevScrollY.current && y > 80);
      prevScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close drawer on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  // lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div
      className={[
        styles.navbar,
        hidden ? styles.navbarHidden : "",
        scrolled ? styles.navbarScrolled : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* ── HEADER ─────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.nav}>
          {/* LOGO — replace /logo.png with your real file */}
          <Link
            href="/"
            className={styles.logo}
            onClick={() => setActive("Home")}
          >
            <Image
              src="/home/tech-prizm-logo.png"
              alt="Tech Prizm logo"
              width={100}
              height={100}
              quality={95}
              className={styles.logoImg}
              priority
            />
          </Link>

          {/* CENTER NAV (desktop) */}
          <nav className={styles.navCenter} aria-label="Main navigation">
            <div className={styles.navPill}>
              <ul className={styles.navList}>
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`${styles.navLink} ${
                        active === link.label ? styles.navLinkActive : ""
                      }`}
                      onClick={() => setActive(link.label)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* CONNECT (desktop) */}
          <div className={styles.connectWrap}>
            <Link href="/connect" className={styles.connectBtn}>
              Connect
            </Link>
          </div>

          {/* HAMBURGER (mobile) */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>
      </header>

      {/* OVERLAY (mobile) */}
      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* MOBILE DRAWER */}
      <div
        ref={menuRef}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.drawerLinks}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`${styles.drawerLink} ${
                  active === link.label ? styles.drawerLinkActive : ""
                }`}
                onClick={() => {
                  setActive(link.label);
                  setMenuOpen(false);
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/connect"
          className={styles.drawerConnect}
          onClick={() => setMenuOpen(false)}
        >
          Connect
        </Link>

        <div className={styles.drawerLogo}>
          <Image
            src="/home/tech-prizm-logo.png"
            alt="Tech Prizm"
            width={56}
            height={68}
            className={styles.logoImg}
          />
        </div>
      </div>
    </div>
  );
}
