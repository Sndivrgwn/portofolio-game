import { ExternalLink } from "lucide-react";
import type { Achievement } from "@/db/schema";
import {
  PixelAchievementBadge,
  PixelCheckerTrim,
  PixelChest,
  PixelCorners,
  PixelStageTag,
  PixelTorch,
  PixelTrophyIcon,
} from "@/components/pixel-ornaments";

export function TrophyRoom({ achievements }: { achievements: Achievement[] }) {
  if (achievements.length === 0) return null;

  return (
    <section
      id="achievements"
      className="relative border-y-4 border-[#36415E] bg-biome-royal-vault overflow-hidden"
    >
      <PixelCheckerTrim />

      {/* Subtle twinkling vault sparkles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-[18%] h-1.5 w-1.5 bg-[#FFB800] animate-pixel-twinkle"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[24%] h-1.5 w-1.5 bg-[#2CE8A2] animate-pixel-twinkle-delayed"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[14%] bottom-[16%] h-1.5 w-1.5 bg-[#FFB800] animate-pixel-twinkle"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <PixelStageTag
              stage="STAGE 03"
              biome="HALL OF FAME // GOLDEN VAULT"
              color="#FFB800"
            />
            <h2 className="mt-3 flex items-center gap-3 font-pixel text-xl text-[#F4F4F6] sm:text-2xl">
              <PixelTrophyIcon className="h-8 w-8 shrink-0" />
              <span>TROPHY ROOM</span>
            </h2>
          </div>

          <div className="flex items-end gap-3">
            <PixelTorch className="hidden h-9 w-5 sm:block" />
            <PixelChest className="h-9 w-11" />
            <span className="border-2 border-[#FFB800]/60 bg-[#FFB800]/10 px-3 py-1.5 font-pixel text-[10px] text-[#FFB800]">
              {achievements.length} UNLOCKED
            </span>
            <PixelTorch className="hidden h-9 w-5 sm:block" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {achievements.map((ach, idx) => (
            <article
              key={ach.id}
              className="relative pixel-box flex flex-col justify-between p-5 transition-transform duration-150 hover:-translate-y-1 hover:border-[#FFB800]"
            >
              {idx < 2 && <PixelCorners color="#FFB800" />}

              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 border-4 border-[#36415E] bg-[#121520] p-2.5">
                      <PixelAchievementBadge
                        icon={ach.icon}
                        className="h-10 w-10"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="border-2 border-[#FFB800] bg-[#FFB800]/15 px-2 py-0.5 font-pixel text-[9px] text-[#FFB800]">
                          {ach.rank}
                        </span>
                        <span className="border border-[#36415E] bg-[#121520] px-2 py-0.5 font-mono text-[11px] text-[#2CE8A2]">
                          {ach.year}
                        </span>
                      </div>
                      <h3 className="mt-2 font-pixel-alt text-base font-bold text-[#F4F4F6]">
                        {ach.title}
                      </h3>
                      <p className="font-mono text-xs text-[#98A2BD]">
                        {ach.event}
                      </p>
                    </div>
                  </div>
                </div>

                {ach.description && (
                  <p className="mt-4 text-sm leading-relaxed text-[#D6DCE8]">
                    {ach.description}
                  </p>
                )}
              </div>

              {ach.proofUrl && (
                <div className="mt-4 border-t-2 border-[#232A3D] pt-3">
                  <a
                    href={ach.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-pixel-alt text-xs text-[#2CE8A2] hover:text-[#FFB800]"
                  >
                    <span>VIEW CERTIFICATE / SUBMISSION</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
      <PixelCheckerTrim />
    </section>
  );
}
