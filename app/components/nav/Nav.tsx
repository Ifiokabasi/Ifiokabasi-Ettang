// src/components/nav/Nav.tsx

import Link from "next/link";
import styles from "./Nav.module.css";

const NAV_LINKS = [
  { label: "Home",         href: "/",            active: true  },
  { label: "Film Archive", href: "/film-archive", active: false },
  { label: "Field Notes",  href: "/field-notes",  active: false },
  { label: "Themes",       href: "/themes",       active: false },
  { label: "About",        href: "/about",        active: false },
  { label: "Contact",      href: "/contact",      active: false },
];

export default function Nav() {
  return (
    <nav className={styles.nav}>
      {/* Brand */}
      <Link href="/" className={styles.brand}>
        <span className={styles.name}>Ifiokabasi Ettang</span>
        <span className={styles.sub}>Visual Journalist</span>
      </Link>

      {/* Links */}
      <div className={styles.links}>
        {NAV_LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className={`${styles.link} ${l.active ? styles.active : ""}`}
          >
            {l.label}
          </Link>
        ))}
      </div>

      {/* Settings icon */}
      <div className={styles.iconBtn} aria-label="Settings">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="4"  r="1.5" />
          <circle cx="12" cy="20" r="1.5" />
          <circle cx="4"  cy="12" r="1.5" />
          <circle cx="20" cy="12" r="1.5" />
        </svg>
      </div>
    </nav>
  );
}
