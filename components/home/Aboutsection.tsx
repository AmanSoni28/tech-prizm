// "use client";

// import { useEffect, useRef, useState, useCallback } from "react";
// import styles from "./Aboutsection.module.scss";

// const ITEMS = [
//   {
//     number: "01",
//     label: "MARKETING",
//     intro:
//       "A Trendsetter in marketing, Tech Prizm blends creativity with strategy to craft high-impact digital experiences.",
//     side: "right" as const,
//   },
//   {
//     number: "02",
//     label: "DEVELOPMENT & DESIGN",
//     intro:
//       "Tech Prizm delivers scalable development and bold design solutions that captivate, convert, and dominate the digital space.",
//     side: "left" as const,
//   },
//   {
//     number: "03",
//     label: "PUBLIC RELATIONS",
//     intro:
//       "Public Relations that don’t just build visibility , they build credibility, influence, and lasting brand perception.",
//     side: "right" as const,
//   },
// ];

// const PATH_L = [
//   "M 25 180",
//   "C 25 200, 38 215, 50 225",
//   "C 62 230, 100 340, 50 450",
//   "C 38 455, 0 565, 50 675",
//   "C 63 695, 88 720, 75 760",
// ].join(" ");

// const PATH_R = [
//   "M 75 180",
//   "C 75 200, 62 215, 50 225",
//   "C 38 230, 0 340, 50 450",
//   "C 62 455, 100 565, 50 675",
//   "C 37 695, 12 720, 25 760",
// ].join(" ");

// const DOTS = [
//   { x: 50, y: 225 },
//   { x: 50, y: 450 },
//   { x: 50, y: 675 },
// ];
// const YPCT = DOTS.map((d) => (d.y / 900) * 100);
// const STEPS = [0.2, 0.5, 0.78];

// // Lerp factor — lower = more lag / smoother feel
// const LERP = 0.07;

// export default function AboutSection() {
//   const outerRef = useRef<HTMLDivElement>(null);
//   const pathRRef = useRef<SVGPathElement>(null);
//   const rafRef = useRef<number>(0);
//   const targetRef = useRef(0);
//   const drawnRef = useRef(0);

//   const [len, setLen] = useState(1);
//   const [drawn, setDrawn] = useState(0);
//   const [progress, setProgress] = useState(0);
//   const [active, setActive] = useState([false, false, false]);

//   useEffect(() => {
//     if (pathRRef.current) setLen(pathRRef.current.getTotalLength());
//   }, []);

//   // Lerp animation loop — runs every frame, smoothly chases the scroll target
//   const tick = useCallback(() => {
//     const diff = targetRef.current - drawnRef.current;
//     if (Math.abs(diff) > 0.2) {
//       drawnRef.current += diff * LERP;
//       setDrawn(drawnRef.current);
//     }
//     rafRef.current = requestAnimationFrame(tick);
//   }, []);

//   useEffect(() => {
//     rafRef.current = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(rafRef.current);
//   }, [tick]);

//   // On scroll: just update the target — lerp loop handles the actual draw
//   const onScroll = useCallback(() => {
//     if (!outerRef.current) return;
//     const { top, height } = outerRef.current.getBoundingClientRect();
//     const p = Math.max(0, Math.min(1, -top / (height - window.innerHeight)));
//     targetRef.current = len * Math.min(p * 1.12, 1);
//     setProgress(p);
//     setActive(STEPS.map((t) => p >= t));
//   }, [len]);

//   useEffect(() => {
//     window.addEventListener("scroll", onScroll, { passive: true });
//     onScroll();
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [onScroll]);

//   const dash = `${drawn} ${len}`;

//   // Glow intensity builds with scroll progress
//   const mainOpacity = 0.6 + progress * 0.35;
//   const mainWidth = 0.55 + progress * 0.3;
//   const atmOpacity = 0.07 + progress * 0.13;
//   const atmWidth = 7 + progress * 9;
//   const wideOpacity = progress * 0.15;

//   return (
//     <div ref={outerRef} className={styles.outer}>
//       <div className={styles.sticky}>
//         {/* ABOUT US ghost bg text */}
//         <span className={styles.bgText} aria-hidden>
//           ABOUT US
//         </span>

