// src/components/footer/Footer.tsx

import Link from "next/link";
import styles from "./Footer.module.css";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube",   href: "https://youtube.com"   },
  { label: "LinkedIn",  href: "https://linkedin.com"  },
  { label: "Vimeo",     href: "https://vimeo.com"     },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>
        © {new Date().getFullYear()} Michael Eme. All rights reserved.
      </p>

      <div className={styles.socials}>
        {SOCIALS.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            {s.label}
          </Link>
        ))}
      </div>

      <a href="mailto:hello@michaeleme.com" className={styles.email}>
        hello@michaeleme.com
      </a>
    </footer>
  );
}
