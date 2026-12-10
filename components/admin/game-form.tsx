"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Star } from "lucide-react";
import type { Game, GameStatus } from "@/db/schema";
import { saveGameAction, type ActionState } from "@/app/admin/actions";
import { GAME_STATUS_META, parseCommaList, slugify } from "@/lib/utils";
import { MediaInput } from "@/components/admin/media-input";
import { GameCoverFallback } from "@/components/pixel-art-sprites";

const initialState: ActionState = {};

export function GameForm({ game }: { game?: Game | null }) {
  const [state, formAction, pending] = useActionState(
    saveGameAction,
    initialState
  );

  const [title, setTitle] = useState(game?.title ?? "");
  const [slug, setSlug] = useState(game?.slug ?? "");
  const [tagline, setTagline] = useState(game?.tagline ?? "");
  const [coverUrl, setCoverUrl] = useState(game?.coverUrl ?? "");
  const [engine, setEngine] = useState(game?.engine ?? "");
  const [genresRaw, setGenresRaw] = useState((game?.genres ?? []).join(", "));
  const [status, setStatus] = useState<GameStatus>(
    game?.status ?? "IN_PROGRESS"
  );
  const [isFeatured, setIsFeatured] = useState(game?.isFeatured ?? false);
  const [galleryUrls, setGalleryUrls] = useState(
    (game?.galleryUrls ?? []).join("\n")
  );
  const [galleryAddUrl, setGalleryAddUrl] = useState("");

  const previewGenres = parseCommaList(genresRaw);
  const statusMeta = GAME_STATUS_META[status];

  function handleAppendGallery(url: string) {
    setGalleryAddUrl("");
    if (!url) return;
    setGalleryUrls((prev) => (prev.trim() ? `${prev.trim()}\n${url}` : url));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/games"
            className="border-2 border-[#36415E] bg-[#1A1F2E] p-2 text-[#98A2BD] hover:border-[#FFB800] hover:text-[#FFB800]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-pixel text-sm text-[#FFB800]">
              {game ? "EDIT CARTRIDGE" : "NEW CARTRIDGE"}
            </h1>
            <p className="mt-1 font-mono text-xs text-[#98A2BD]">
              Perubahan langsung tayang di halaman publik setelah disimpan.
            </p>
          </div>
        </div>
      </div>

      {state.error && (
        <div className="border-2 border-[#FF6B9D] bg-[#FF6B9D]/10 px-4 py-3 font-mono text-xs text-[#FF6B9D]">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Form */}
        <form
          action={formAction}
          className="space-y-5 border-2 border-[#36415E] bg-[#1A1F2E] p-5 xl:col-span-8"
        >
          {game?.id && <input type="hidden" name="id" value={game.id} />}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Judul Game *
              </label>
              <input
                name="title"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!game) setSlug(slugify(e.target.value));
                }}
                placeholder="CHRONO DRIFT 199X"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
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
                placeholder="chrono-drift-199x"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Tagline Singkat (untuk kartu galeri &amp; SEO)
            </label>
            <input
              name="tagline"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Action platformer dengan mekanik rewind waktu 3 detik."
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Status Rilis
              </label>
              <select
                name="status"
                value={status}
                onChange={(e) => setStatus(e.target.value as GameStatus)}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              >
                <option value="RELEASED">Released</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="GAME_JAM">Game Jam</option>
                <option value="PROTOTYPE">Prototype</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Game Engine
              </label>
              <input
                name="engine"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                placeholder="Godot 4 / Unity / PICO-8"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Urutan Tampil
              </label>
              <input
                name="sortOrder"
                type="number"
                defaultValue={game?.sortOrder ?? 0}
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          {/* Cover Upload / URL */}
          <MediaInput
            name="coverUrl"
            label="Cover Pixel Art (Vercel Blob / URL)"
            value={coverUrl}
            onChange={setCoverUrl}
            folder="games"
            helperText="Format: .png, .gif, .webp (maks 10MB). Bisa upload ke Vercel Blob atau tempel URL langsung."
          />

          {/* Gallery URLs + Quick Uploader */}
          <div className="space-y-2 border border-[#232A3D] bg-[#141824] p-3">
            <MediaInput
              name="_galleryUploader"
              label="Tambah Screenshot / GIF ke Galeri"
              value={galleryAddUrl}
              onChange={handleAppendGallery}
              folder="games-gallery"
              placeholder="Upload file atau tempel URL untuk ditambahkan ke daftar di bawah"
            />
            <label className="block font-mono text-[11px] uppercase text-[#98A2BD]">
              Daftar URL Galeri (1 URL per baris)
            </label>
            <textarea
              name="galleryUrls"
              rows={3}
              value={galleryUrls}
              onChange={(e) => setGalleryUrls(e.target.value)}
              placeholder="https://.../screenshot-1.png&#10;https://.../gameplay.gif"
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Genre Tags (pisahkan koma)
              </label>
              <input
                name="genres"
                value={genresRaw}
                onChange={(e) => setGenresRaw(e.target.value)}
                placeholder="Platformer, Action, Pixel Art"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Tools Digunakan (pisahkan koma)
              </label>
              <input
                name="tools"
                defaultValue={(game?.tools ?? []).join(", ")}
                placeholder="Aseprite, LDtk, FamiStudio"
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Deskripsi Lengkap (Markdown)
            </label>
            <textarea
              name="description"
              rows={6}
              defaultValue={game?.description ?? ""}
              placeholder="Ceritakan sinopsis, mekanik utama, dan fitur game..."
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
              Kontrol Permainan
            </label>
            <textarea
              name="controls"
              rows={3}
              defaultValue={game?.controls ?? ""}
              placeholder="WASD: Move&#10;Space: Jump&#10;X: Dash"
              className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
            />
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Play in Browser / WebGL URL
              </label>
              <input
                name="playUrl"
                type="url"
                defaultValue={game?.playUrl ?? ""}
                placeholder="https://..."
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Download Build URL
              </label>
              <input
                name="downloadUrl"
                type="url"
                defaultValue={game?.downloadUrl ?? ""}
                placeholder="https://..."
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
                defaultValue={game?.itchUrl ?? ""}
                placeholder="https://username.itch.io/game"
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
                defaultValue={game?.githubUrl ?? ""}
                placeholder="https://github.com/..."
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]">
                Tanggal Rilis (Opsional)
              </label>
              <input
                name="releasedAt"
                type="date"
                defaultValue={
                  game?.releasedAt
                    ? new Date(game.releasedAt).toISOString().slice(0, 10)
                    : ""
                }
                className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2 font-mono text-xs text-[#F4F4F6] focus:border-[#FFB800] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-5">
              <label className="flex items-center gap-2 font-mono text-xs text-[#F4F4F6] cursor-pointer">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#FFB800]"
                />
                Pin as Featured
              </label>

              <label className="flex items-center gap-2 font-mono text-xs text-[#F4F4F6] cursor-pointer">
                <input
                  type="checkbox"
                  name="isPublished"
                  defaultChecked={game?.isPublished ?? true}
                  className="h-4 w-4 accent-[#2CE8A2]"
                />
                Published
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t-2 border-[#232A3D] pt-4">
            <Link
              href="/admin/games"
              className="border-2 border-[#36415E] px-4 py-2 font-mono text-xs text-[#98A2BD] hover:text-[#F4F4F6]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-2 border-2 border-[#FFB800] bg-[#FFB800] px-5 py-2 font-mono text-xs font-bold text-[#121520] hover:bg-[#FFC933] disabled:opacity-50"
            >
              {pending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {pending ? "SAVING..." : "SAVE CARTRIDGE"}
            </button>
          </div>
        </form>

        {/* Live Preview Card */}
        <aside className="xl:col-span-4">
          <div className="sticky top-6 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase text-[#2CE8A2]">
              LIVE PREVIEW CARTRIDGE
            </p>
            <div className="pixel-box overflow-hidden">
              <div className="flex items-center justify-between border-b-4 border-[#232A3D] bg-[#141824] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-6 bg-[#36415E]" />
                  <span className="h-1.5 w-3 bg-[#36415E]" />
                </div>
                <div className="flex items-center gap-2">
                  {isFeatured && (
                    <span className="inline-flex items-center gap-1 font-pixel-alt text-[10px] text-[#FFB800]">
                      <Star className="h-3 w-3 fill-[#FFB800]" />
                      FEATURED
                    </span>
                  )}
                  <span
                    className={`border px-1.5 py-0.5 font-pixel-alt text-[10px] ${statusMeta.badgeBg}`}
                  >
                    {statusMeta.label}
                  </span>
                </div>
              </div>

              <div className="aspect-video w-full border-b-4 border-[#232A3D] bg-[#0D1019]">
                {coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverUrl}
                    alt="Cover preview"
                    className="h-full w-full object-cover pixelated"
                  />
                ) : (
                  <GameCoverFallback title={title || "UNTITLED GAME"} />
                )}
              </div>

              <div className="p-4">
                <p className="font-pixel text-xs text-[#F4F4F6]">
                  {title || "UNTITLED GAME"}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-[#98A2BD]">
                  {tagline || "Tagline singkat game akan tampil di sini."}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {engine && (
                    <span className="border border-[#526288] bg-[#121520] px-2 py-0.5 font-mono text-[11px] text-[#2CE8A2]">
                      {engine}
                    </span>
                  )}
                  {previewGenres.slice(0, 3).map((g) => (
                    <span
                      key={g}
                      className="border border-[#36415E] bg-[#121520] px-2 py-0.5 font-mono text-[11px] text-[#98A2BD]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
