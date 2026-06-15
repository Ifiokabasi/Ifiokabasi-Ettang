"use client";

// src/components/hero/Hero.tsx

import { useState } from "react";
import Link from "next/link";
import styles from "./Hero.module.css";

const SLIDES = [
  {
    bg: "/images/hero-1.jpg", // replace with your own images
    eyebrow: "Visual Journalist & Documentary Storyteller",
    title: ["Stories", "from people,", "power, and", "belief."],
    italic: [false, false, false, true],
    desc: "Exploring society, culture, and belief systems through documentary storytelling.",
  },
  {
    bg: "/images/hero-2.jpg",
    eyebrow: "Documentary Filmmaker",
    title: ["Truth lives", "in the", "unseen", "corners."],
    italic: [false, false, false, true],
    desc: "Documenting the lives, struggles and triumphs of communities across Nigeria and beyond.",
  },
  {
    bg: "/images/hero-3.jpg",
    eyebrow: "Visual Storyteller",
    title: ["Every frame", "holds a", "thousand", "voices."],
    italic: [false, false, false, true],
    desc: "From street journalism to long-form documentary — images that demand to be felt.",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = SLIDES[active];

  return (
    <section className={styles.hero}>
      {/* Background — slow zoom on each slide */}
      <div
        key={active}
        className={styles.bg}
        style={{ backgroundImage: `url('${slide.bg}')` }}
      />

      {/* Gradient overlay */}
      <div className={styles.overlay} />

      {/* Content */}
      <div className={styles.content}>
        <p className={styles.eyebrow}>{slide.eyebrow}</p>

        <h1 className={`${styles.title} serif`}>
          {slide.title.map((line, i) =>
            slide.italic[i] ? (
              <em key={i}>{line}</em>
            ) : (
              <span key={i}>{line}</span>
            )
          )}
        </h1>

        <p className={styles.desc}>{slide.desc}</p>

        <Link href="/film-archive" className={styles.cta}>
          <span className={styles.playCircle}>
            <svg width="8" height="10" viewBox="0 0 12 14" fill="currentColor">
              <polygon points="1,0 12,7 1,14" />
            </svg>
          </span>
          Watch Showreel
        </Link>
      </div>

      {/* Slide numbers */}
      <div className={styles.nums}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`${styles.num} ${i === active ? styles.numActive : ""}`}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </section>
  );
}