//         {/* Header */}
//         <header className={styles.header}>
//           <div className={styles.headerLeft}>
//             <span className={styles.badge}>&lt;TECH&gt;</span>
//             <h2 className={styles.heading}>
//               BEHIND <em>THE</em>
//               <br />
//               PRIZM
//             </h2>
//           </div>
//           <p className={styles.headerDesc}>
//             Tech Prizm is a leading creative and technology agency in Noida,
//             Delhi NCR, delivering end‑to‑end digital solutions that transform
//             businesses.
//           </p>
//         </header>

//         {/* Timeline */}
//         <div className={styles.timeline}>
//           {/* Ghost numbers */}
//           {ITEMS.map((item, i) => (
//             <span
//               key={item.number}
//               aria-hidden
//               className={`${styles.ghostNum} ${item.side === "right" ? styles.gnRight : styles.gnLeft} ${active[i] ? styles.gnActive : ""}`}
//               style={{ top: `calc(${YPCT[i]}% - 0.5em)` }}
//             >
//               {item.number}
//             </span>
//           ))}

//           {/* SVG */}
//           <div className={styles.svgWrap}>
//             <svg
//               viewBox="0 0 100 900"
//               preserveAspectRatio="none"
//               fill="none"
//               className={styles.svg}
//             >
//               <defs>
//                 <linearGradient
//                   id="segmentGlowL"
//                   gradientUnits="userSpaceOnUse"
//                   x1="0"
//                   y1="0"
//                   x2="0"
//                   y2="900"
//                 >
//                   {/* START TRANSPARENT */}
//                   <stop offset="0%" stopColor="white" stopOpacity="0" />

//                   {/* DOT 1 */}
//                   <stop offset="20%" stopColor="white" stopOpacity="0.95" />
//                   <stop offset="24%" stopColor="white" stopOpacity="0.95" />
//                   <stop offset="28%" stopColor="white" stopOpacity="0" />

//                   {/* GAP */}
//                   <stop offset="45%" stopColor="white" stopOpacity="0" />

//                   {/* DOT 2 */}
//                   <stop offset="48%" stopColor="white" stopOpacity="0.95" />
//                   <stop offset="52%" stopColor="white" stopOpacity="0.95" />
//                   <stop offset="56%" stopColor="white" stopOpacity="0" />

//                   {/* GAP */}
//                   <stop offset="70%" stopColor="white" stopOpacity="0" />

//                   {/* DOT 3 */}
//                   <stop offset="73%" stopColor="white" stopOpacity="0.95" />
//                   <stop offset="77%" stopColor="white" stopOpacity="0.95" />
//                   <stop offset="82%" stopColor="white" stopOpacity="0" />

//                   <stop offset="100%" stopColor="white" stopOpacity="0" />
//                 </linearGradient>

//                 <filter
//                   id="glowTight"
//                   x="-400%"
//                   y="-400%"
//                   width="900%"
//                   height="900%"
//                 >
//                   <feGaussianBlur stdDeviation="1.5" result="b1" />
//                   <feGaussianBlur
//                     stdDeviation="3"
//                     result="b2"
//                     in="SourceGraphic"
//                   />
//                   <feMerge>
//                     <feMergeNode in="b2" />
//                     <feMergeNode in="b1" />
//                     <feMergeNode in="SourceGraphic" />
//                   </feMerge>
//                 </filter>

//                 <filter
//                   id="glowBloom"
//                   x="-600%"
//                   y="-5%"
//                   width="1300%"
//                   height="110%"
//                 >
//                   <feGaussianBlur stdDeviation="7" />
//                 </filter>

//                 <filter
//                   id="glowWide"
//                   x="-1200%"
//                   y="-5%"
//                   width="2500%"
//                   height="110%"
//                 >
//                   <feGaussianBlur stdDeviation="12" />
//                 </filter>
//               </defs>

//               {/* ── 1. DIM BACKGROUND PATHS — always fully visible ── */}
//               <path
//                 d={PATH_L}
//                 stroke="rgba(255,255,255,0.18)"
//                 strokeWidth="0.45"
//               />
//               <path
//                 d={PATH_R}
//                 stroke="rgba(255,255,255,0.10)"
//                 strokeWidth="0.4"
//               />

