"use client";

import Link from "next/link";
import { ScrollText, ArrowRight, Gamepad2 } from "lucide-react";
import type { DevlogWithGame } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { useRetro } from "@/components/retro-provider";
import {
  PixelBrickStrip,
  PixelScrollSprite,
  PixelStageTag,
  PixelTorch,
} from "@/components/pixel-ornaments";

export function QuestLogSection({ devlogs }: { devlogs: DevlogWithGame[] }) {
  const { playHover, playClick } = useRetro();

  return (
    <section id="devlog" className="relative bg-biome-tavern-wood">
      <PixelBrickStrip accent="#36415E" />

      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <PixelStageTag
              stage="STAGE 05"
              biome="TAVERN QUEST BOARD"
              color="#2CE8A2"
            />
            <h2 className="mt-3 flex items-center gap-3 font-pixel text-xl text-[#F4F4F6] sm:text-2xl">
              <PixelScrollSprite className="h-8 w-8 shrink-0" />
              <span>DEVLOG &amp; PATCH NOTES</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <PixelTorch className="hidden h-9 w-5 sm:block" />
            <span className="border-2 border-[#36415E] bg-[#121520] px-3 py-1.5 font-mono text-xs text-[#98A2BD]">
              <strong className="text-[#2CE8A2]">{devlogs.length}</strong> QUESTS
              RECORDED
            </span>
          </div>
        </div>

      {devlogs.length === 0 ? (
        <div className="pixel-box p-10 text-center">
          <ScrollText className="mx-auto mb-3 h-10 w-10 text-[#526288]" />
          <p className="font-pixel text-xs text-[#98A2BD]">
            QUEST LOG IS CURRENTLY EMPTY.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {devlogs.map((entry) => (
            <Link
              key={entry.id}
              href={`/devlog/${entry.slug}`}
              onMouseEnter={playHover}
              onClick={playClick}
              className="group relative pixel-box block p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#2CE8A2]"
            >
              {/* Tavern board pixel nails */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2 top-2 h-1.5 w-1.5 bg-[#FFB800]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 h-1.5 w-1.5 bg-[#FFB800]"
              />
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border-2 border-[#FFB800] bg-[#FFB800]/10 px-2 py-0.5 font-pixel text-[10px] text-[#FFB800]">
                    {entry.versionLabel || "DEVLOG"}
                  </span>
                  {entry.gameTitle && (
                    <span className="inline-flex items-center gap-1 border border-[#36415E] bg-[#121520] px-2 py-0.5 font-mono text-xs text-[#2CE8A2]">
                      <Gamepad2 className="h-3 w-3" />
                      {entry.gameTitle}
                    </span>
                  )}
                </div>
                <time className="font-mono text-xs text-[#98A2BD]">
                  {formatDate(entry.publishedAt ?? entry.createdAt)}
                </time>
              </div>

              <h3 className="mt-3 font-pixel-alt text-lg font-bold text-[#F4F4F6] group-hover:text-[#2CE8A2]">
                {entry.title}
              </h3>

              {entry.excerpt && (
                <p className="mt-2 text-sm leading-relaxed text-[#98A2BD]">
                  {entry.excerpt}
                </p>
              )}

              <div className="mt-4 inline-flex items-center gap-2 font-pixel-alt text-xs text-[#FFB800] group-hover:text-[#2CE8A2]">
                <span>READ QUEST ENTRY</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
      </div>
    </section>
  );
}
