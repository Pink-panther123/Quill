import styles from "./TitleInput.module.css";

type TitleInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function TitleInput({ value, onChange }: TitleInputProps) {
  return (
    <label className={styles.label}>
      <span className={styles.labelText}>Subject line</span>
      <input
        type="text"
        className={styles.input}
        placeholder="Untitled newsletter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
