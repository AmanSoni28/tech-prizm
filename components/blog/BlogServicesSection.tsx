"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./BlogServicesSection.module.scss";

/* ─────────────────────────────────────────────────────
   TAB DATA
───────────────────────────────────────────────────── */
type TabId = "web" | "marketing" | "uiux" | "photography" | "agency";

interface HeroPill {
  label: string;
  pos: "topLeft" | "topRight" | "midLeft" | "midRight";
  bold?: string;
}

interface ContentBlock {
  heading: string;
  body: string;
  showCardsAfter?: boolean; // insert cards grid right after this block
}

interface TabData {
  id: TabId;
  label: string;
  hero: {
    pills: HeroPill[];
    line1: string;
    line2: string;
    subtitle: string;
  };
  showCards: boolean;
  cards?: string[];
  blocks: ContentBlock[];
}

const TABS: TabData[] = [
  /* ── 1. Web Site Development ── */
  {
    id: "web",
    label: "Web Site Development",
    hero: {
      pills: [
        { label: "UI/UX Designing", pos: "topLeft" },
        { label: "Digital Marketing", pos: "topRight" },
        { label: "Development", pos: "midLeft" },
        { label: "Product Design", pos: "midRight" },
      ],
      line1: "PROFESSIONAL",
      line2: "WEBSITE DEVELOPMENT",
      subtitle: "Looking for a reliable website development company in India",
    },
    showCards: true,
    cards: ["/blog/1.png", "/blog/2.png", "/blog/3.png"],
    blocks: [
      {
        heading: "COMPLETE WEB DEVELOPMENT SOLUTION",
        body: "Tech Prizm delivers professional web design and development solutions that drive real business results. Based in Noida, we serve clients across Delhi NCR, Mumbai, Bangalore, and internationally.\n\nOur web development services include corporate websites, e-commerce platforms, custom web applications, and progressive web apps (PWA). We specialize in React, Next.js, Node.js, and modern frameworks that ensure your website is fast, secure, and SEO-optimized.",
        showCardsAfter: true,
      },
      {
        heading: "WHY CHOOSE TECH PRIZM",
        body: "We've successfully delivered 50+ projects for clients including Mangalya Group (real estate), Snow Village, and Game Luxe (entertainment venues). Our process includes UI/UX design, responsive development, mobile optimization, and comprehensive testing before launch.",
      },
      {
        heading: "AFFORDABLE PRICING, PREMIUM QUALITY",
        body: "Whether you're a startup needing a landing page or an enterprise requiring complex web applications, we offer transparent pricing and timely delivery. Every website includes mobile responsiveness, SEO foundation, analytics integration, and 3 months free support. Ready to build your digital presence? Contact Tech Prizm for a free consultation and custom proposal. Let's create a website that converts visitors into customers.",
      },
    ],
  },

  /* ── 2. Digital Marketing Agency ── */
  {
    id: "marketing",
    label: "Digital Marketing Agency",
    hero: {
      pills: [
        { label: "Branding", pos: "topLeft" },
        { label: "Product Design", pos: "topRight" },
      ],
      line1: "DIGITAL MARKETING",
      line2: "AGENCY",
      subtitle:
        "Turning Attention Into Revenue Through Data-Driven Strategies, Creative Storytelling, and Performance Marketing That Actually Converts.",
    },
    showCards: false,
    blocks: [
      {
        heading: "DIGITAL MARKETING AGENCY THAT DELIVERS RESULTS",
        body: "Tech Prizm is a full-service digital marketing agency helping businesses grow through strategic online campaigns. From SEO and social media to influencer marketing and paid advertising, we deliver measurable results.",
      },
      {
        heading: "INTEGRATED MARKETING SERVICES",
        body: "Our digital marketing services include search engine optimization (SEO), social media management (Instagram, Facebook, LinkedIn), influencer partnerships, Google Ads management, content marketing, and public relations. We've driven 300%+ ROI for clients across entertainment, real estate, and hospitality sectors.",
      },
      {
        heading: "DATA-DRIVEN STRATEGIES",
        body: "We don't believe in vanity metrics. Our campaigns focus on qualified leads, conversions, and revenue growth. For Snow Village, we generated 1,847 ticket bookings with ₹1.2 lakh monthly budget 394% ROI. For Cozy Lounge's sports bar launch, we achieved 520% ROI through geo-targeted campaigns.",
      },
      {
        heading: "WHY BUSINESSES CHOOSE US",
        body: "Based in Noida serving all of India, we combine local market expertise with national reach. Our team manages everything from keyword research and content creation to influencer negotiations and performance tracking. Want to scale your business online? Book a free digital marketing strategy session with Tech Prizm today.",
      },
    ],
  },

  /* ── 3. UI/UX Designing Service ── */
  {
    id: "uiux",
    label: "UI/UX Designing Service",
    hero: {
      pills: [
        { label: "Webapp development", pos: "topLeft" },
        { label: "Website Design", pos: "topRight" },
        { label: "logo Designing", pos: "midRight" },
      ],
      line1: "UI/UX DESIGNING",
      line2: "SERVICE",
      subtitle: "Looking for a reliable website development company in India ",
    },
    showCards: false,
    blocks: [
      {
        heading: "UI/UX DESIGN SERVICES FOR APPS AND WEBSITES",
        body: "Great design drives conversions. Tech Prizm's UI/UX design services transform digital products into intuitive, user-friendly experiences that customers love. We design mobile apps, websites, SaaS platforms, and enterprise software across India.",
      },
      {
        heading: "USER-CENTERED DESIGN PROCESS",
        body: "Our design methodology includes user research, persona development, customer journey mapping, wireframing, prototyping, and usability testing. We've redesigned apps that increased conversion rates by 67% and reduced user drop-off by 40%.",
      },
      {
        heading: "COMPLETE DESIGN SOLUTIONS",
        body: "We offer mobile app UI design (iOS and Android), website redesign, dashboard design, design systems, and accessibility compliance (WCAG 2.1 standards). Every design is responsive, modern, and optimized for both aesthetics and functionality.",
      },
      {
        heading: "REAL RESULTS FOR REAL CLIENTS",
        body: "For Game Luxe, our website overhaul delivered an 89% increase in online bookings. For Snow Village's mobile app, we simplified booking from 4 minutes to 3 taps conversion rates jumped from 23% to 67%.",
      },
      {
        heading: "INDUSTRIES WE SERVE",
        body: "We've designed for fintech, e-commerce, healthcare, real estate, entertainment, and B2B SaaS companies across Delhi NCR, Mumbai, Bangalore, and beyond. Transform your digital experience. Contact Tech Prizm for a free UX audit and design consultation.",
      },
    ],
  },

  /* ── 4. PRODUCT PHOTOGRAPHY ── */
  {
    id: "photography",
    label: "Product Photography",
    hero: {
      pills: [
        { label: "photography", pos: "topLeft" },
        { label: "Product Shoot", pos: "topRight" },
      ],
      line1: "PRODUCT",
      line2: "PHOTOGRAPHY",
      subtitle: "Your Product, But Main Character Energy.",
    },
    showCards: false,
    blocks: [
      {
        heading: "PROFESSIONAL PRODUCT PHOTOGRAPHY AND COMMERCIAL SHOOTS",
        body: "Professional product photography increases e-commerce conversions by up to 300%. Tech Prizm offers complete photography services including product shoots, 360-degree imaging, lifestyle photography, and commercial ad production across India.",
      },
      {
        heading: "E-COMMERCE PHOTOGRAPHY EXPERTISE",
        body: "We photograph jewelry, fashion, electronics, furniture, food, cosmetics, and industrial products. Our studio in Noida is equipped with professional lighting, backgrounds, and turntables for perfect shots every time. Images are optimized for Amazon, Flipkart, Shopify, Myntra, and your website.",
      },
      {
        heading: "COMPLETE AD CAMPAIGN PRODUCTION",
        body: "Beyond product photography, we manage full commercial shoots: concept development, location scouting, model casting, lighting, shooting, and post-production. We've produced campaigns for Snow Village, Game Luxe, and multiple consumer brands.",
      },
      {
        heading: "FAST TURNAROUND, HIGH QUALITY",
        body: "Most projects deliver within 48-72 hours. We provide high-resolution files plus web-optimized versions, white background removal, color correction, and professional retouching.",
      },
      {
        heading: "PROVEN RESULTS",
        body: "Our clients see 4x increase in conversion rates and 40% reduction in product returns after switching to professional photography. Boost your e-commerce sales today. Contact Tech Prizm for portfolio samples, competitive pricing, and quick turnaround.",
      },
    ],
  },

  /* ── 5. Digital Agency ── */
  {
    id: "agency",
    label: "Digital Agency",
    hero: {
      pills: [],
      line1: "COMPLETE AGENCY",
      line2: "DIGITAL PARTNER",
      subtitle: "Looking for a reliable website development company in India ",
    },
    showCards: false,
    blocks: [
      {
        heading: "TECH PRIZM: YOUR COMPLETE DIGITAL AGENCY PARTNER",
        body: "Tech Prizm is your one-stop creative and technology agency. We combine website development, UI/UX design, digital marketing, social media management, influencer marketing, PR services, and professional photography under one roof.",
      },
      {
        heading: "WHY CHOOSE AN INTEGRATED AGENCY?",
        body: "Stop juggling multiple vendors. Our integrated approach ensures brand consistency, faster execution, and better results. When Snow Village needed a complete campaign, we delivered website updates, social media content, photography, influencer partnerships, and paid ads—all perfectly coordinated.",
      },
      {
        heading: "TECHNOLOGY AND CREATIVITY COMBINED",
        body: "Our team masters React, Next.js, Node.js, Python, and modern frameworks. We build scalable websites, design intuitive interfaces, execute data-driven marketing campaigns, and produce professional content.",
      },
      {
        heading: "LOCAL EXPERTISE, NATIONAL REACH",
        body: "Based in Noida serving Delhi NCR, Mumbai, Bangalore, Chennai, Pune, and international clients. We offer transparent pricing, timely delivery, and dedicated project management. Transform your digital presence. ",
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────────────── */
export default function BlogPage() {
  const [activeId, setActiveId] = useState<TabId>("web");
  const [vis, setVis] = useState(false);
  const [contentVis, setContentVis] = useState(false); // separate for below-fold content
  const [animKey, setAnimKey] = useState(0);
  const ref = useRef<HTMLElement>(null);

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  useEffect(() => {
    const t1 = setTimeout(() => setVis(true), 80);
    const t2 = setTimeout(() => setContentVis(true), 300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleTabClick = (id: TabId) => {
    if (id === activeId) return;

    // 1. Fade everything out
    setVis(false);
    setContentVis(false);

    // 2. After fade-out, swap content
    setTimeout(() => {
      setActiveId(id);
      setAnimKey((k) => k + 1);
    }, 300);

    // 3. Fade hero back in slightly after swap
    setTimeout(() => setVis(true), 380);

    // 4. Stagger content section in after hero starts
    setTimeout(() => setContentVis(true), 520);
  };

  return (
    <>
      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section
        ref={ref}
        className={`${styles.section} ${vis ? styles.vis : ""}`}
      >
        {/* Background image */}
        <div className={styles.bgWrap} aria-hidden>
          <Image
            src="/blog/blogBG.jpg"
            alt=""
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div className={styles.bgOverlay} />
        </div>

        <div className={styles.bgWrapMobile} aria-hidden>
          <Image
            src="/blog/blogBG-mobile1.jpg" // Apni mobile image ka path daalein
            alt=""
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center" }}
            className={styles.mobileBg}
          />
        </div>

        {/* Floating pills */}
        {active.hero.pills.map((pill, i) => (
          <div
            key={`${animKey}-${i}`}
            className={`${styles.pill} ${styles[pill.pos]}`}
            aria-hidden
            style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
          >
            {pill.bold ? (
              <>
                {pill.label.replace(pill.bold, "").trimEnd()}{" "}
                <strong>{pill.bold}</strong>
              </>
            ) : (
              pill.label
            )}
          </div>
        ))}

        {/* Main content */}
        <div className={styles.content} key={animKey}>
          <h1 className={styles.heading}>
            <span className={styles.line1}>{active.hero.line1}</span>
            <span className={styles.line2}>{active.hero.line2}</span>
          </h1>

          <p className={styles.subtitle}>{active.hero.subtitle}</p>

          <div className={styles.circleBtn}>
            <Image
              src="/blog/blog-circle-button1.png"
              alt="Scroll down"
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SERVICES SECTION
      ══════════════════════════════════════ */}
      <section className={styles.services}>
        <div className={styles.container}>
          {/* Tabs */}
          <div className={styles.tabs}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tab} ${
                  tab.id === activeId ? styles.activeTab : ""
                }`}
                onClick={() => handleTabClick(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Dynamic blocks */}
          <div
            className={`${styles.blocksWrap} ${contentVis ? styles.blocksVis : ""}`}
            key={`blocks-${animKey}`}
          >
            {active.blocks.map((block, i) => (
              <div key={i}>
                <div
                  className={styles.contentRow}
                  style={{ transitionDelay: `${i * 0.07}s` }}
                >
                  <div className={styles.left}>
                    <h2>{block.heading}</h2>
                  </div>
                  <div className={styles.right}>
                    {block.body.split("\n\n").map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Cards injected right after the block that marks showCardsAfter */}
                {block.showCardsAfter && active.showCards && active.cards && (
                  <div className={styles.cards}>
                    {active.cards.map((img, ci) => (
                      <div className={styles.card} key={ci}>
                        <Image
                          src={img}
                          alt="service"
                          fill
                          className={styles.image}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
