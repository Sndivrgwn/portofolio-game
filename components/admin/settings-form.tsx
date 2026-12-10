"use client";

import { useActionState, useState } from "react";
import { Save, Loader2, Wrench } from "lucide-react";
import type { SiteConfig } from "@/db/schema";
import { saveSiteConfigAction, type ActionState } from "@/app/admin/actions";
import { MediaInput } from "@/components/admin/media-input";

const initialState: ActionState = {};

export function SettingsForm({ config }: { config: SiteConfig }) {
  const [state, formAction, pending] = useActionState(
    saveSiteConfigAction,
    initialState
  );

  const [bgmUrl, setBgmUrl] = useState(config.bgmUrl);
  const [sfxHoverUrl, setSfxHoverUrl] = useState(config.sfxHoverUrl);
  const [sfxClickUrl, setSfxClickUrl] = useState(config.sfxClickUrl);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-pixel text-sm text-[#FFB800] sm:text-base">
          SITE &amp; SOCIAL CONFIG
        </h1>
        <p className="mt-1 font-mono text-xs text-[#98A2BD]">
          Atur teks Start Screen, audio retro opsional, tautan sosial, dan mode
          Maintenance.
        </p>
      </div>

      {state.error && (
        <div className="border-2 border-[#FF6B9D] bg-[#FF6B9D]/10 px-4 py-3 font-mono text-xs text-[#FF6B9D]">
          {state.error}
        </div>
      )}
      {state.ok && state.message && (
        <div className="border-2 border-[#2CE8A2] bg-[#2CE8A2]/10 px-4 py-3 font-mono text-xs text-[#2CE8A2]">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-6">
        {/* Start Screen & Metadata */}
        <section className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5">
          <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#F4F4F6]">
            START SCREEN &amp; SEO
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Site Title (Tab &amp; OpenGraph) *
              </label>
              <input
                name="siteTitle"
                required
                defaultValue={config.siteTitle}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Start Screen Heading *
              </label>
              <input
                name="startScreenHeading"
                required
                defaultValue={config.startScreenHeading}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Start Screen Subtitle
            </label>
            <textarea
              name="startScreenSubtitle"
              rows={2}
              defaultValue={config.startScreenSubtitle}
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>
        </section>

        {/* Retro Audio & Display */}
        <section className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5">
          <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#2CE8A2]">
            RETRO AUDIO &amp; DISPLAY (OPSIONAL)
          </h2>
          <p className="font-mono text-xs text-[#98A2BD]">
            Atur default BGM, SFX, dan efek layar CRT di halaman publik. Jika
            audio dikosongkan, tombol SFX akan menggunakan suara synth 8-bit
            bawaan (Web Audio API).
          </p>

          <div className="grid grid-cols-1 gap-3 border-2 border-[#232A3D] bg-[#121520] p-4 sm:grid-cols-3">
            <label className="flex cursor-pointer items-start gap-2.5 font-mono text-xs text-[#F4F4F6]">
              <input
                type="checkbox"
                name="bgmDefaultOn"
                defaultChecked={config.bgmDefaultOn}
                className="mt-0.5 h-4 w-4 accent-[#2CE8A2]"
              />
              <span>
                <span className="block font-semibold text-[#2CE8A2]">
                  Default BGM Menyala (ON)
                </span>
                <span className="mt-0.5 block text-[11px] text-[#98A2BD]">
                  BGM aktif otomatis saat pengunjung masuk (jika diblokir
                  browser, mulai di klik pertama).
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 font-mono text-xs text-[#F4F4F6]">
              <input
                type="checkbox"
                name="sfxDefaultOn"
                defaultChecked={config.sfxDefaultOn}
                className="mt-0.5 h-4 w-4 accent-[#FFB800]"
              />
              <span>
                <span className="block font-semibold text-[#FFB800]">
                  Default SFX Menyala (ON)
                </span>
                <span className="mt-0.5 block text-[11px] text-[#98A2BD]">
                  Efek suara hover &amp; klik 8-bit aktif secara default di
                  halaman publik.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 font-mono text-xs text-[#F4F4F6]">
              <input
                type="checkbox"
                name="crtDefaultOn"
                defaultChecked={config.crtDefaultOn}
                className="mt-0.5 h-4 w-4 accent-[#2CE8A2]"
              />
              <span>
                <span className="block font-semibold text-[#2CE8A2]">
                  Default CRT Menyala (ON)
                </span>
                <span className="mt-0.5 block text-[11px] text-[#98A2BD]">
                  Efek scanline monitor CRT retro aktif secara default di
                  halaman publik (pengunjung tetap bisa mematikan).
                </span>
              </span>
            </label>
          </div>

          <MediaInput
            name="bgmUrl"
            label="Background Music (.mp3 / .ogg)"
            value={bgmUrl}
            onChange={setBgmUrl}
            kind="audio"
            folder="audio"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <MediaInput
              name="sfxHoverUrl"
              label="Custom SFX Hover (.mp3 / .ogg)"
              value={sfxHoverUrl}
              onChange={setSfxHoverUrl}
              kind="audio"
              folder="audio"
            />
            <MediaInput
              name="sfxClickUrl"
              label="Custom SFX Click (.mp3 / .ogg)"
              value={sfxClickUrl}
              onChange={setSfxClickUrl}
              kind="audio"
              folder="audio"
            />
          </div>
        </section>

        {/* Social Links */}
        <section className="space-y-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5">
          <h2 className="border-b-2 border-[#232A3D] pb-2 font-pixel text-xs text-[#F4F4F6]">
            SOCIAL &amp; CONTACT LINKS
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Contact Email
              </label>
              <input
                name="contactEmail"
                type="email"
                defaultValue={config.contactEmail}
                placeholder="hello@example.com"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                itch.io URL
              </label>
              <input
                name="itchUrl"
                type="url"
                defaultValue={config.itchUrl}
                placeholder="https://username.itch.io"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                GitHub URL
              </label>
              <input
                name="githubUrl"
                type="url"
                defaultValue={config.githubUrl}
                placeholder="https://github.com/username"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                LinkedIn URL
              </label>
              <input
                name="linkedinUrl"
                type="url"
                defaultValue={config.linkedinUrl}
                placeholder="https://linkedin.com/in/username"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                X / Twitter URL
              </label>
              <input
                name="twitterUrl"
                type="url"
                defaultValue={config.twitterUrl}
                placeholder="https://x.com/username"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Maintenance Mode */}
        <section className="space-y-4 border-2 border-[#FFB800]/50 bg-[#1A1F2E] p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#FFB800]" />
              <h2 className="font-pixel text-xs text-[#FFB800]">
                MAINTENANCE MODE
              </h2>
            </div>

            <label className="flex items-center gap-2 font-mono text-xs text-[#F4F4F6] cursor-pointer">
              <input
                type="checkbox"
                name="maintenanceMode"
                defaultChecked={config.maintenanceMode}
                className="h-4 w-4 accent-[#FFB800]"
              />
              Aktifkan Mode Maintenance
            </label>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Pesan Maintenance
            </label>
            <input
              name="maintenanceMessage"
              defaultValue={config.maintenanceMessage}
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 border-2 border-[#FFB800] bg-[#FFB800] px-6 py-2.5 font-mono text-xs font-bold text-[#121520] hover:bg-[#FFC933] disabled:opacity-50"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {pending ? "SAVING..." : "SAVE SITE CONFIG"}
          </button>
        </div>
      </form>
    </div>
  );
}
