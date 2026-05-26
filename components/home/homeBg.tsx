"use client";
import Image from "next/image";
import styles from "./homeBg.module.scss";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.homeLayout}>
      {/* Desktop BG */}
      <div className={`${styles.bgWrapper} ${styles.desktopBg}`}>
        <Image
          src="/home/techprizmBg.png"
          alt="bg desktop"
          fill
          priority
          className={styles.bgImage}
        />
      </div>

      {/* Mobile BG */}
      <div className={`${styles.bgWrapper} ${styles.mobileBg}`}>
        <Image
          src="/home/new-mobile.jpg"
          alt="bg mobile"
          fill
          priority
          className={styles.bgImage}
        />
      </div>

      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default HomeLayout;