//               {/* ── 2. WIDE BLUE ATMOSPHERE — builds with scroll ── */}
//               <path
//                 d={PATH_R}
//                 stroke={`rgba(100,180,255,${wideOpacity})`}
//                 strokeWidth="20"
//                 filter="url(#glowWide)"
//                 strokeLinecap="round"
//                 strokeDasharray={dash}
//               />

//               {/* ── 3. SOFT BLOOM ── */}
//               <path
//                 d={PATH_R}
//                 stroke={`rgba(255,255,255,${atmOpacity})`}
//                 strokeWidth={atmWidth}
//                 filter="url(#glowBloom)"
//                 strokeLinecap="round"
//                 strokeDasharray={dash}
//               />

//               {/* ── 4. SECONDARY BRIGHT — L path for crossing depth ── */}
//               {/* <path
//                 d={PATH_L}
//                 stroke={`rgba(255,255,255,${mainOpacity * 0.6})`}
//                 strokeWidth={mainWidth * 0.7}
//                 strokeLinecap="round"
//                 filter="url(#glowTight)"
//                 strokeDasharray={dash}
//               /> */}
//               <path
//                 d={PATH_L}
//                 stroke="url(#segmentGlowL)"
//                 strokeWidth={mainWidth * 0.7}
//                 strokeLinecap="round"
//                 filter="url(#glowTight)"
//                 strokeDasharray={dash}
//               />

//               {/* ── 5. MAIN BRIGHT LINE ── */}
//               <path
//                 ref={pathRRef}
//                 d={PATH_R}
//                 stroke={`rgba(255,255,255,${mainOpacity})`}
//                 strokeWidth={mainWidth}
//                 strokeLinecap="round"
//                 filter="url(#glowTight)"
//                 strokeDasharray={dash}
//               />

//               {/* ── 6. DOTS ── */}
//               {DOTS.map((d, i) => {
//                 const on = active[i];
//                 return (
//                   <g key={i}>
//                     <circle
//                       cx={d.x}
//                       cy={d.y}
//                       r={on ? 16 : 0}
//                       fill="rgba(59,142,255,0.08)"
//                       style={{
//                         transition: "r 0.5s cubic-bezier(0.2,0.9,0.4,1.1)",
//                       }}
//                     />
//                     <circle
//                       cx={d.x}
//                       cy={d.y}
//                       r={on ? 9 : 0}
//                       fill="rgba(59,142,255,0.2)"
//                       style={{
//                         transition: "r 0.4s cubic-bezier(0.2,0.9,0.4,1.1)",
//                       }}
//                     />
//                     <circle
//                       cx={d.x}
//                       cy={d.y}
//                       r={on ? 5 : 2.5}
//                       fill="#3b8eff"
//                       style={{
//                         filter: on
//                           ? "drop-shadow(0 0 5px #3b8eff) drop-shadow(0 0 16px #3b8eff) drop-shadow(0 0 32px rgba(59,142,255,0.5))"
//                           : "none",
//                         transition:
//                           "r 0.3s cubic-bezier(0.2,0.9,0.4,1.1), filter 0.35s ease",
//                       }}
//                     />
//                     <circle
//                       cx={d.x}
//                       cy={d.y}
//                       r={on ? 2.2 : 1.4}
//                       fill="white"
//                       style={{
//                         filter: on ? "drop-shadow(0 0 3px white)" : "none",
//                         transition:
//                           "r 0.25s cubic-bezier(0.2,0.9,0.4,1.1), filter 0.3s ease",
//                       }}
//                     />
//                   </g>
//                 );
//               })}
//             </svg>
//           </div>

//           {/* Content cards */}
//           {ITEMS.map((item, i) => (
//             <div
//               key={item.number}
//               className={`${styles.item} ${item.side === "right" ? styles.sideRight : styles.sideLeft} ${active[i] ? styles.itemActive : ""}`}
//               style={{ top: `${YPCT[i]}%` }}
//             >
//               <h3 className={styles.itemLabel}>{item.label}</h3>
//               <p className={styles.itemBody}>
//                 <strong>{item.intro}</strong>
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }







"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import styles from "./Aboutsection.module.scss";

