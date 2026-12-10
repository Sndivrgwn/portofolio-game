import type { CharacterProfile, Skill, SkillCategory } from "@/db/schema";
import { SKILL_CATEGORY_LABELS } from "@/lib/utils";
import { MarkdownView } from "@/components/markdown-view";
import { PixelAvatarFallback } from "@/components/pixel-art-sprites";
import {
  PixelBrickStrip,
  PixelCorners,
  PixelHeartIcon,
  PixelPotion,
  PixelStageTag,
  PixelSwordIcon,
  PixelTorch,
} from "@/components/pixel-ornaments";
import { MapPin, Sparkles } from "lucide-react";

const CATEGORY_ORDER: SkillCategory[] = [
  "ENGINE",
  "LANGUAGE",
  "ART_AUDIO",
  "TOOL",
];

function PixelStatBar({ level }: { level: number }) {
  const clamped = Math.max(1, Math.min(99, level));
  const filledSegments = Math.round((clamped / 100) * 10);

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Level ${clamped} of 99`}
    >
      {Array.from({ length: 10 }).map((_, idx) => {
        const isFilled = idx < filledSegments;
        return (
          <span
            key={idx}
            className={`h-3 flex-1 border border-[#121520] ${
              isFilled
                ? clamped >= 85
                  ? "bg-[#2CE8A2]"
                  : "bg-[#FFB800]"
                : "bg-[#232A3D]"
            }`}
          />
        );
      })}
    </div>
  );
}

export function CharacterSheet({
  character,
  skills,
  gameCount,
  achievementCount,
}: {
  character: CharacterProfile;
  skills: Skill[];
  gameCount: number;
  achievementCount: number;
}) {
  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    label: SKILL_CATEGORY_LABELS[cat],
    items: skills.filter((s) => s.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <section
      id="character"
      className="relative bg-biome-dungeon-brick pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <PixelStageTag
              stage="STAGE 01"
              biome="WHO AM I // GUILD HALL"
              color="#2CE8A2"
            />
            <h2 className="mt-3 flex items-center gap-3 font-pixel text-xl text-[#F4F4F6] sm:text-2xl">
              <PixelSwordIcon className="h-7 w-7 shrink-0" />
              <span>PLAYER STATUS &amp; SKILL TREE</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <PixelTorch className="hidden h-9 w-5 sm:block" />
            <div className="border-2 border-[#36415E] bg-[#121520] px-3 py-1.5 font-mono text-xs text-[#98A2BD]">
              CLASS: <strong className="text-[#FFB800]">{character.classTitle}</strong>
            </div>
            <PixelTorch className="hidden h-9 w-5 sm:block" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Character Profile Card */}
          <div className="relative pixel-box p-6 lg:col-span-5">
            <PixelCorners color="#FFB800" />

            <div className="flex items-start gap-4 border-b-4 border-[#232A3D] pb-5">
              <div className="shrink-0 border-4 border-[#36415E] bg-[#121520] p-2">
                {character.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={character.avatarUrl}
                    alt={character.displayName}
                    className="h-20 w-20 object-contain pixelated"
                  />
                ) : (
                  <PixelAvatarFallback className="h-20 w-20" />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-block border border-[#FFB800] bg-[#FFB800]/10 px-2 py-0.5 font-pixel text-[10px] text-[#FFB800]">
                    LV.{character.level}
                  </span>
                  <div className="flex items-center gap-0.5">
                    <PixelHeartIcon className="h-3.5 w-3.5" />
                    <PixelHeartIcon className="h-3.5 w-3.5" />
                    <PixelHeartIcon className="h-3.5 w-3.5" />
                  </div>
                </div>
                <h3 className="mt-2 font-pixel text-sm text-[#F4F4F6]">
                  {character.displayName}
                </h3>
                <p className="mt-1 font-pixel-alt text-xs text-[#2CE8A2]">
                  {character.classTitle}
                </p>
              </div>
            </div>

            {/* Quick Personal RPG Bars */}
            <div className="mt-4 space-y-2 border-2 border-[#232A3D] bg-[#121520] p-3 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[#FF6B9D]">HP // PASSION</span>
                <span className="text-[#F4F4F6]">99 / 99</span>
              </div>
              <div className="h-2 w-full bg-[#232A3D]">
                <div className="h-full w-full bg-[#FF6B9D]" />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[#60A5FA]">MP // CREATIVITY</span>
                <span className="text-[#F4F4F6]">95 / 99</span>
              </div>
              <div className="h-2 w-full bg-[#232A3D]">
                <div className="h-full w-[95%] bg-[#60A5FA]" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 text-center">
                <div className="border border-[#36415E] bg-[#1A1F2E] py-1.5">
                  <span className="block text-[10px] text-[#98A2BD]">
                    SHIPPED GAMES
                  </span>
                  <strong className="font-pixel text-xs text-[#FFB800]">
                    {gameCount}
                  </strong>
                </div>
                <div className="border border-[#36415E] bg-[#1A1F2E] py-1.5">
                  <span className="block text-[10px] text-[#98A2BD]">
                    TROPHIES WON
                  </span>
                  <strong className="font-pixel text-xs text-[#2CE8A2]">
                    {achievementCount}
                  </strong>
                </div>
              </div>
            </div>

            {/* Meta badges */}
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-[#98A2BD]">
              {character.location && (
                <span className="inline-flex items-center gap-1.5 border border-[#36415E] bg-[#121520] px-2.5 py-1">
                  <MapPin className="h-3.5 w-3.5 text-[#FFB800]" />
                  {character.location}
                </span>
              )}
              {character.availabilityStatus && (
                <span className="inline-flex items-center gap-1.5 border border-[#2CE8A2]/40 bg-[#121520] px-2.5 py-1 text-[#2CE8A2]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {character.availabilityStatus}
                </span>
              )}
            </div>

            {/* Bio */}
            <div className="mt-5">
              <MarkdownView
                content={
                  character.bio ||
                  "Indie game developer crafting retro pixel-art experiences."
                }
              />
            </div>
          </div>

          {/* Right: Skill Tree / Inventory */}
          <div className="relative pixel-box p-6 lg:col-span-7">
            <PixelCorners color="#2CE8A2" />

            <div className="mb-5 flex items-center justify-between border-b-4 border-[#232A3D] pb-3">
              <div className="flex items-center gap-2">
                <PixelPotion color="#2CE8A2" className="h-6 w-6" />
                <h3 className="font-pixel text-xs text-[#FFB800]">
                  EQUIPPED SKILLS &amp; INVENTORY
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <PixelPotion color="#FF6B9D" className="h-5 w-5 hidden sm:block" />
                <span className="font-mono text-xs text-[#98A2BD]">
                  MAX LV.99
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {grouped.map((group) => (
                <div key={group.category} className="space-y-3">
                  <h4 className="font-pixel-alt text-xs text-[#2CE8A2]">
                    [{group.label}]
                  </h4>
                  <div className="space-y-3">
                    {group.items.map((skill) => (
                      <div
                        key={skill.id}
                        className="border-2 border-[#232A3D] bg-[#121520] p-3"
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {skill.iconUrl && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={skill.iconUrl}
                                alt=""
                                className="h-4 w-4 object-contain pixelated"
                              />
                            )}
                            <span className="truncate font-mono text-xs font-semibold text-[#F4F4F6]">
                              {skill.name}
                            </span>
                          </div>
                          <span className="font-pixel text-[10px] text-[#FFB800]">
                            LV.{skill.level}
                          </span>
                        </div>
                        <PixelStatBar level={skill.level} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <PixelBrickStrip accent="#232A3D" />
    </section>
  );
}
