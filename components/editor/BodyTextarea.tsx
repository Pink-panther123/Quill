import { forwardRef } from "react";
import styles from "./BodyTextarea.module.css";

type BodyTextareaProps = {
  value: string;
  onChange: (value: string) => void;
  onSelectionChange: () => void;
};

export const BodyTextarea = forwardRef<HTMLTextAreaElement, BodyTextareaProps>(
  function BodyTextarea({ value, onChange, onSelectionChange }, ref) {
    return (
      <textarea
        ref={ref}
        className={styles.textarea}
        placeholder="Start writing your newsletter…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onSelect={onSelectionChange}
        onMouseUp={onSelectionChange}
        onKeyUp={onSelectionChange}
      />
    );
  }
);
