"use client";

import Image from "next/image";
import styles from "./ServiceBG.module.scss";

const ServiceBG = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className={styles.homeLayout}>
      {/* Desktop / Tablet BG */}
      <div className={`${styles.bgWrapper} ${styles.desktopBg}`}>
        <Image
          src="/service/service-bg.jpg"
          alt="Service background"
          width={1920}
          height={5000}
          priority
          quality={100}
          className={styles.bgImage}
        />
      </div>

      {/* Mobile BG */}
      <div className={`${styles.bgWrapper} ${styles.mobileBg}`}>
        <Image
          src="/service/service-mobile-bg.jpg"
          alt="Service mobile background"
          width={768}
          height={4000}
          priority
          quality={100}
          className={styles.bgImage}
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        {children}
      </div>
    </section>
  );
};

export default ServiceBG;