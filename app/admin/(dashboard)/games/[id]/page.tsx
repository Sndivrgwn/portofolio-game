import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getGameByIdAdmin } from "@/lib/data";
import { GameForm } from "@/components/admin/game-form";

async function EditGameContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const game = await getGameByIdAdmin(id);
  if (!game) notFound();
  return <GameForm game={game} />;
}

export default function EditGamePage({
  params,
}: PageProps<"/admin/games/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading cartridge...
        </div>
      }
    >
      <EditGameContent params={params} />
    </Suspense>
  );
}
