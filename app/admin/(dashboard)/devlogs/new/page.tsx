import { Suspense } from "react";
import { getAllGamesAdmin } from "@/lib/data";
import { DevlogForm } from "@/components/admin/devlog-form";

async function NewDevlogContent() {
  const games = await getAllGamesAdmin();
  return <DevlogForm games={games} />;
}

export default function NewDevlogPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading editor...
        </div>
      }
    >
      <NewDevlogContent />
    </Suspense>
  );
}
