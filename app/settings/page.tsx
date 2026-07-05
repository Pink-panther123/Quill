import { TopNav } from "@/components/layout/TopNav";
import styles from "./page.module.css";

export default function SettingsPage() {
  return (
    <div>
      <TopNav />
      <main className={styles.main}>
        <h1 className={styles.heading}>Settings</h1>
        <p className={styles.body}>
          Account and workspace settings aren&rsquo;t part of this demo &mdash;
          this page exists so the navigation feels complete.
        </p>
      </main>
    </div>
  );
}