const ITEMS = [
  {
    number: "01",
    label: "MARKETING",
    intro:
      "A Trendsetter in marketing, Tech Prizm blends creativity with strategy to craft high-impact digital experiences.",
    side: "right" as const,
  },
  {
    number: "02",
    label: "DEVELOPMENT & DESIGN",
    intro:
      "Tech Prizm delivers scalable development and bold design solutions that captivate, convert, and dominate the digital space.",
    side: "left" as const,
  },
  {
    number: "03",
    label: "PUBLIC RELATIONS",
    intro:
      "Public Relations that don’t just build visibility , they build credibility, influence, and lasting brand perception.",
    side: "right" as const,
  },
];

const PATH_L = [
  "M 25 180",
  "C 25 200, 38 215, 50 225",
  "C 62 230, 100 340, 50 450",
  "C 38 455, 0 565, 50 675",
  "C 63 695, 88 720, 75 760",
].join(" ");

const PATH_R = [
  "M 75 180",
  "C 75 200, 62 215, 50 225",
  "C 38 230, 0 340, 50 450",
  "C 62 455, 100 565, 50 675",
  "C 37 695, 12 720, 25 760",
].join(" ");

const DOTS = [
  { x: 50, y: 225 },
  { x: 50, y: 450 },
  { x: 50, y: 675 },
];
const YPCT = DOTS.map((d) => (d.y / 900) * 100);
const STEPS = [0.2, 0.5, 0.78];

// Lerp factor — lower = more lag / smoother feel
const LERP = 0.07;

