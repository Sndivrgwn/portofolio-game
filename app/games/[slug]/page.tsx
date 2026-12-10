import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Play,
  Download,
  ExternalLink,
  Code2,
  Gamepad2,
  Wrench,
  Keyboard,
  ScrollText,
} from "lucide-react";
import {
  getDevlogsByGameId,
  getGameBySlug,
  getSiteConfig,
} from "@/lib/data";
import { formatDate, GAME_STATUS_META } from "@/lib/utils";
import { RetroProvider } from "@/components/retro-provider";
import { MarkdownView } from "@/components/markdown-view";
import { GameMediaViewer } from "@/components/public/game-media-viewer";

export async function generateMetadata({
  params,
}: PageProps<"/games/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGameBySlug(slug);
  if (!game) {
    return { title: "Game Not Found" };
  }
  return {
    title: game.title,
    description: game.tagline || `Play ${game.title}`,
    openGraph: {
      title: game.title,
      description: game.tagline || `Play ${game.title}`,
      type: "article",
      images: game.coverUrl ? [{ url: game.coverUrl }] : undefined,
    },
  };
}

async function GameDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [game, siteConfig] = await Promise.all([
    getGameBySlug(slug),
    getSiteConfig(),
  ]);

  if (!game) {
    notFound();
  }

  const relatedDevlogs = await getDevlogsByGameId(game.id);
  const statusMeta = GAME_STATUS_META[game.status];

  return (
    <RetroProvider
      bgmUrl={siteConfig.bgmUrl}
      sfxHoverUrl={siteConfig.sfxHoverUrl}
      sfxClickUrl={siteConfig.sfxClickUrl}
    >
      <div className="min-h-screen bg-[#121520] pb-20">
        {/* Top bar */}
        <div className="border-b-4 border-[#36415E] bg-[#0D1019]">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link
              href="/#games"
              className="pixel-btn px-3 py-1.5 font-pixel-alt text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              BACK TO GALLERY
            </Link>
            <span
              className={`border px-2 py-0.5 font-pixel-alt text-xs ${statusMeta.badgeBg}`}
            >
              {statusMeta.label}
            </span>
          </div>
        </div>

        <main className="mx-auto max-w-5xl px-4 pt-10">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-pixel text-xl leading-relaxed text-[#F4F4F6] sm:text-3xl">
              {game.title}
            </h1>
            {game.tagline && (
              <p className="mt-3 text-base text-[#98A2BD] sm:text-lg">
                {game.tagline}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Media & Synopsis */}
            <div className="space-y-8 lg:col-span-8">
              <GameMediaViewer
                title={game.title}
                coverUrl={game.coverUrl}
                galleryUrls={game.galleryUrls ?? []}
              />

              {/* Synopsis */}
              <section className="pixel-box p-6">
                <h2 className="mb-4 font-pixel text-xs text-[#FFB800]">
                  ABOUT THIS CARTRIDGE
                </h2>
                <MarkdownView
                  content={
                    game.description || "Belum ada deskripsi lengkap untuk game ini."
                  }
                />
              </section>

              {/* Related Quest Logs */}
              {relatedDevlogs.length > 0 && (
                <section className="pixel-box p-6">
                  <h2 className="mb-4 flex items-center gap-2 font-pixel text-xs text-[#2CE8A2]">
                    <ScrollText className="h-4 w-4" />
                    RELATED QUEST LOGS
                  </h2>
                  <div className="space-y-3">
                    {relatedDevlogs.map((log) => (
                      <Link
                        key={log.id}
                        href={`/devlog/${log.slug}`}
                        className="block border-2 border-[#36415E] bg-[#121520] p-4 transition-colors hover:border-[#2CE8A2]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-pixel text-[10px] text-[#FFB800]">
                            {log.versionLabel}
                          </span>
                          <span className="font-mono text-xs text-[#98A2BD]">
                            {formatDate(log.publishedAt ?? log.createdAt)}
                          </span>
                        </div>
                        <p className="mt-2 font-pixel-alt text-sm text-[#F4F4F6]">
                          {log.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Column: Actions, Specs, Controls */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Action Buttons */}
              <div className="pixel-box-amber p-5 space-y-3">
                <h2 className="font-pixel text-xs text-[#FFB800]">
                  PLAY / DOWNLOAD
                </h2>

                {game.playUrl && (
                  <a
                    href={game.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn pixel-btn-primary w-full px-4 py-3 font-pixel text-[10px]"
                  >
                    <Play className="h-4 w-4" />
                    PLAY IN BROWSER
                  </a>
                )}

                {game.downloadUrl && (
                  <a
                    href={game.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn pixel-btn-mint w-full px-4 py-3 font-pixel text-[10px]"
                  >
                    <Download className="h-4 w-4" />
                    DOWNLOAD BUILD
                  </a>
                )}

                {game.itchUrl && (
                  <a
                    href={game.itchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn w-full px-4 py-2.5 font-pixel-alt text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    OPEN ON ITCH.IO
                  </a>
                )}

                {game.githubUrl && (
                  <a
                    href={game.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn w-full px-4 py-2.5 font-pixel-alt text-xs"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    SOURCE CODE
                  </a>
                )}

                {!game.playUrl &&
                  !game.downloadUrl &&
                  !game.itchUrl &&
                  !game.githubUrl && (
                    <p className="font-mono text-xs text-[#98A2BD]">
                      Build playable belum dipublikasikan. Pantau terus Quest Log!
                    </p>
                  )}
              </div>

              {/* Specs */}
              <div className="pixel-box p-5 space-y-4">
                <h2 className="flex items-center gap-2 font-pixel text-xs text-[#2CE8A2]">
                  <Wrench className="h-3.5 w-3.5" />
                  CARTRIDGE SPECS
                </h2>

                <dl className="space-y-3 font-mono text-xs">
                  {game.engine && (
                    <div>
                      <dt className="text-[#98A2BD]">ENGINE</dt>
                      <dd className="mt-1 text-[#F4F4F6]">{game.engine}</dd>
                    </div>
                  )}

                  {game.releasedAt && (
                    <div>
                      <dt className="text-[#98A2BD]">RELEASE DATE</dt>
                      <dd className="mt-1 text-[#F4F4F6]">
                        {formatDate(game.releasedAt)}
                      </dd>
                    </div>
                  )}

                  {(game.tools ?? []).length > 0 && (
                    <div>
                      <dt className="text-[#98A2BD]">TOOLS</dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {game.tools.map((tool) => (
                          <span
                            key={tool}
                            className="border border-[#36415E] bg-[#121520] px-2 py-0.5 text-[#D6DCE8]"
                          >
                            {tool}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}

                  {(game.genres ?? []).length > 0 && (
                    <div>
                      <dt className="text-[#98A2BD]">GENRES</dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {game.genres.map((genre) => (
                          <span
                            key={genre}
                            className="border border-[#526288] bg-[#121520] px-2 py-0.5 text-[#FFB800]"
                          >
                            {genre}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Controls */}
              {game.controls && (
                <div className="pixel-box p-5">
                  <h2 className="mb-3 flex items-center gap-2 font-pixel text-xs text-[#FFB800]">
                    <Keyboard className="h-3.5 w-3.5" />
                    CONTROLS
                  </h2>
                  <pre className="whitespace-pre-wrap border-2 border-[#232A3D] bg-[#121520] p-3 font-mono text-xs leading-relaxed text-[#D6DCE8]">
                    {game.controls}
                  </pre>
                </div>
              )}
            </aside>
          </div>
        </main>
      </div>
    </RetroProvider>
  );
}

export default function GameDetailPage({ params }: PageProps<"/games/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#121520]">
          <div className="pixel-box flex items-center gap-3 px-6 py-4 font-pixel text-xs text-[#FFB800]">
            <Gamepad2 className="h-4 w-4 animate-pulse" />
            LOADING CARTRIDGE...
          </div>
        </div>
      }
    >
      <GameDetailContent params={params} />
    </Suspense>
  );
}
