import { TopNav } from "@/components/layout/TopNav";

export default function SettingsPage() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto max-w-2xl p-6">
        <h1 className="mb-3 font-display text-2xl font-semibold text-ink">
          Settings
        </h1>
        <p className="leading-relaxed text-ink-soft">
          Account and workspace settings aren&rsquo;t part of this demo &mdash;
          this page exists so the navigation feels complete.
        </p>
      </main>
    </div>
  );
}
