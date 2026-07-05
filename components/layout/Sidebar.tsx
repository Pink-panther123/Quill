import { DraftsList } from "./DraftsList";
import { SubscriberWidget } from "./SubscriberWidget";
import { CostSidebarPanel } from "@/components/cost/CostSidebarPanel";
import styles from "./Sidebar.module.css";

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <SubscriberWidget />
      <DraftsList />
      <CostSidebarPanel />
    </aside>
  );
}
