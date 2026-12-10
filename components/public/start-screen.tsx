"use client";

import { useRetro } from "@/components/retro-provider";
import { PixelAvatarFallback } from "@/components/pixel-art-sprites";
import {
  PixelCoinIcon,
  PixelCorners,
  PixelGroundStrip,
  PixelHeartIcon,
  PixelSkyBackdrop,
  PixelTrophyIcon,
} from "@/components/pixel-ornaments";
import type { CharacterProfile, SiteConfig } from "@/db/schema";

interface StartScreenProps {
  siteConfig: SiteConfig;
  character: CharacterProfile;
  gameCount: number;
  devlogCount: number;
  achievementCount: number;
}

const MENU_ITEMS = [
  { href: "#character", label: "WHO AM I / CHARACTER", tag: "BIO" },
  { href: "#background", label: "BACKGROUND / JOURNEY", tag: "EXP" },
  { href: "#achievements", label: "TROPHY ROOM / AWARDS", tag: "WIN" },
  { href: "#games", label: "PLAY / GAMES GALLERY", tag: "PLAY" },
  { href: "#devlog", label: "QUEST LOG / DEVLOG", tag: "LOGS" },
  { href: "#contact", label: "CONTACT & SOCIALS", tag: "LINK" },
  {
    href: "#arcade",
    label: "BONUS STAGE // MINI PLATFORMER",
    tag: "2D GAME",
    highlight: true,
  },
];

