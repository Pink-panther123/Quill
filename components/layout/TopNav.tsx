import Link from "next/link";
import styles from "./TopNav.module.css";

export function TopNav() {
  return (
    <header className={styles.nav}>
      <span className={styles.brand}>Quill</span>
      <nav className={styles.links}>
        <Link href="/" className={styles.link}>
          Drafts
        </Link>
        <Link href="/settings" className={styles.link}>
          Settings
        </Link>
      </nav>
    </header>
  );
}
