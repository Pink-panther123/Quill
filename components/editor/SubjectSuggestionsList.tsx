import styles from "./SubjectSuggestionsList.module.css";

type SubjectSuggestionsListProps = {
  items: string[];
  isStreaming: boolean;
  error: string | null;
  onSelect: (subject: string) => void;
};

export function SubjectSuggestionsList({
  items,
  isStreaming,
  error,
  onSelect,
}: SubjectSuggestionsListProps) {
  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <li key={index}>
          <button
            type="button"
            className={styles.suggestion}
            onClick={() => onSelect(item.trim())}
            disabled={isStreaming}
          >
            {item.trim() || " "}
          </button>
        </li>
      ))}
    </ul>
  );
}
