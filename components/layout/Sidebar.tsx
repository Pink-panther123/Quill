import { DraftsList } from "./DraftsList";
import { CostSidebarPanel } from "@/components/cost/CostSidebarPanel";

export function Sidebar() {
  return (
    <aside className="flex w-full flex-shrink-0 flex-col gap-4 lg:w-80">
      <DraftsList />
      <CostSidebarPanel />
    </aside>
  );
}
