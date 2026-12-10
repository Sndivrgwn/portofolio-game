import { Suspense } from "react";
import Link from "next/link";
import {
  Database,
  Gamepad2,
  ScrollText,
  Sparkles,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import { getAdminOverviewData } from "@/lib/data";
import { formatDate, GAME_STATUS_META } from "@/lib/utils";

async function OverviewContent() {
  const stats = await getAdminOverviewData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-pixel text-sm text-[#FFB800] sm:text-base">
            DASHBOARD OVERVIEW
          </h1>
          <p className="mt-1 font-mono text-xs text-[#98A2BD]">
            Ringkasan konten portofolio &amp; status sistem.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/games/new"
            className="inline-flex items-center gap-2 border-2 border-[#FFB800] bg-[#FFB800] px-3 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#FFC933]"
          >
            <Plus className="h-4 w-4" />
            New Game
          </Link>
          <Link
            href="/admin/devlogs/new"
            className="inline-flex items-center gap-2 border-2 border-[#2CE8A2] bg-[#2CE8A2]/10 px-3 py-2 font-mono text-xs font-bold text-[#2CE8A2] hover:bg-[#2CE8A2]/20"
          >
            <Plus className="h-4 w-4" />
            New Devlog
          </Link>
        </div>
      </div>

      {/* DB Status Banner */}
      {!stats.dbConnected ? (
        <div className="flex items-start gap-3 border-2 border-[#FF6B9D] bg-[#FF6B9D]/10 p-4 font-mono text-xs text-[#FF6B9D]">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Neon Database Belum Terhubung</p>
            <p className="mt-1 text-[#F4F4F6]/80">
              {stats.dbError || "Periksa DATABASE_URL di .env.local."} Jalankan{" "}
              <code className="bg-[#121520] px-1.5 py-0.5">npm run db:push</code>{" "}
              setelah mengisi <code className="bg-[#121520] px-1.5 py-0.5">.env.local</code>.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-[#2CE8A2]/40 bg-[#2CE8A2]/10 px-4 py-3 font-mono text-xs text-[#2CE8A2]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Neon PostgreSQL Connected</span>
          </div>
          {stats.maintenanceMode && (
            <span className="inline-flex items-center gap-1.5 border border-[#FFB800] bg-[#FFB800]/20 px-2 py-0.5 text-[#FFB800]">
              <Wrench className="h-3.5 w-3.5" />
              MAINTENANCE MODE ACTIVE
            </span>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-4">
          <div className="flex items-center justify-between text-[#98A2BD]">
            <span className="font-mono text-xs">PUBLISHED GAMES</span>
            <Gamepad2 className="h-4 w-4 text-[#FFB800]" />
          </div>
          <p className="mt-3 font-pixel text-xl text-[#F4F4F6]">
            {stats.publishedGames}
            <span className="ml-2 font-mono text-xs text-[#6E7A99]">
              / {stats.totalGames} total
            </span>
          </p>
        </div>

        <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-4">
          <div className="flex items-center justify-between text-[#98A2BD]">
            <span className="font-mono text-xs">QUEST LOGS</span>
            <ScrollText className="h-4 w-4 text-[#2CE8A2]" />
          </div>
          <p className="mt-3 font-pixel text-xl text-[#F4F4F6]">
            {stats.publishedDevlogs}
            <span className="ml-2 font-mono text-xs text-[#6E7A99]">
              / {stats.totalDevlogs} total
            </span>
          </p>
        </div>

        <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-4">
          <div className="flex items-center justify-between text-[#98A2BD]">
            <span className="font-mono text-xs">EQUIPPED SKILLS</span>
            <Sparkles className="h-4 w-4 text-[#60A5FA]" />
          </div>
          <p className="mt-3 font-pixel text-xl text-[#F4F4F6]">
            {stats.totalSkills}
          </p>
        </div>

        <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-4">
          <div className="flex items-center justify-between text-[#98A2BD]">
            <span className="font-mono text-xs">DB STATUS</span>
            <Database className="h-4 w-4 text-[#2CE8A2]" />
          </div>
          <p
            className={`mt-3 font-pixel text-xs ${
              stats.dbConnected ? "text-[#2CE8A2]" : "text-[#FF6B9D]"
            }`}
          >
            {stats.dbConnected ? "ONLINE" : "OFFLINE"}
          </p>
        </div>
      </div>

      {/* Recent Items */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="border-2 border-[#36415E] bg-[#1A1F2E] p-5">
          <div className="mb-4 flex items-center justify-between border-b-2 border-[#232A3D] pb-3">
            <h2 className="font-pixel text-xs text-[#F4F4F6]">RECENT GAMES</h2>
            <Link
              href="/admin/games"
              className="font-mono text-xs text-[#FFB800] hover:underline"
            >
              Manage all →
            </Link>
          </div>
          {stats.recentGames.length === 0 ? (
            <p className="font-mono text-xs text-[#6E7A99]">
              Belum ada game tersimpan.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {stats.recentGames.map((game) => (
                <li
                  key={game.id}
                  className="flex items-center justify-between gap-2 border border-[#232A3D] bg-[#121520] px-3 py-2"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/admin/games/${game.id}`}
                      className="block truncate font-mono text-xs font-semibold text-[#F4F4F6] hover:text-[#FFB800]"
                    >
                      {game.title}
                    </Link>
                    <span className="font-mono text-[11px] text-[#6E7A99]">
                      /{game.slug}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 border px-1.5 py-0.5 font-mono text-[10px] ${
                      GAME_STATUS_META[game.status].badgeBg
                    }`}
                  >
                    {GAME_STATUS_META[game.status].label}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border-2 border-[#36415E] bg-[#1A1F2E] p-5">
          <div className="mb-4 flex items-center justify-between border-b-2 border-[#232A3D] pb-3">
            <h2 className="font-pixel text-xs text-[#F4F4F6]">
              RECENT DEVLOGS
            </h2>
            <Link
              href="/admin/devlogs"
              className="font-mono text-xs text-[#2CE8A2] hover:underline"
            >
              Manage all →
            </Link>
          </div>
          {stats.recentDevlogs.length === 0 ? (
            <p className="font-mono text-xs text-[#6E7A99]">
              Belum ada devlog tersimpan.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {stats.recentDevlogs.map((log) => (
                <li
                  key={log.id}
                  className="flex items-center justify-between gap-2 border border-[#232A3D] bg-[#121520] px-3 py-2"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/admin/devlogs/${log.id}`}
                      className="block truncate font-mono text-xs font-semibold text-[#F4F4F6] hover:text-[#2CE8A2]"
                    >
                      {log.title}
                    </Link>
                    <span className="font-mono text-[11px] text-[#6E7A99]">
                      {log.versionLabel} • {formatDate(log.updatedAt)}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 border px-1.5 py-0.5 font-mono text-[10px] ${
                      log.status === "PUBLISHED"
                        ? "border-[#2CE8A2] bg-[#2CE8A2]/10 text-[#2CE8A2]"
                        : "border-[#98A2BD] bg-[#232A3D] text-[#98A2BD]"
                    }`}
                  >
                    {log.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading dashboard overview...
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
