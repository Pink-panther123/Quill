import styles from "./DraftsList.module.css";

const MOCK_DRAFTS = [
  { title: "Q3 Product Roundup", updated: "2 hours ago" },
  { title: "Why We Rebuilt Onboarding", updated: "Yesterday" },
  { title: "Community Spotlight: March", updated: "3 days ago" },
  { title: "Behind the Scenes: Engineering", updated: "1 week ago" },
];

export function DraftsList() {
  return (
    <div className={styles.panel}>
      <h2 className={styles.heading}>Drafts</h2>
      <ul className={styles.list}>
        {MOCK_DRAFTS.map((draft) => (
          <li key={draft.title} className={styles.item}>
            <span className={styles.title}>{draft.title}</span>
            <span className={styles.updated}>{draft.updated}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
