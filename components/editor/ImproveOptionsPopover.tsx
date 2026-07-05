import styles from "./ImproveOptionsPopover.module.css";

type ImproveOptionsPopoverProps = {
  items: string[];
  isStreaming: boolean;
  error: string | null;
  onPick: (rewrite: string) => void;
};

export function ImproveOptionsPopover({
  items,
  isStreaming,
  error,
  onPick,
}: ImproveOptionsPopoverProps) {
  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={styles.popover}>
      <span className={styles.label}>Choose a rewrite</span>
      <ul className={styles.list}>
        {items.map((item, index) => (
          <li key={index}>
            <button
              type="button"
              className={styles.option}
              onClick={() => onPick(item.trim())}
              disabled={isStreaming}
            >
              {item.trim() || " "}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
