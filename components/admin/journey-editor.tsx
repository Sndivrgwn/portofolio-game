"use client";

import { useActionState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { Achievement, Experience } from "@/db/schema";
import {
  addAchievementAction,
  addExperienceAction,
  deleteAchievementAction,
  deleteExperienceAction,
  type ActionState,
} from "@/app/admin/actions";
import {
  PixelAchievementBadge,
  PixelExperienceBadge,
} from "@/components/pixel-ornaments";

const initialState: ActionState = {};

export function JourneyEditor({
  experiences,
  achievements,
}: {
  experiences: Experience[];
  achievements: Achievement[];
}) {
  const [expState, expAction, expPending] = useActionState(
    addExperienceAction,
    initialState
  );
  const [achState, achAction, achPending] = useActionState(
    addAchievementAction,
    initialState
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-pixel text-sm text-[#FFB800] sm:text-base">
          BACKGROUND &amp; TROPHY ROOM
        </h1>
        <p className="mt-1 font-mono text-xs text-[#98A2BD]">
          Kelola riwayat pendidikan, pengalaman kerja/organisasi, serta daftar
          penghargaan &amp; kemenangan lomba/game jam.
        </p>
      </div>

      {/* Section 1: Background / Experience Timeline */}
      <section className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5">
        <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#60A5FA]">
          BACKGROUND / JOURNEY TIMELINE
        </h2>

        {expState.error && (
          <div className="border border-[#FF6B9D] bg-[#FF6B9D]/10 px-3 py-2 font-mono text-xs text-[#FF6B9D]">
            {expState.error}
          </div>
        )}
        {expState.ok && expState.message && (
          <div className="border border-[#2CE8A2] bg-[#2CE8A2]/10 px-3 py-2 font-mono text-xs text-[#2CE8A2]">
            {expState.message}
          </div>
        )}

        <form
          action={expAction}
          className="grid grid-cols-1 gap-3 border-2 border-[#232A3D] bg-[#121520] p-4 sm:grid-cols-2"
        >
          <div>
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Peran / Gelar *
            </label>
            <input
              name="title"
              required
              placeholder="Indie Game Developer / S1 Informatika"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Instansi / Studio / Kampus *
            </label>
            <input
              name="organization"
              required
              placeholder="Pixel Forge / Universitas ..."
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Kategori
              </label>
              <select
                name="kind"
                defaultValue="WORK"
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
              >
                <option value="WORK">Experience / Work</option>
                <option value="EDUCATION">Education</option>
                <option value="ORGANIZATION">Community / Org</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Urutan
              </label>
              <input
                name="sortOrder"
                type="number"
                defaultValue={experiences.length + 1}
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Periode
            </label>
            <input
              name="period"
              placeholder="2024 – Sekarang"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Deskripsi Singkat
            </label>
            <textarea
              name="description"
              rows={2}
              placeholder="Ceritakan fokus pekerjaan, studi, atau peranmu..."
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Poin Highlight (1 poin per baris, opsional)
            </label>
            <textarea
              name="highlights"
              rows={2}
              placeholder="Merilis 4+ game playable di itch.io&#10;Membangun sistem dialog RPG"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={expPending}
              className="inline-flex items-center gap-2 border-2 border-[#60A5FA] bg-[#60A5FA] px-4 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#93C5FD] disabled:opacity-50"
            >
              {expPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              ADD BACKGROUND
            </button>
          </div>
        </form>

        {experiences.length === 0 ? (
          <p className="font-mono text-xs text-[#6E7A99]">
            Belum ada riwayat di database.
          </p>
        ) : (
          <div className="space-y-2.5">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="flex items-start justify-between gap-3 border border-[#36415E] bg-[#121520] p-3 font-mono text-xs"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <PixelExperienceBadge kind={exp.kind} className="h-6 w-6 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#F4F4F6]">{exp.title}</p>
                    <p className="text-[11px] text-[#2CE8A2]">
                      {exp.organization} •{" "}
                      <span className="text-[#98A2BD]">{exp.period}</span>
                    </p>
                  </div>
                </div>
                <form action={deleteExperienceAction.bind(null, exp.id)}>
                  <button
                    type="submit"
                    title="Hapus"
                    className="border border-[#36415E] p-1.5 text-[#FF6B9D] hover:border-[#FF6B9D]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Trophy Room / Achievements */}
      <section className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5">
        <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#FFB800]">
          TROPHY ROOM / AWARDS &amp; ACHIEVEMENTS
        </h2>

        {achState.error && (
          <div className="border border-[#FF6B9D] bg-[#FF6B9D]/10 px-3 py-2 font-mono text-xs text-[#FF6B9D]">
            {achState.error}
          </div>
        )}
        {achState.ok && achState.message && (
          <div className="border border-[#2CE8A2] bg-[#2CE8A2]/10 px-3 py-2 font-mono text-xs text-[#2CE8A2]">
            {achState.message}
          </div>
        )}

        <form
          action={achAction}
          className="grid grid-cols-1 gap-3 border-2 border-[#232A3D] bg-[#121520] p-4 sm:grid-cols-2"
        >
          <div>
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Judul Penghargaan / Prestasi *
            </label>
            <input
              name="title"
              required
              placeholder="1st Place — Best Gameplay"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Nama Event / Game Jam / Lomba *
            </label>
            <input
              name="event"
              required
              placeholder="GMTK Game Jam 2026"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Rank Badge
              </label>
              <input
                name="rank"
                defaultValue="1ST PLACE"
                placeholder="1ST PLACE"
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Tahun
              </label>
              <input
                name="year"
                defaultValue="2026"
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Ikon 2D
              </label>
              <select
                name="icon"
                defaultValue="TROPHY"
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              >
                <option value="TROPHY">Trophy</option>
                <option value="CROWN">Crown</option>
                <option value="MEDAL">Medal</option>
                <option value="STAR">Star</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Link Bukti / Sertifikat (Opsional)
              </label>
              <input
                name="proofUrl"
                type="url"
                placeholder="https://..."
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
                Urutan
              </label>
              <input
                name="sortOrder"
                type="number"
                defaultValue={achievements.length + 1}
                className="w-full border border-[#36415E] bg-[#1A1F2E] px-2 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Deskripsi Singkat
            </label>
            <textarea
              name="description"
              rows={2}
              placeholder="Ceritakan singkat apa yang kamu buat / menangkan..."
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={achPending}
              className="inline-flex items-center gap-2 border-2 border-[#FFB800] bg-[#FFB800] px-4 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#FFC933] disabled:opacity-50"
            >
              {achPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              ADD TROPHY
            </button>
          </div>
        </form>

        {achievements.length === 0 ? (
          <p className="font-mono text-xs text-[#6E7A99]">
            Belum ada penghargaan di database.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="flex items-start justify-between gap-3 border border-[#36415E] bg-[#121520] p-3 font-mono text-xs"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <PixelAchievementBadge
                    icon={ach.icon}
                    className="h-8 w-8 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] text-[#FFB800]">
                      [{ach.rank}] • {ach.year}
                    </span>
                    <p className="font-semibold text-[#F4F4F6]">{ach.title}</p>
                    <p className="text-[11px] text-[#98A2BD]">{ach.event}</p>
                  </div>
                </div>
                <form action={deleteAchievementAction.bind(null, ach.id)}>
                  <button
                    type="submit"
                    title="Hapus"
                    className="border border-[#36415E] p-1.5 text-[#FF6B9D] hover:border-[#FF6B9D]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
