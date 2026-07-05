import Link from "next/link";

export function TopNav() {
  return (
    <header className="flex items-center justify-between border-b border-border bg-surface/80 px-6 py-4 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500 font-display text-base font-semibold text-white">
          Q
        </span>
        <span className="font-display text-xl font-semibold text-ink">
          Quill
        </span>
      </div>
      <nav className="flex gap-6">
        <Link
          href="/"
          className="border-b-2 border-transparent py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink hover:border-accent-500"
        >
          Drafts
        </Link>
        <Link
          href="/settings"
          className="border-b-2 border-transparent py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink hover:border-accent-500"
        >
          Settings
        </Link>
      </nav>
    </header>
  );
}