export default function AboutSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const pathRRef = useRef<SVGPathElement>(null);
  const rafRef = useRef<number>(0);
  const targetRef = useRef(0);
  const drawnRef = useRef(0);

  const [len, setLen] = useState(1);
  const [drawn, setDrawn] = useState(0);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState([false, false, false]);

  useEffect(() => {
    if (pathRRef.current) setLen(pathRRef.current.getTotalLength());
  }, []);

  // Lerp animation loop — runs every frame, smoothly chases the scroll target
  const tick = useCallback(() => {
    const diff = targetRef.current - drawnRef.current;
    if (Math.abs(diff) > 0.2) {
      drawnRef.current += diff * LERP;
      setDrawn(drawnRef.current);
    }
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [tick]);

  // On scroll: just update the target — lerp loop handles the actual draw
  const onScroll = useCallback(() => {
    if (!outerRef.current) return;
    const { top, height } = outerRef.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -top / (height - window.innerHeight)));
    targetRef.current = len * Math.min(p * 1.12, 1);
    setProgress(p);
    setActive(STEPS.map((t) => p >= t));
  }, [len]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const dash = `${drawn} ${len}`;

  // Glow intensity builds with scroll progress
  const mainOpacity = 0.6 + progress * 0.35;
  const mainWidth = 0.55 + progress * 0.3;

  return (
    <div ref={outerRef} className={styles.outer}>
      <div className={styles.sticky}>
        {/* ABOUT US ghost bg text */}
        <span className={styles.bgText} aria-hidden>
          ABOUT US
        </span>

        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.badge}>&lt;TECH&gt;</span>
            <h2 className={styles.heading}>
              BEHIND <em>THE</em>
              <br />
              PRIZM
            </h2>
          </div>
          <p className={styles.headerDesc}>
            Tech Prizm is a leading creative and technology agency in Noida,
            Delhi NCR, delivering end‑to‑end digital solutions that transform
            businesses.
          </p>
        </header>

        {/* Timeline */}
        <div className={styles.timeline}>
          {/* Ghost numbers */}
          {ITEMS.map((item, i) => (
            <span
              key={item.number}
              aria-hidden
              className={`${styles.ghostNum} ${item.side === "right" ? styles.gnRight : styles.gnLeft} ${active[i] ? styles.gnActive : ""}`}
              style={{ top: `calc(${YPCT[i]}% - 0.5em)` }}
            >
              {item.number}
            </span>
          ))}

          {/* SVG */}
          <div className={styles.svgWrap}>
            <svg
              viewBox="0 0 100 900"
              preserveAspectRatio="none"
              fill="none"
              className={styles.svg}
            >
              <defs>
                <linearGradient
                  id="segmentGlowL"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="900"
                >
                  {/* START TRANSPARENT */}
                  <stop offset="0%" stopColor="white" stopOpacity="0" />

                  {/* DOT 1 */}
                  <stop offset="20%" stopColor="white" stopOpacity="0.95" />
                  <stop offset="24%" stopColor="white" stopOpacity="0.95" />
                  <stop offset="28%" stopColor="white" stopOpacity="0" />

                  {/* GAP */}
                  <stop offset="45%" stopColor="white" stopOpacity="0" />

                  {/* DOT 2 */}
                  <stop offset="48%" stopColor="white" stopOpacity="0.95" />
                  <stop offset="52%" stopColor="white" stopOpacity="0.95" />
                  <stop offset="56%" stopColor="white" stopOpacity="0" />

                  {/* GAP */}
                  <stop offset="70%" stopColor="white" stopOpacity="0" />

                  {/* DOT 3 */}
                  <stop offset="73%" stopColor="white" stopOpacity="0.95" />
                  <stop offset="77%" stopColor="white" stopOpacity="0.95" />
                  <stop offset="82%" stopColor="white" stopOpacity="0" />

                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>

                {/* Tight glow - minimal, no side spread */}
                <filter
                  id="glowTight"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feGaussianBlur stdDeviation="1.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* ── 1. DIM BACKGROUND PATHS — always fully visible ── */}
              <path
                d={PATH_L}
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.45"
              />
              <path
                d={PATH_R}
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="0.4"
              />

              {/* ── 2. LEFT PATH with gradient ── */}
              <path
                d={PATH_L}
                stroke="url(#segmentGlowL)"
                strokeWidth={mainWidth * 0.7}
                strokeLinecap="round"
                filter="url(#glowTight)"
                strokeDasharray={dash}
              />

              {/* ── 3. MAIN RIGHT PATH ── */}
              <path
                ref={pathRRef}
                d={PATH_R}
                stroke={`rgba(255,255,255,${mainOpacity})`}
                strokeWidth={mainWidth}
                strokeLinecap="round"
                filter="url(#glowTight)"
                strokeDasharray={dash}
              />

              {/* ── 4. DOTS ── */}
              {DOTS.map((d, i) => {
                const on = active[i];
                return (
                  <g key={i}>
                    <circle
                      cx={d.x}
                      cy={d.y}
                      r={on ? 16 : 0}
                      fill="rgba(59,142,255,0.08)"
                      style={{
                        transition: "r 0.5s cubic-bezier(0.2,0.9,0.4,1.1)",
                      }}
                    />
                    <circle
                      cx={d.x}
                      cy={d.y}
                      r={on ? 9 : 0}
                      fill="rgba(59,142,255,0.2)"
                      style={{
                        transition: "r 0.4s cubic-bezier(0.2,0.9,0.4,1.1)",
                      }}
                    />
                    <circle
                      cx={d.x}
                      cy={d.y}
                      r={on ? 5 : 2.5}
                      fill="#3b8eff"
                      style={{
                        filter: on
                          ? "drop-shadow(0 0 5px #3b8eff) drop-shadow(0 0 16px #3b8eff) drop-shadow(0 0 32px rgba(59,142,255,0.5))"
                          : "none",
                        transition:
                          "r 0.3s cubic-bezier(0.2,0.9,0.4,1.1), filter 0.35s ease",
                      }}
                    />
                    <circle
                      cx={d.x}
                      cy={d.y}
                      r={on ? 2.2 : 1.4}
                      fill="white"
                      style={{
                        filter: on ? "drop-shadow(0 0 3px white)" : "none",
                        transition:
                          "r 0.25s cubic-bezier(0.2,0.9,0.4,1.1), filter 0.3s ease",
                      }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Content cards */}
          {ITEMS.map((item, i) => (
            <div
              key={item.number}
              className={`${styles.item} ${item.side === "right" ? styles.sideRight : styles.sideLeft} ${active[i] ? styles.itemActive : ""}`}
              style={{ top: `${YPCT[i]}%` }}
            >
              <h3 className={styles.itemLabel}>{item.label}</h3>
              <p className={styles.itemBody}>
                <strong>{item.intro}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}