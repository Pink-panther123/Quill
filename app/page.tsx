import { TopNav } from "@/components/layout/TopNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { NewsletterEditor } from "@/components/editor/NewsletterEditor";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.layout}>
      <TopNav />
      <main className={styles.main}>
        <NewsletterEditor />
        <Sidebar />
      </main>
    </div>
  );
}
