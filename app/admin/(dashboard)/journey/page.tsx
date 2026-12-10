import { Suspense } from "react";
import { getAllAchievementsAdmin, getAllExperiencesAdmin } from "@/lib/data";
import { JourneyEditor } from "@/components/admin/journey-editor";

async function JourneyPageContent() {
  const [experiences, achievements] = await Promise.all([
    getAllExperiencesAdmin(),
    getAllAchievementsAdmin(),
  ]);
  return (
    <JourneyEditor experiences={experiences} achievements={achievements} />
  );
}

export default function AdminJourneyPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading background &amp; trophies...
        </div>
      }
    >
      <JourneyPageContent />
    </Suspense>
  );
}
