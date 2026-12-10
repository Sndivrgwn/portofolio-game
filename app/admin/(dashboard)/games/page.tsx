import { Suspense } from "react";
import Link from "next/link";
import { Plus, Star, Pencil, Trash2, ExternalLink } from "lucide-react";
import { getAllGamesAdmin } from "@/lib/data";
import { GAME_STATUS_META } from "@/lib/utils";
import {
  deleteGameAction,
  toggleGameFeaturedAction,
} from "@/app/admin/actions";

async function GamesListContent() {
  const games = await getAllGamesAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-pixel text-sm text-[#FFB800] sm:text-base">
            GAME MANAGER
          </h1>
          <p className="mt-1 font-mono text-xs text-[#98A2BD]">
            Kelola cartridge proyek game, status rilis, dan urutan tampil.
          </p>
        </div>
        <Link
          href="/admin/games/new"
          className="inline-flex items-center gap-2 border-2 border-[#FFB800] bg-[#FFB800] px-4 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#FFC933]"
        >
          <Plus className="h-4 w-4" />
          Add New Game
        </Link>
      </div>

      {games.length === 0 ? (
        <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-10 text-center font-mono text-xs text-[#98A2BD]">
          Belum ada game di database. Klik &quot;Add New Game&quot; untuk menambahkan
          proyek pertama kamu.
        </div>
      ) : (
        <div className="overflow-x-auto border-2 border-[#36415E] bg-[#1A1F2E]">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b-2 border-[#36415E] bg-[#0D1019] text-[#98A2BD]">
              <tr>
                <th className="px-4 py-3">ORDER</th>
                <th className="px-4 py-3">GAME</th>
                <th className="px-4 py-3">STATUS</th>
                <th className="px-4 py-3">ENGINE</th>
                <th className="px-4 py-3">VISIBILITY</th>
                <th className="px-4 py-3 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232A3D]">
              {games.map((game) => (
                <tr key={game.id} className="hover:bg-[#232A3D]/40">
                  <td className="px-4 py-3 text-[#98A2BD]">#{game.sortOrder}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {game.coverUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={game.coverUrl}
                          alt=""
                          className="h-10 w-16 shrink-0 border border-[#36415E] object-cover pixelated"
                        />
                      ) : (
                        <div className="flex h-10 w-16 shrink-0 items-center justify-center border border-[#36415E] bg-[#121520] text-[10px] text-[#526288]">
                          NO IMG
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-[#F4F4F6]">
                          {game.title}
                        </p>
                        <p className="text-[11px] text-[#6E7A99]">
                          /games/{game.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`border px-1.5 py-0.5 text-[10px] ${
                        GAME_STATUS_META[game.status].badgeBg
                      }`}
                    >
                      {GAME_STATUS_META[game.status].label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#D6DCE8]">
                    {game.engine || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        game.isPublished ? "text-[#2CE8A2]" : "text-[#6E7A99]"
                      }
                    >
                      {game.isPublished ? "Published" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <form
                        action={toggleGameFeaturedAction.bind(
                          null,
                          game.id,
                          game.isFeatured
                        )}
                      >
                        <button
                          type="submit"
                          title={
                            game.isFeatured
                              ? "Unpin Featured"
                              : "Pin as Featured"
                          }
                          className={`border p-1.5 ${
                            game.isFeatured
                              ? "border-[#FFB800] bg-[#FFB800]/15 text-[#FFB800]"
                              : "border-[#36415E] text-[#6E7A99] hover:text-[#FFB800]"
                          }`}
                        >
                          <Star
                            className={`h-3.5 w-3.5 ${
                              game.isFeatured ? "fill-[#FFB800]" : ""
                            }`}
                          />
                        </button>
                      </form>

                      <Link
                        href={`/games/${game.slug}`}
                        target="_blank"
                        title="View Public Page"
                        className="border border-[#36415E] p-1.5 text-[#98A2BD] hover:border-[#2CE8A2] hover:text-[#2CE8A2]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>

                      <Link
                        href={`/admin/games/${game.id}`}
                        title="Edit Game"
                        className="border border-[#36415E] p-1.5 text-[#F4F4F6] hover:border-[#FFB800] hover:text-[#FFB800]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>

                      <form action={deleteGameAction.bind(null, game.id)}>
                        <button
                          type="submit"
                          title="Delete Game"
                          className="border border-[#36415E] p-1.5 text-[#FF6B9D] hover:border-[#FF6B9D] hover:bg-[#FF6B9D]/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminGamesPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">Loading games...</div>
      }
    >
      <GamesListContent />
    </Suspense>
  );
}