export function StartScreen({
  siteConfig,
  character,
  gameCount,
  devlogCount,
  achievementCount,
}: StartScreenProps) {
  const { playHover, playClick } = useRetro();

  return (
    <header className="relative overflow-hidden border-b-4 border-[#36415E] bg-biome-starry-night">
      {/* 2D Ambient Sky (stars + drifting pixel clouds) */}
      <PixelSkyBackdrop />

      {/* Top Arcade HUD Bar */}
      <div className="relative z-10 border-b-4 border-[#232A3D] bg-[#0D1019]/95 px-4 py-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 font-pixel-alt text-xs text-[#98A2BD]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1" title="HP FULL">
              <PixelHeartIcon className="h-3.5 w-3.5" />
              <PixelHeartIcon className="h-3.5 w-3.5" />
              <PixelHeartIcon className="h-3.5 w-3.5" />
            </div>
            <span className="text-[#F4F4F6]">{character.displayName}</span>
            <span className="hidden sm:inline text-[#526288]">|</span>
            <span className="hidden sm:inline text-[#FFB800]">
              LV.{character.level}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <PixelTrophyIcon className="h-4 w-4" />
              <span>
                AWARDS:{" "}
                <strong className="text-[#FFB800]">{achievementCount}</strong>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PixelCoinIcon className="h-3.5 w-3.5" />
              <span>
                GAMES: <strong className="text-[#2CE8A2]">{gameCount}</strong>
              </span>
            </span>
            <span className="hidden md:inline">
              LOGS: <strong className="text-[#60A5FA]">{devlogCount}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Start Screen */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-12 pb-10 md:grid-cols-12 md:pt-16 md:pb-12">
        {/* Left: Title + RPG Menu */}
        <div className="md:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 border-2 border-[#FFB800]/60 bg-[#FFB800]/10 px-3 py-1 font-pixel-alt text-xs text-[#FFB800]">
            <span className="animate-pixel-blink">▶</span>
            <span>PLAYER PROFILE // PRESS START</span>
          </div>

          <h1 className="font-pixel text-2xl leading-relaxed text-[#F4F4F6] sm:text-4xl sm:leading-snug">
            {siteConfig.startScreenHeading}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#D6DCE8] sm:text-lg">
            {siteConfig.startScreenSubtitle}
          </p>

          {/* RPG Navigation Menu */}
          <nav
            aria-label="Main Menu"
            className="grid max-w-lg grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2"
          >
            {MENU_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={playHover}
                onClick={playClick}
                className={`group pixel-btn justify-between px-3.5 py-2.5 text-left ${
                  item.highlight
                    ? "border-[#2CE8A2] sm:col-span-2"
                    : idx === 0
                      ? "border-[#FFB800]"
                      : ""
                }`}
              >
                <span className="flex items-center gap-2 font-pixel text-[9px] sm:text-[10px]">
                  <span
                    className={`w-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100 ${
                      item.highlight ? "text-[#2CE8A2]" : "text-[#FFB800]"
                    }`}
                  >
                    ▶
                  </span>
                  <span className={item.highlight ? "text-[#2CE8A2]" : ""}>
                    {item.label}
                  </span>
                </span>
                <span
                  className={`font-pixel-alt text-[10px] ${
                    item.highlight
                      ? "text-[#2CE8A2]"
                      : "text-[#6E7A99] group-hover:text-[#FFB800]"
                  }`}
                >
                  {item.tag}
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Pixel Avatar Dialog Box with 2D Corner Ornaments */}
        <div className="md:col-span-5">
          <div className="relative pixel-box-amber p-6">
            <PixelCorners color="#2CE8A2" />

            <div className="flex flex-col items-center text-center">
              <div className="relative mb-5 border-4 border-[#36415E] bg-[#121520] p-3">
                <div className="animate-pixel-idle">
                  {character.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={character.avatarUrl}
                      alt={character.displayName}
                      className="h-32 w-32 object-contain pixelated"
                    />
                  ) : (
                    <PixelAvatarFallback className="h-32 w-32" />
                  )}
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 border-2 border-[#FFB800] bg-[#121520] px-2.5 py-0.5 font-pixel text-[9px] text-[#FFB800]">
                  LV.{character.level}
                </span>
              </div>

              <h2 className="font-pixel text-sm text-[#F4F4F6]">
                {character.displayName}
              </h2>
              <p className="mt-1 font-pixel-alt text-xs text-[#2CE8A2]">
                {character.classTitle}
              </p>

              {/* Mini RPG Stat Strip */}
              <div className="mt-4 grid w-full grid-cols-3 gap-2 border-2 border-[#232A3D] bg-[#121520] p-2.5 font-mono text-[11px]">
                <div>
                  <span className="block text-[#6E7A99]">GAMES</span>
                  <strong className="font-pixel text-xs text-[#FFB800]">
                    {gameCount}
                  </strong>
                </div>
                <div className="border-x border-[#232A3D]">
                  <span className="block text-[#6E7A99]">AWARDS</span>
                  <strong className="font-pixel text-xs text-[#2CE8A2]">
                    {achievementCount}
                  </strong>
                </div>
                <div>
                  <span className="block text-[#6E7A99]">QUESTS</span>
                  <strong className="font-pixel text-xs text-[#60A5FA]">
                    {devlogCount}
                  </strong>
                </div>
              </div>

              {/* RPG Speech Box */}
              <div className="mt-4 w-full border-2 border-[#36415E] bg-[#121520] p-3 text-left font-mono text-xs leading-relaxed text-[#D6DCE8]">
                <span className="text-[#FFB800]">&gt; </span>
                Halo! Kenali profilku, perjalanan karier &amp; pendidikan,
                penghargaan yang pernah diraih, serta game yang kubuat di bawah.
                <span className="ml-1 inline-block h-3 w-2 bg-[#FFB800] align-middle animate-pixel-blink" />
              </div>

              {character.availabilityStatus && (
                <div className="mt-4 inline-flex items-center gap-2 border-2 border-[#2CE8A2]/40 bg-[#2CE8A2]/10 px-3 py-1 font-pixel-alt text-[11px] text-[#2CE8A2]">
                  <span className="h-2 w-2 bg-[#2CE8A2]" />
                  <span>{character.availabilityStatus}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2D Pixel Side-Scroller Horizon Strip */}
      <PixelGroundStrip />
    </header>
  );
}
