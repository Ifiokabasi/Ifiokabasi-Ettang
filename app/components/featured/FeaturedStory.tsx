// src/components/featured/FeaturedStory.tsx

import Image from "next/image";
import Link from "next/link";
import styles from "./FeaturedStory.module.css";

export default function FeaturedStory() {
  return (
    <section className={`${styles.section} reveal`}>
      {/* Film still */}
      <div className={styles.imgCol}>
        <div className={styles.imgWrap}>
          <Image
            src="/images/featured-film.jpg"
            alt="The Weight They Carry"
            fill
            style={{ objectFit: "cover" }}
            sizes="50vw"
          />
        </div>
        {/* Play button overlay */}
        <div className={styles.playOverlay}>
          <button className={styles.playBtn} aria-label="Play film">
            <svg width="18" height="20" viewBox="0 0 18 22" fill="#fff">
              <polygon points="1,1 17,11 1,21" />
            </svg>
          </button>
        </div>
      </div>

      {/* Text */}
      <div className={styles.textCol}>
        <p className={styles.label}>Featured Story</p>
        <h2 className={`${styles.title} serif`}>
          The Weight<br />They Carry
        </h2>
        <p className={styles.desc}>
          A documentary on the resilience of young girls challenging tradition
          and building the future in Northern Nigeria.
        </p>
        <Link href="/film-archive/the-weight-they-carry" className={styles.link}>
          Watch Film
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
