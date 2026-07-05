import { forwardRef } from "react";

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
        placeholder="Start writing your newsletter…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onSelect={onSelectionChange}
        onMouseUp={onSelectionChange}
        onKeyUp={onSelectionChange}
        className="min-h-[360px] w-full resize-y rounded-xl border border-border bg-surface p-4 text-base leading-relaxed text-ink placeholder:text-ink-faint focus:border-accent-100 focus:outline-none focus:ring-2 focus:ring-accent-100"
      />
    );
  }
);
