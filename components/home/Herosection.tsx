"use client";

import Image from "next/image";
import styles from "./Herosection.module.scss";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Grid */}
      <div className={styles.grid} />

      {/* TOP TEXT */}
      <p className={styles.topLine}>
        PLUG INTO NEXT DIMENSION
      </p>

      {/* CENTER */}
      <div className={styles.center}>
        
        {/* LEFT */}
        <span className={styles.left}>TECH</span>

        {/* DIAMOND */}
        <div className={styles.diamondWrap}>
          <Image
            src="/home/diamond1.png" // 👈 replace kar lena
            alt="diamond"
            fill
            className={styles.diamond}
            priority
          />
        </div>

        {/* RIGHT */}
        <span className={styles.right}>PRIZM</span>
      </div>

      {/* BOTTOM CONTENT */}
      <div className={styles.bottom}>
        <h2>
          BUILT BY SHARP MINDS, SHAPING <span>CREATIVITY</span>, AND TECH<br></br> INTO BRANDS
        </h2>

        <p>
          Inside the Prizm, creativity meets code to craft stunning visuals and
          systems<br></br> that run with machine-level precision.
        </p>

        <button>GET STARTED</button>
      </div>
    </section>
  );
}