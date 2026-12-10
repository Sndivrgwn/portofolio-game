"use client";

import { useActionState, useState } from "react";
import { Save, Plus, Trash2, Loader2, MapPin, Sparkles } from "lucide-react";
import type { CharacterProfile, Skill } from "@/db/schema";
import {
  addSkillAction,
  deleteSkillAction,
  saveCharacterAction,
  type ActionState,
} from "@/app/admin/actions";
import { SKILL_CATEGORY_LABELS } from "@/lib/utils";
import { MediaInput } from "@/components/admin/media-input";
import { PixelAvatarFallback } from "@/components/pixel-art-sprites";

const initialState: ActionState = {};

export function CharacterEditor({
  character,
  skills,
}: {
  character: CharacterProfile;
  skills: Skill[];
}) {
  const [charState, charAction, charPending] = useActionState(
    saveCharacterAction,
    initialState
  );
  const [skillState, skillAction, skillPending] = useActionState(
    addSkillAction,
    initialState
  );

  const [displayName, setDisplayName] = useState(character.displayName);
  const [classTitle, setClassTitle] = useState(character.classTitle);
  const [level, setLevel] = useState(character.level);
  const [avatarUrl, setAvatarUrl] = useState(character.avatarUrl);
  const [location, setLocation] = useState(character.location);
  const [availabilityStatus, setAvailabilityStatus] = useState(
    character.availabilityStatus
  );
  const [skillIconUrl, setSkillIconUrl] = useState("");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-pixel text-sm text-[#FFB800] sm:text-base">
          CHARACTER &amp; SKILL EDITOR
        </h1>
        <p className="mt-1 font-mono text-xs text-[#98A2BD]">
          Ubah status karakter profil dan kelola daftar skill / inventory tools.
        </p>
      </div>

      {/* Section 1: Character Profile + Live Preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <form
          action={charAction}
          className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5 xl:col-span-7"
        >
          <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#F4F4F6]">
            CHARACTER PROFILE
          </h2>

          {charState.error && (
            <div className="border border-[#FF6B9D] bg-[#FF6B9D]/10 px-3 py-2 font-mono text-xs text-[#FF6B9D]">
              {charState.error}
            </div>
          )}
          {charState.ok && charState.message && (
            <div className="border border-[#2CE8A2] bg-[#2CE8A2]/10 px-3 py-2 font-mono text-xs text-[#2CE8A2]">
              {charState.message}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Nama Tampilan *
              </label>
              <input
                name="displayName"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Level (1-99)
              </label>
              <input
                name="level"
                type="number"
                min={1}
                max={99}
                value={level}
                onChange={(e) => setLevel(Number(e.target.value) || 1)}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Class / Title *
            </label>
            <input
              name="classTitle"
              required
              value={classTitle}
              onChange={(e) => setClassTitle(e.target.value)}
              placeholder="Indie Game Developer & Pixel Artist"
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Lokasi
              </label>
              <input
                name="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Indonesia"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Status Ketersediaan
              </label>
              <input
                name="availabilityStatus"
                value={availabilityStatus}
                onChange={(e) => setAvailabilityStatus(e.target.value)}
                placeholder="Open for Collabs & Game Jams"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <MediaInput
            name="avatarUrl"
            label="Avatar Sprite Pixel Art (Vercel Blob / URL)"
            value={avatarUrl}
            onChange={setAvatarUrl}
            folder="avatar"
          />

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Bio Profil (Markdown)
            </label>
            <textarea
              name="bio"
              rows={5}
              defaultValue={character.bio}
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={charPending}
              className="inline-flex items-center gap-2 border-2 border-[#FFB800] bg-[#FFB800] px-5 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#FFC933] disabled:opacity-50"
            >
              {charPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {charPending ? "SAVING..." : "SAVE CHARACTER"}
            </button>
          </div>
        </form>

        {/* Live Character Card Preview */}
        <aside className="xl:col-span-5">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase text-[#2CE8A2]">
              LIVE PREVIEW CHARACTER CARD
            </p>
            <div className="pixel-box p-6">
              <div className="flex items-start gap-4 border-b-4 border-[#232A3D] pb-4">
                <div className="shrink-0 border-4 border-[#36415E] bg-[#121520] p-2">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-20 w-20 object-contain pixelated"
                    />
                  ) : (
                    <PixelAvatarFallback className="h-20 w-20" />
                  )}
                </div>
                <div className="min-w-0">
                  <span className="inline-block border border-[#FFB800] bg-[#FFB800]/10 px-2 py-0.5 font-pixel text-[10px] text-[#FFB800]">
                    LV.{level}
                  </span>
                  <h3 className="mt-2 truncate font-pixel text-xs text-[#F4F4F6]">
                    {displayName || "PLAYER ONE"}
                  </h3>
                  <p className="mt-1 font-pixel-alt text-xs text-[#2CE8A2]">
                    {classTitle || "Indie Game Dev"}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-[#98A2BD]">
                {location && (
                  <span className="inline-flex items-center gap-1 border border-[#36415E] bg-[#121520] px-2 py-1">
                    <MapPin className="h-3 w-3 text-[#FFB800]" />
                    {location}
                  </span>
                )}
                {availabilityStatus && (
                  <span className="inline-flex items-center gap-1 border border-[#2CE8A2]/40 bg-[#121520] px-2 py-1 text-[#2CE8A2]">
                    <Sparkles className="h-3 w-3" />
                    {availabilityStatus}
                  </span>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Section 2: Skill Tree Manager */}
      <section className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5">
        <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#2CE8A2]">
          SKILL TREE &amp; INVENTORY TOOLS
        </h2>

        {skillState.error && (
          <div className="border border-[#FF6B9D] bg-[#FF6B9D]/10 px-3 py-2 font-mono text-xs text-[#FF6B9D]">
            {skillState.error}
          </div>
        )}
        {skillState.ok && skillState.message && (
          <div className="border border-[#2CE8A2] bg-[#2CE8A2]/10 px-3 py-2 font-mono text-xs text-[#2CE8A2]">
            {skillState.message}
          </div>
        )}

        {/* Add Skill Form */}
        <form
          action={skillAction}
          className="grid grid-cols-1 gap-3 border-2 border-[#232A3D] bg-[#121520] p-4 sm:grid-cols-12"
        >
          <div className="sm:col-span-3">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Nama Skill *
            </label>
            <input
              name="name"
              required
              placeholder="Godot Engine"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-1.5 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Kategori
            </label>
            <select
              name="category"
              defaultValue="ENGINE"
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-1.5 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            >
              <option value="ENGINE">Game Engine</option>
              <option value="LANGUAGE">Language</option>
              <option value="ART_AUDIO">Art &amp; Audio</option>
              <option value="TOOL">Inventory Tool</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Level (1-99)
            </label>
            <input
              name="level"
              type="number"
              min={1}
              max={99}
              defaultValue={80}
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-1.5 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-[#98A2BD]">
              Urutan
            </label>
            <input
              name="sortOrder"
              type="number"
              defaultValue={skills.length + 1}
              className="w-full border border-[#36415E] bg-[#1A1F2E] px-2.5 py-1.5 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div className="flex items-end sm:col-span-2">
            <button
              type="submit"
              disabled={skillPending}
              className="inline-flex w-full items-center justify-center gap-1.5 border-2 border-[#2CE8A2] bg-[#2CE8A2] px-3 py-1.5 font-mono text-xs font-bold text-[#121520] hover:bg-[#4EF0B4] disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5" />
              ADD
            </button>
          </div>

          <div className="sm:col-span-12">
            <MediaInput
              name="iconUrl"
              label="Ikon Pixel Opsional (URL / Upload)"
              value={skillIconUrl}
              onChange={setSkillIconUrl}
              folder="skills"
            />
          </div>
        </form>

        {/* Existing Skills List */}
        {skills.length === 0 ? (
          <p className="font-mono text-xs text-[#6E7A99]">
            Belum ada skill di database. Tambahkan skill pertama di atas.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center justify-between gap-2 border border-[#36415E] bg-[#121520] p-3 font-mono text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#F4F4F6]">
                    {skill.name}
                  </p>
                  <p className="text-[11px] text-[#98A2BD]">
                    {SKILL_CATEGORY_LABELS[skill.category]} •{" "}
                    <span className="text-[#FFB800]">LV.{skill.level}</span>
                  </p>
                </div>
                <form action={deleteSkillAction.bind(null, skill.id)}>
                  <button
                    type="submit"
                    title="Hapus Skill"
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
