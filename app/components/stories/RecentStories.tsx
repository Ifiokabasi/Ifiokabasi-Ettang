// src/components/stories/RecentStories.tsx

import Image from "next/image";
import Link  from "next/link";
import styles from "./RecentStories.module.css";

const STORIES = [
  {
    slug:     "endsars-voices-from-the-streets",
    img:      "/images/story-endsars.jpg",
    category: "Journalism",
    title:    "EndSARS: Voices From The Streets",
    location: "Lagos, Nigeria",
    year:     "2020",
    duration: "5:24",
  },
  {
    slug:     "water-women",
    img:      "/images/story-water-women.jpg",
    category: "Documentary",
    title:    "Water Women",
    location: "Makoko, Nigeria",
    year:     "2022",
    duration: "18:45",
  },
  {
    slug:     "in-pursuit-of-faith",
    img:      "/images/story-faith.jpg",
    category: "Faith & Belief",
    title:    "In Pursuit of Faith",
    location: "Jos, Nigeria",
    year:     "2023",
    duration: "14:10",
  },
  {
    slug:     "powering-sustainable-tomorrow",
    img:      "/images/story-energy.jpg",
    category: "Corporate Storytelling",
    title:    "Powering Sustainable Tomorrow",
    location: "Corporate Film",
    year:     "2023",
    duration: "3:32",
  },
];

export default function RecentStories() {
  return (
    <section className={styles.section}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.sectionLabel}>Recent Stories</span>
        <Link href="/film-archive" className={styles.viewAll}>
          View All Stories
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {STORIES.map((s, i) => (
          <Link
            key={s.slug}
            href={`/film-archive/${s.slug}`}
            className={`${styles.card} reveal ${i > 0 ? `d${i}` : ""}`}
          >
            <div className={styles.imgWrap}>
              <Image
                src={s.img}
                alt={s.title}
                fill
                style={{ objectFit: "cover" }}
                sizes="25vw"
                className={styles.img}
              />
            </div>
            <div className={styles.body}>
              <p className={styles.category}>{s.category}</p>
              <h3 className={`${styles.title} serif`}>{s.title}</h3>
              <div className={styles.meta}>
                <span className={styles.location}>
                  {s.location} · {s.year}
                </span>
                <span className={styles.duration}>{s.duration}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
