import styles from "./SubscriberWidget.module.css";

const MOCK_SUBSCRIBER_COUNT = 12483;
const MOCK_GROWTH_PERCENT = 4.2;

export function SubscriberWidget() {
  return (
    <div className={styles.panel}>
      <span className={styles.label}>Subscribers</span>
      <span className={styles.count}>
        {MOCK_SUBSCRIBER_COUNT.toLocaleString()}
      </span>
      <span className={styles.growth}>+{MOCK_GROWTH_PERCENT}% this month</span>
    </div>
  );
}
