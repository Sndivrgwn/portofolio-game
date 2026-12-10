import { Suspense } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, ExternalLink, Gamepad2 } from "lucide-react";
import { getAllDevlogsAdmin } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import {
  deleteDevlogAction,
  toggleDevlogStatusAction,
} from "@/app/admin/actions";

async function DevlogsListContent() {
  const devlogs = await getAllDevlogsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-pixel text-sm text-[#2CE8A2] sm:text-base">
            QUEST LOG / DEVLOGS
          </h1>
          <p className="mt-1 font-mono text-xs text-[#98A2BD]">
            Tulis catatan pengembangan, patch notes, dan tautkan ke game terkait.
          </p>
        </div>
        <Link
          href="/admin/devlogs/new"
          className="inline-flex items-center gap-2 border-2 border-[#2CE8A2] bg-[#2CE8A2] px-4 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#4EF0B4]"
        >
          <Plus className="h-4 w-4" />
          New Devlog
        </Link>
      </div>

      {devlogs.length === 0 ? (
        <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-10 text-center font-mono text-xs text-[#98A2BD]">
          Belum ada devlog. Klik &quot;New Devlog&quot; untuk mulai menulis!
        </div>
      ) : (
        <div className="overflow-x-auto border-2 border-[#36415E] bg-[#1A1F2E]">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b-2 border-[#36415E] bg-[#0D1019] text-[#98A2BD]">
              <tr>
                <th className="px-4 py-3">VERSION</th>
                <th className="px-4 py-3">TITLE</th>
                <th className="px-4 py-3">LINKED GAME</th>
                <th className="px-4 py-3">STATUS</th>
                <th className="px-4 py-3">UPDATED</th>
                <th className="px-4 py-3 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232A3D]">
              {devlogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#232A3D]/40">
                  <td className="px-4 py-3 text-[#FFB800]">
                    {log.versionLabel}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#F4F4F6]">{log.title}</p>
                    <p className="text-[11px] text-[#6E7A99]">
                      /devlog/{log.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#D6DCE8]">
                    {log.gameTitle ? (
                      <span className="inline-flex items-center gap-1 text-[#2CE8A2]">
                        <Gamepad2 className="h-3.5 w-3.5" />
                        {log.gameTitle}
                      </span>
                    ) : (
                      <span className="text-[#6E7A99]">General</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <form
                      action={toggleDevlogStatusAction.bind(
                        null,
                        log.id,
                        log.status
                      )}
                    >
                      <button
                        type="submit"
                        title="Klik untuk toggle Draft / Published"
                        className={`border px-2 py-0.5 text-[10px] ${
                          log.status === "PUBLISHED"
                            ? "border-[#2CE8A2] bg-[#2CE8A2]/10 text-[#2CE8A2]"
                            : "border-[#526288] bg-[#232A3D] text-[#98A2BD]"
                        }`}
                      >
                        {log.status}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3 text-[#98A2BD]">
                    {formatDate(log.updatedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {log.status === "PUBLISHED" && (
                        <Link
                          href={`/devlog/${log.slug}`}
                          target="_blank"
                          title="View Public Entry"
                          className="border border-[#36415E] p-1.5 text-[#98A2BD] hover:border-[#2CE8A2] hover:text-[#2CE8A2]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      )}

                      <Link
                        href={`/admin/devlogs/${log.id}`}
                        title="Edit Devlog"
                        className="border border-[#36415E] p-1.5 text-[#F4F4F6] hover:border-[#FFB800] hover:text-[#FFB800]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>

                      <form action={deleteDevlogAction.bind(null, log.id)}>
                        <button
                          type="submit"
                          title="Delete Devlog"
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

export default function AdminDevlogsPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading devlogs...
        </div>
      }
    >
      <DevlogsListContent />
    </Suspense>
  );
}
