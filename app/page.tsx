import { TopNav } from "@/components/layout/TopNav";
import { StatsRow } from "@/components/layout/StatsRow";
import { Sidebar } from "@/components/layout/Sidebar";
import { NewsletterEditor } from "@/components/editor/NewsletterEditor";

export default function Home() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto flex max-w-6xl flex-col gap-5 p-6">
        <StatsRow />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <NewsletterEditor />
          <Sidebar />
        </div>
      </main>
    </div>
  );
}
