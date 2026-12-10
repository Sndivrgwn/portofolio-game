import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Gamepad2, ScrollText } from "lucide-react";
import { getDevlogBySlug, getSiteConfig } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { RetroProvider } from "@/components/retro-provider";
import { MarkdownView } from "@/components/markdown-view";

export async function generateMetadata({
  params,
}: PageProps<"/devlog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const devlog = await getDevlogBySlug(slug);
  if (!devlog) {
    return { title: "Quest Entry Not Found" };
  }
  return {
    title: `${devlog.title} (${devlog.versionLabel})`,
    description: devlog.excerpt || devlog.title,
    openGraph: {
      title: devlog.title,
      description: devlog.excerpt || devlog.title,
      type: "article",
      images: devlog.coverUrl ? [{ url: devlog.coverUrl }] : undefined,
    },
  };
}

async function DevlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [devlog, siteConfig] = await Promise.all([
    getDevlogBySlug(slug),
    getSiteConfig(),
  ]);

  if (!devlog) {
    notFound();
  }

  return (
    <RetroProvider
      bgmUrl={siteConfig.bgmUrl}
      sfxHoverUrl={siteConfig.sfxHoverUrl}
      sfxClickUrl={siteConfig.sfxClickUrl}
    >
      <div className="min-h-screen bg-[#121520] pb-20">
        {/* Top bar */}
        <div className="border-b-4 border-[#36415E] bg-[#0D1019]">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link
              href="/#devlog"
              className="pixel-btn px-3 py-1.5 font-pixel-alt text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              BACK TO QUEST LOG
            </Link>
            <span className="border-2 border-[#FFB800] bg-[#FFB800]/10 px-2 py-0.5 font-pixel text-[10px] text-[#FFB800]">
              {devlog.versionLabel}
            </span>
          </div>
        </div>

        <article className="mx-auto max-w-4xl px-4 pt-10">
          {/* Meta */}
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-[#98A2BD]">
            <time>{formatDate(devlog.publishedAt ?? devlog.createdAt)}</time>
            {devlog.gameSlug && devlog.gameTitle && (
              <Link
                href={`/games/${devlog.gameSlug}`}
                className="inline-flex items-center gap-1.5 border border-[#2CE8A2]/50 bg-[#2CE8A2]/10 px-2.5 py-0.5 text-[#2CE8A2] hover:bg-[#2CE8A2]/20"
              >
                <Gamepad2 className="h-3.5 w-3.5" />
                GAME: {devlog.gameTitle}
              </Link>
            )}
          </div>

          <h1 className="font-pixel text-lg leading-relaxed text-[#F4F4F6] sm:text-2xl">
            {devlog.title}
          </h1>

          {devlog.excerpt && (
            <p className="mt-4 text-base leading-relaxed text-[#98A2BD]">
              {devlog.excerpt}
            </p>
          )}

          {devlog.coverUrl && (
            <div className="pixel-box mt-6 aspect-video overflow-hidden bg-[#0D1019]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={devlog.coverUrl}
                alt={devlog.title}
                className="h-full w-full object-cover pixelated"
              />
            </div>
          )}

          <div className="pixel-box mt-8 p-6 sm:p-8">
            <MarkdownView content={devlog.contentMd} />
          </div>
        </article>
      </div>
    </RetroProvider>
  );
}

export default function DevlogDetailPage({
  params,
}: PageProps<"/devlog/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#121520]">
          <div className="pixel-box flex items-center gap-3 px-6 py-4 font-pixel text-xs text-[#2CE8A2]">
            <ScrollText className="h-4 w-4 animate-pulse" />
            LOADING QUEST ENTRY...
          </div>
        </div>
      }
    >
      <DevlogDetailContent params={params} />
    </Suspense>
  );
}
