type TitleInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function TitleInput({ value, onChange }: TitleInputProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
        Subject line
      </span>
      <input
        type="text"
        placeholder="Untitled newsletter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-b-2 border-border bg-transparent py-2 font-display text-xl font-semibold text-ink placeholder:font-medium placeholder:text-ink-faint focus:border-accent-500 focus:outline-none"
      />
    </label>
  );
}
