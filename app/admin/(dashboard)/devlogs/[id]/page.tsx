import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAllGamesAdmin, getDevlogByIdAdmin } from "@/lib/data";
import { DevlogForm } from "@/components/admin/devlog-form";

async function EditDevlogContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [devlog, games] = await Promise.all([
    getDevlogByIdAdmin(id),
    getAllGamesAdmin(),
  ]);
  if (!devlog) notFound();
  return <DevlogForm devlog={devlog} games={games} />;
}

export default function EditDevlogPage({
  params,
}: PageProps<"/admin/devlogs/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading quest entry...
        </div>
      }
    >
      <EditDevlogContent params={params} />
    </Suspense>
  );
}
