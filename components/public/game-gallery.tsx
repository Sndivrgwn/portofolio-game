"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ExternalLink, Gamepad2 } from "lucide-react";
import type { Game, GameStatus } from "@/db/schema";
import { GAME_STATUS_META } from "@/lib/utils";
import { useRetro } from "@/components/retro-provider";
import { GameCoverFallback } from "@/components/pixel-art-sprites";
import {
  PixelCartridgeIcon,
  PixelCorners,
  PixelQuestionBlock,
  PixelSlime,
  PixelStageTag,
} from "@/components/pixel-ornaments";

const FILTERS: { value: "ALL" | GameStatus; label: string }[] = [
  { value: "ALL", label: "ALL" },
  { value: "RELEASED", label: "RELEASED" },
  { value: "IN_PROGRESS", label: "IN PROGRESS" },
  { value: "GAME_JAM", label: "GAME JAM" },
  { value: "PROTOTYPE", label: "PROTOTYPE" },
];

export function GameGallery({ games }: { games: Game[] }) {
  const [activeFilter, setActiveFilter] = useState<"ALL" | GameStatus>("ALL");
  const { playHover, playClick } = useRetro();

  const filteredGames =
    activeFilter === "ALL"
      ? games
      : games.filter((g) => g.status === activeFilter);

  return (
    <section id="games" className="relative bg-biome-arcade-carpet py-16">
      <div className="mx-auto max-w-6xl px-4">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <PixelStageTag
            stage="STAGE 04"
            biome="ARCADE HALL // PLAYABLE BUILDS"
            color="#FFB800"
          />
          <div className="mt-3 flex items-center gap-3">
            <PixelCartridgeIcon className="h-8 w-8 shrink-0" />
            <h2 className="font-pixel text-xl text-[#F4F4F6] sm:text-2xl">
              SELECT GAME
            </h2>
            <PixelSlime color="#2CE8A2" className="ml-1 hidden h-7 w-9 sm:block" />
            <div className="animate-pixel-idle hidden md:block">
              <PixelQuestionBlock className="h-7 w-7" />
            </div>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter games by status">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setActiveFilter(filter.value);
                }}
                className={`pixel-btn px-3 py-1.5 font-pixel-alt text-xs ${
                  isActive
                    ? "border-[#FFB800] bg-[#FFB800] text-[#121520] hover:text-[#121520]"
                    : "text-[#98A2BD]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredGames.length === 0 ? (
        <div className="pixel-box p-10 text-center">
          <Gamepad2 className="mx-auto mb-3 h-10 w-10 text-[#526288]" />
          <p className="font-pixel text-xs text-[#98A2BD]">
            NO CARTRIDGES FOUND IN THIS SLOT.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => {
            const statusMeta = GAME_STATUS_META[game.status];
            return (
              <article
                key={game.id}
                onMouseEnter={playHover}
                className="group relative pixel-box flex flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-1 hover:border-[#FFB800]"
              >
                {game.isFeatured && <PixelCorners color="#FFB800" />}
                {/* Cartridge Top Grip Bar */}
                <div className="flex items-center justify-between border-b-4 border-[#232A3D] bg-[#141824] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-6 bg-[#36415E]" />
                    <span className="h-1.5 w-3 bg-[#36415E]" />
                  </div>
                  <div className="flex items-center gap-2">
                    {game.isFeatured && (
                      <span
                        className="inline-flex items-center gap-1 font-pixel-alt text-[10px] text-[#FFB800]"
                        title="Featured Game"
                      >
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

                {/* Cover Artwork (Asset-First Neutral Frame) */}
                <Link
                  href={`/games/${game.slug}`}
                  onClick={playClick}
                  className="relative block aspect-video w-full overflow-hidden border-b-4 border-[#232A3D] bg-[#0D1019]"
                >
                  {game.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={game.coverUrl}
                      alt={game.title}
                      className="h-full w-full object-cover pixelated transition-transform duration-150 group-hover:scale-105"
                    />
                  ) : (
                    <GameCoverFallback title={game.title} />
                  )}
                </Link>

                {/* Info */}
                <div className="flex flex-1 flex-col p-4">
                  <Link
                    href={`/games/${game.slug}`}
                    onClick={playClick}
                    className="font-pixel text-xs leading-relaxed text-[#F4F4F6] group-hover:text-[#FFB800]"
                  >
                    {game.title}
                  </Link>

                  <p className="mt-2 line-clamp-2 text-sm text-[#98A2BD]">
                    {game.tagline || "Playable indie game experiment."}
                  </p>

                  {/* Engine + Genre Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {game.engine && (
                      <span className="border border-[#526288] bg-[#121520] px-2 py-0.5 font-mono text-[11px] text-[#2CE8A2]">
                        {game.engine}
                      </span>
                    )}
                    {(game.genres ?? []).slice(0, 3).map((genre) => (
                      <span
                        key={genre}
                        className="border border-[#36415E] bg-[#121520] px-2 py-0.5 font-mono text-[11px] text-[#98A2BD]"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <Link
                      href={`/games/${game.slug}`}
                      onClick={playClick}
                      className="pixel-btn pixel-btn-primary flex-1 px-3 py-2 font-pixel text-[10px]"
                    >
                      INSPECT
                    </Link>
                    {(game.playUrl || game.itchUrl) && (
                      <a
                        href={game.playUrl || game.itchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClick}
                        className="pixel-btn px-3 py-2 font-pixel-alt text-xs"
                        title="Play / Open on itch.io"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      </div>
    </section>
  );
}
