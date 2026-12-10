"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import type { Devlog, Game } from "@/db/schema";
import { saveDevlogAction, type ActionState } from "@/app/admin/actions";
import { slugify } from "@/lib/utils";
import { MarkdownView } from "@/components/markdown-view";
import { MediaInput } from "@/components/admin/media-input";

const initialState: ActionState = {};

export function DevlogForm({
  devlog,
  games,
}: {
  devlog?: Devlog | null;
  games: Game[];
}) {
  const [state, formAction, pending] = useActionState(
    saveDevlogAction,
    initialState
  );

  const [title, setTitle] = useState(devlog?.title ?? "");
  const [slug, setSlug] = useState(devlog?.slug ?? "");
  const [versionLabel, setVersionLabel] = useState(
    devlog?.versionLabel ?? "Devlog #01"
  );
  const [coverUrl, setCoverUrl] = useState(devlog?.coverUrl ?? "");
  const [contentMd, setContentMd] = useState(
    devlog?.contentMd ?? "## Apa yang Baru?\n\nTulis catatan pengembanganmu di sini..."
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/devlogs"
          className="border-2 border-[#36415E] bg-[#1A1F2E] p-2 text-[#98A2BD] hover:border-[#2CE8A2] hover:text-[#2CE8A2]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="font-pixel text-sm text-[#2CE8A2]">
            {devlog ? "EDIT QUEST ENTRY" : "NEW QUEST ENTRY"}
          </h1>
          <p className="mt-1 font-mono text-xs text-[#98A2BD]">
            Markdown editor dengan live preview dan sanitasi otomatis.
          </p>
        </div>
      </div>

      {state.error && (
        <div className="border-2 border-[#FF6B9D] bg-[#FF6B9D]/10 px-4 py-3 font-mono text-xs text-[#FF6B9D]">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-6">
        {devlog?.id && <input type="hidden" name="id" value={devlog.id} />}

        {/* Top Meta Fields */}
        <div className="grid grid-cols-1 gap-4 border-2 border-[#36415E] bg-[#1A1F2E] p-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Judul Devlog *
            </label>
            <input
              name="title"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!devlog) setSlug(slugify(e.target.value));
              }}
              placeholder="Merancang Sistem Dialog RPG"
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Slug URL
            </label>
            <input
              name="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="merancang-sistem-dialog-rpg"
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Label Versi / Nomor
            </label>
            <input
              name="versionLabel"
              value={versionLabel}
              onChange={(e) => setVersionLabel(e.target.value)}
              placeholder="Devlog #04 atau v1.2"
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Tautkan ke Game
              </label>
              <select
                name="gameId"
                defaultValue={devlog?.gameId ?? ""}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
              >
                <option value="">(General / Tanpa Game)</option>
                {games.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Status
              </label>
              <select
                name="status"
                defaultValue={devlog?.status ?? "DRAFT"}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Ringkasan Singkat (Excerpt &amp; SEO)
            </label>
            <input
              name="excerpt"
              defaultValue={devlog?.excerpt ?? ""}
              placeholder="Ringkasan 1-2 kalimat untuk daftar Quest Log..."
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <MediaInput
              name="coverUrl"
              label="Cover Image Opsional (Vercel Blob / URL)"
              value={coverUrl}
              onChange={setCoverUrl}
              folder="devlogs"
            />
          </div>
        </div>

        {/* Split Markdown Editor + Live Preview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-4">
            <label className="mb-2 block font-mono text-xs font-semibold uppercase text-[#FFB800]">
              MARKDOWN SOURCE *
            </label>
            <textarea
              name="contentMd"
              required
              rows={18}
              value={contentMd}
              onChange={(e) => setContentMd(e.target.value)}
              className="w-full border-2 border-[#36415E] bg-[#121520] p-3 font-mono text-xs leading-relaxed text-[#F4F4F6] focus:border-[#2CE8A2] focus:outline-none"
            />
          </div>

          <div className="border-2 border-[#36415E] bg-[#1A1F2E] p-4">
            <p className="mb-2 font-mono text-xs font-semibold uppercase text-[#2CE8A2]">
              LIVE PREVIEW
            </p>
            <div className="max-h-[460px] overflow-y-auto border-2 border-[#232A3D] bg-[#121520] p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="border border-[#FFB800] bg-[#FFB800]/10 px-2 py-0.5 font-pixel text-[9px] text-[#FFB800]">
                  {versionLabel || "DEVLOG"}
                </span>
              </div>
              <h2 className="mb-4 font-pixel text-sm text-[#F4F4F6]">
                {title || "Untitled Quest Entry"}
              </h2>
              <MarkdownView content={contentMd} />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href="/admin/devlogs"
            className="border-2 border-[#36415E] px-4 py-2 font-mono text-xs text-[#98A2BD] hover:text-[#F4F4F6]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 border-2 border-[#2CE8A2] bg-[#2CE8A2] px-5 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#4EF0B4] disabled:opacity-50"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {pending ? "SAVING..." : "SAVE QUEST ENTRY"}
          </button>
        </div>
      </form>
    </div>
  );
}
