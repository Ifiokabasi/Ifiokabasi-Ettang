// src/components/fieldnotes/BottomPanels.tsx

import Image from "next/image";
import Link  from "next/link";
import styles from "./BottomPanels.module.css";

const FIELD_NOTES = [
  {
    slug:  "what-i-saw-in-borno",
    img:   "/images/fn-borno.jpg",
    tag:   "Field Note",
    title: "What I Saw in Borno",
    date:  "May 12, 2024",
  },
  {
    slug:  "how-the-weight-they-carry-was-made",
    img:   "/images/fn-behind.jpg",
    tag:   "Behind the Story",
    title: "How 'The Weight They Carry' Was Made",
    date:  "March 28, 2024",
  },
  {
    slug:  "the-ethics-of-telling-someone-elses-story",
    img:   "/images/fn-ethics.jpg",
    tag:   "Reflection",
    title: "The Ethics of Telling Someone Else's Story",
    date:  "February 10, 2024",
  },
];

export default function BottomPanels() {
  return (
    <div className={styles.wrapper}>

      {/* ── Field Notes ── */}
      <div className={`${styles.fieldNotes} reveal`}>
        <p className={styles.fnLabel}>Field Notes</p>
        <p className={`${styles.fnHeading} serif`}>
          Dispatches from the field.<br />
          Thoughts, lessons and<br />
          moments that shape<br />
          the stories.
        </p>

        <div className={styles.fnList}>
          {FIELD_NOTES.map((note) => (
            <Link
              key={note.slug}
              href={`/field-notes/${note.slug}`}
              className={styles.fnItem}
            >
              <div className={styles.fnThumb}>
                <Image
                  src={note.img}
                  alt={note.title}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="80px"
                  className={styles.fnThumbImg}
                />
              </div>
              <div className={styles.fnText}>
                <p className={styles.fnTag}>{note.tag}</p>
                <p className={styles.fnTitle}>{note.title}</p>
                <p className={styles.fnDate}>{note.date}</p>
              </div>
            </Link>
          ))}
        </div>

        <Link href="/field-notes" className={styles.fnCta}>
          Explore Journal
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      {/* ── About Panel ── */}
      <div className={`${styles.aboutPanel} reveal d1`}>
        <div className={styles.aboutBg}>
          <Image
            src="/images/michael-portrait.jpg"
            alt="Michael Eme"
            fill
            style={{ objectFit: "cover" }}
            sizes="50vw"
            className={styles.aboutImg}
          />
        </div>
        <div className={styles.aboutOverlay} />
        <div className={styles.aboutContent}>
          <p className={styles.aboutLabel}>About</p>
          <h2 className={`${styles.aboutTitle} serif`}>
            Journalist.<br />
            Filmmaker.<br />
            Storyteller.
          </h2>
          <p className={styles.aboutDesc}>
            I believe in the power of stories to reveal truth, inspire change
            and connect us.
          </p>
          <Link href="/about" className={styles.aboutLink}>
            Read More
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

    </div>
  );
}
