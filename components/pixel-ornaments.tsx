import type { AchievementIcon, ExperienceKind } from "@/db/schema";

/* ==========================================
   CRISP 16x16 / 24x24 2D PIXEL-ART SPRITES
   ========================================== */

export function PixelTrophyIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      {/* Cup body */}
      <rect x="4" y="2" width="8" height="2" fill="#FFE066" />
      <rect x="4" y="4" width="8" height="4" fill="#FFB800" />
      <rect x="5" y="8" width="6" height="2" fill="#E09F00" />
      {/* Shine */}
      <rect x="5" y="3" width="1" height="4" fill="#FFF7CC" />
      {/* Handles */}
      <rect x="2" y="3" width="2" height="1" fill="#FFB800" />
      <rect x="2" y="4" width="1" height="3" fill="#FFB800" />
      <rect x="3" y="6" width="1" height="1" fill="#E09F00" />
      <rect x="12" y="3" width="2" height="1" fill="#FFB800" />
      <rect x="13" y="4" width="1" height="3" fill="#FFB800" />
      <rect x="12" y="6" width="1" height="1" fill="#E09F00" />
      {/* Stem & Base */}
      <rect x="7" y="10" width="2" height="2" fill="#E09F00" />
      <rect x="5" y="12" width="6" height="1" fill="#FFB800" />
      <rect x="4" y="13" width="8" height="2" fill="#526288" />
      <rect x="5" y="13" width="6" height="1" fill="#98A2BD" />
    </svg>
  );
}

export function PixelCrownIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="2" y="4" width="2" height="2" fill="#FFE066" />
      <rect x="7" y="3" width="2" height="3" fill="#FFE066" />
      <rect x="12" y="4" width="2" height="2" fill="#FFE066" />
      <rect x="2" y="6" width="12" height="5" fill="#FFB800" />
      <rect x="4" y="6" width="2" height="2" fill="#121520" />
      <rect x="10" y="6" width="2" height="2" fill="#121520" />
      {/* Gems */}
      <rect x="7" y="8" width="2" height="2" fill="#2CE8A2" />
      <rect x="4" y="9" width="1" height="1" fill="#FF6B9D" />
      <rect x="11" y="9" width="1" height="1" fill="#FF6B9D" />
      {/* Band */}
      <rect x="2" y="11" width="12" height="2" fill="#E09F00" />
    </svg>
  );
}

export function PixelMedalIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      {/* Ribbon */}
      <rect x="4" y="1" width="3" height="5" fill="#FF6B9D" />
      <rect x="9" y="1" width="3" height="5" fill="#2CE8A2" />
      <rect x="6" y="4" width="4" height="2" fill="#526288" />
      {/* Coin */}
      <rect x="5" y="6" width="6" height="8" fill="#FFB800" />
      <rect x="4" y="7" width="8" height="6" fill="#FFB800" />
      <rect x="5" y="7" width="6" height="6" fill="#FFE066" />
      <rect x="7" y="8" width="2" height="4" fill="#E09F00" />
      <rect x="6" y="9" width="4" height="2" fill="#E09F00" />
    </svg>
  );
}

export function PixelStarIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="7" y="1" width="2" height="3" fill="#FFE066" />
      <rect x="6" y="4" width="4" height="2" fill="#FFB800" />
      <rect x="2" y="6" width="12" height="2" fill="#FFB800" />
      <rect x="4" y="8" width="8" height="2" fill="#FFB800" />
      <rect x="5" y="10" width="6" height="2" fill="#E09F00" />
      <rect x="3" y="12" width="3" height="2" fill="#E09F00" />
      <rect x="10" y="12" width="3" height="2" fill="#E09F00" />
      <rect x="7" y="5" width="2" height="2" fill="#FFF7CC" />
    </svg>
  );
}

export function PixelHeartIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="2" y="2" width="3" height="2" fill="#FF6B9D" />
      <rect x="7" y="2" width="3" height="2" fill="#FF6B9D" />
      <rect x="1" y="3" width="10" height="3" fill="#FF6B9D" />
      <rect x="2" y="6" width="8" height="2" fill="#E64980" />
      <rect x="4" y="8" width="4" height="2" fill="#E64980" />
      <rect x="5" y="10" width="2" height="1" fill="#C2255C" />
      <rect x="2" y="3" width="1" height="1" fill="#FFD6E5" />
    </svg>
  );
}

export function PixelSwordIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="11" y="2" width="3" height="3" fill="#E2E8F0" />
      <rect x="9" y="4" width="3" height="3" fill="#CBD5E1" />
      <rect x="7" y="6" width="3" height="3" fill="#94A3B8" />
      <rect x="11" y="2" width="1" height="2" fill="#FFFFFF" />
      {/* Guard */}
      <rect x="4" y="7" width="2" height="2" fill="#FFB800" />
      <rect x="6" y="9" width="2" height="2" fill="#FFB800" />
      <rect x="8" y="11" width="2" height="2" fill="#E09F00" />
      {/* Hilt */}
      <rect x="4" y="10" width="2" height="2" fill="#8B5E3C" />
      <rect x="2" y="12" width="2" height="2" fill="#FFB800" />
    </svg>
  );
}

export function PixelBookIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="3" y="2" width="10" height="12" fill="#60A5FA" />
      <rect x="4" y="2" width="9" height="10" fill="#3B82F6" />
      <rect x="3" y="2" width="2" height="12" fill="#1D4ED8" />
      <rect x="5" y="11" width="8" height="2" fill="#F4F4F6" />
      <rect x="6" y="4" width="5" height="2" fill="#FFE066" />
      <rect x="6" y="7" width="4" height="1" fill="#BFDBFE" />
    </svg>
  );
}

export function PixelBriefcaseIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="5" y="3" width="6" height="2" fill="#98A2BD" />
      <rect x="6" y="4" width="4" height="1" fill="#121520" />
      <rect x="2" y="5" width="12" height="9" fill="#FFB800" />
      <rect x="2" y="9" width="12" height="5" fill="#E09F00" />
      <rect x="7" y="8" width="2" height="2" fill="#121520" />
      <rect x="3" y="6" width="10" height="1" fill="#FFE066" />
    </svg>
  );
}

export function PixelCoinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="4" y="1" width="4" height="10" fill="#FFB800" />
      <rect x="3" y="2" width="6" height="8" fill="#FFB800" />
      <rect x="4" y="2" width="4" height="8" fill="#FFE066" />
      <rect x="5" y="3" width="2" height="6" fill="#E09F00" />
    </svg>
  );
}

export function PixelQuestionBlock({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="0" y="0" width="16" height="16" fill="#7A4900" />
      <rect x="1" y="1" width="14" height="14" fill="#FFB800" />
      <rect x="1" y="1" width="14" height="2" fill="#FFE066" />
      <rect x="1" y="13" width="14" height="2" fill="#D98200" />
      {/* Rivets */}
      <rect x="2" y="2" width="1" height="1" fill="#7A4900" />
      <rect x="13" y="2" width="1" height="1" fill="#7A4900" />
      <rect x="2" y="13" width="1" height="1" fill="#7A4900" />
      <rect x="13" y="13" width="1" height="1" fill="#7A4900" />
      {/* Question mark */}
      <rect x="6" y="4" width="4" height="2" fill="#121520" />
      <rect x="5" y="5" width="2" height="2" fill="#121520" />
      <rect x="9" y="5" width="2" height="3" fill="#121520" />
      <rect x="7" y="7" width="2" height="2" fill="#121520" />
      <rect x="7" y="10" width="2" height="2" fill="#121520" />
    </svg>
  );
}

export function PixelCloud({ className = "w-24 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="8" y="4" width="10" height="4" fill="#232A3D" />
      <rect x="14" y="2" width="8" height="4" fill="#2D3752" />
      <rect x="4" y="8" width="24" height="4" fill="#232A3D" />
      <rect x="6" y="6" width="20" height="4" fill="#2D3752" />
      <rect x="2" y="10" width="28" height="3" fill="#1A1F2E" />
    </svg>
  );
}

export function PixelAchievementBadge({
  icon,
  className = "h-9 w-9",
}: {
  icon: AchievementIcon;
  className?: string;
}) {
  switch (icon) {
    case "CROWN":
      return <PixelCrownIcon className={className} />;
    case "MEDAL":
      return <PixelMedalIcon className={className} />;
    case "STAR":
      return <PixelStarIcon className={className} />;
    case "TROPHY":
    default:
      return <PixelTrophyIcon className={className} />;
  }
}

export function PixelExperienceBadge({
  kind,
  className = "h-7 w-7",
}: {
  kind: ExperienceKind;
  className?: string;
}) {
  switch (kind) {
    case "EDUCATION":
      return <PixelBookIcon className={className} />;
    case "ORGANIZATION":
      return <PixelSwordIcon className={className} />;
    case "WORK":
    default:
      return <PixelBriefcaseIcon className={className} />;
  }
}

/* ==========================================
   DECORATIVE 2D SCENE ORNAMENTS
   ========================================== */

/** Corner brackets for RPG dialog cards */
export function PixelCorners({ color = "#FFB800" }: { color?: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-1 -top-1 h-3 w-3 border-l-4 border-t-4"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 border-r-4 border-t-4"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 border-b-4 border-l-4"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 border-b-4 border-r-4"
        style={{ borderColor: color }}
      />
    </>
  );
}

/** 2D Side-Scroller Horizon Strip (grass + brick tiles + floating ? block) */
export function PixelGroundStrip() {
  return (
    <div className="relative w-full overflow-hidden select-none" aria-hidden="true">
      {/* Floating pixel props above ground */}
      <div className="mx-auto flex max-w-6xl items-end justify-between px-6 pb-2">
        <div className="flex items-end gap-4">
          {/* Tiny 2D Pixel Bush */}
          <svg viewBox="0 0 24 12" shapeRendering="crispEdges" className="h-6 w-12 pixelated">
            <rect x="6" y="2" width="12" height="4" fill="#2CE8A2" />
            <rect x="2" y="6" width="20" height="6" fill="#1CA673" />
            <rect x="4" y="4" width="16" height="4" fill="#2CE8A2" />
            <rect x="8" y="3" width="3" height="2" fill="#8CF8CF" />
          </svg>
          {/* Floating Coin */}
          <div className="animate-pixel-float mb-2 hidden sm:block">
            <PixelCoinIcon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-end gap-5">
          {/* Floating Question Block */}
          <div className="animate-pixel-idle mb-3 hidden md:block">
            <PixelQuestionBlock className="h-8 w-8" />
          </div>
          {/* Tiny Pixel Flag / Checkpoint */}
          <svg viewBox="0 0 16 20" shapeRendering="crispEdges" className="h-10 w-8 pixelated">
            <rect x="3" y="2" width="2" height="18" fill="#98A2BD" />
            <rect x="2" y="1" width="4" height="2" fill="#FFB800" />
            <rect x="5" y="3" width="8" height="2" fill="#FF6B9D" />
            <rect x="5" y="5" width="6" height="2" fill="#FF6B9D" />
            <rect x="5" y="7" width="4" height="2" fill="#E64980" />
          </svg>
        </div>
      </div>

      {/* Repeating 2D Tile Ground */}
      <div
        className="h-3 w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #2CE8A2 0px, #2CE8A2 12px, #1CA673 12px, #1CA673 24px)",
        }}
      />
      <div
        className="h-4 w-full border-t-2 border-[#0D1019]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #232A3D 0px, #232A3D 28px, #121520 28px, #121520 32px)",
        }}
      />
    </div>
  );
}

/** Decorative 2D Pixel Divider between sections */
export function PixelSectionDivider({ label }: { label?: string }) {
  return (
    <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2" aria-hidden="true">
      <div className="h-1 flex-1 bg-[#232A3D]" />
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 bg-[#36415E]" />
        <PixelStarIcon className="h-4 w-4" />
        {label && (
          <span className="font-pixel text-[9px] text-[#526288]">{label}</span>
        )}
        <PixelStarIcon className="h-4 w-4" />
        <span className="h-2 w-2 bg-[#36415E]" />
      </div>
      <div className="h-1 flex-1 bg-[#232A3D]" />
    </div>
  );
}

/** Ambient 2D Sky Layer for Start Screen */
export function PixelSkyBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Twinkling Pixel Stars */}
      <span className="absolute left-[8%] top-[16%] h-1.5 w-1.5 bg-[#FFB800] animate-pixel-twinkle" />
      <span className="absolute left-[22%] top-[28%] h-1 w-1 bg-[#F4F4F6] opacity-60 animate-pixel-twinkle-delayed" />
      <span className="absolute left-[46%] top-[12%] h-1.5 w-1.5 bg-[#2CE8A2] animate-pixel-twinkle-delayed" />
      <span className="absolute right-[26%] top-[20%] h-1.5 w-1.5 bg-[#FFB800] animate-pixel-twinkle" />
      <span className="absolute right-[10%] top-[14%] h-2 w-2 bg-[#F4F4F6] opacity-70 animate-pixel-twinkle-delayed" />
      <span className="absolute left-[35%] bottom-[24%] h-1.5 w-1.5 bg-[#FF6B9D] opacity-60 animate-pixel-twinkle" />

      {/* Drifting 2D Pixel Clouds */}
      <div className="absolute left-[4%] top-[22%] opacity-60 animate-pixel-drift hidden lg:block">
        <PixelCloud className="h-10 w-24" />
      </div>
      <div className="absolute right-[6%] top-[30%] opacity-50 animate-pixel-drift-slow hidden lg:block">
        <PixelCloud className="h-12 w-28" />
      </div>

      {/* Distant 2D Pixel Mountain & Castle Silhouette above ground */}
      <svg
        viewBox="0 0 320 40"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="absolute bottom-7 left-0 h-20 w-full opacity-45"
      >
        {/* Distant hills */}
        <rect x="0" y="28" width="320" height="12" fill="#151C33" />
        <rect x="16" y="22" width="44" height="6" fill="#151C33" />
        <rect x="26" y="16" width="24" height="6" fill="#151C33" />
        <rect x="110" y="20" width="60" height="8" fill="#151C33" />
        <rect x="124" y="12" width="32" height="8" fill="#151C33" />
        <rect x="134" y="6" width="12" height="6" fill="#151C33" />
        {/* Tiny Pixel Castle on right hill */}
        <rect x="242" y="18" width="48" height="10" fill="#151C33" />
        <rect x="252" y="10" width="28" height="8" fill="#1B2440" />
        <rect x="252" y="6" width="6" height="4" fill="#1B2440" />
        <rect x="263" y="6" width="6" height="4" fill="#1B2440" />
        <rect x="274" y="6" width="6" height="4" fill="#1B2440" />
        {/* Castle warm windows */}
        <rect x="258" y="13" width="2" height="3" fill="#FFB800" />
        <rect x="272" y="13" width="2" height="3" fill="#FFB800" />
      </svg>
    </div>
  );
}

/* ==========================================
   FULL-PAGE 2D GAME BIOME ORNAMENTS
   ========================================== */

export function PixelTorch({ className = "h-10 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 20" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      {/* Flame */}
      <g className="animate-pixel-flicker origin-bottom">
        <rect x="5" y="1" width="2" height="2" fill="#FFF7CC" />
        <rect x="4" y="3" width="4" height="3" fill="#FFB800" />
        <rect x="3" y="5" width="6" height="3" fill="#FF6B35" />
        <rect x="5" y="5" width="2" height="2" fill="#FFE066" />
      </g>
      {/* Torch Bowl & Handle */}
      <rect x="3" y="8" width="6" height="2" fill="#526288" />
      <rect x="4" y="10" width="4" height="2" fill="#36415E" />
      <rect x="5" y="12" width="2" height="6" fill="#8B5E3C" />
      <rect x="4" y="17" width="4" height="2" fill="#526288" />
    </svg>
  );
}

export function PixelChest({ className = "h-9 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="2" y="3" width="16" height="11" fill="#8B5E3C" />
      <rect x="3" y="2" width="14" height="2" fill="#A6744C" />
      {/* Gold Trim */}
      <rect x="2" y="7" width="16" height="2" fill="#FFB800" />
      <rect x="2" y="3" width="2" height="11" fill="#E09F00" />
      <rect x="16" y="3" width="2" height="11" fill="#E09F00" />
      {/* Lock */}
      <rect x="8" y="6" width="4" height="4" fill="#FFE066" />
      <rect x="9" y="7" width="2" height="2" fill="#121520" />
      {/* Base shadow */}
      <rect x="2" y="13" width="16" height="1" fill="#5C3D26" />
    </svg>
  );
}

export function PixelPotion({
  color = "#2CE8A2",
  className = "h-8 w-8",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      {/* Cork */}
      <rect x="6" y="1" width="4" height="2" fill="#C49A6C" />
      {/* Neck */}
      <rect x="5" y="3" width="6" height="2" fill="#98A2BD" />
      <rect x="6" y="4" width="4" height="2" fill="#CBD5E1" />
      {/* Bottle */}
      <rect x="4" y="6" width="8" height="2" fill="#98A2BD" />
      <rect x="3" y="8" width="10" height="5" fill="#98A2BD" />
      <rect x="4" y="13" width="8" height="2" fill="#526288" />
      {/* Liquid */}
      <rect x="4" y="8" width="8" height="5" fill={color} />
      <rect x="5" y="9" width="2" height="2" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

export function PixelSlime({
  color = "#2CE8A2",
  className = "h-8 w-10",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 12"
      shapeRendering="crispEdges"
      className={`pixelated animate-pixel-squish ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="2" width="8" height="2" fill={color} />
      <rect x="2" y="4" width="12" height="4" fill={color} />
      <rect x="1" y="8" width="14" height="3" fill={color} />
      {/* Highlight */}
      <rect x="4" y="3" width="3" height="1" fill="#FFFFFF" opacity="0.7" />
      {/* Eyes */}
      <rect x="5" y="6" width="2" height="2" fill="#121520" />
      <rect x="10" y="6" width="2" height="2" fill="#121520" />
      {/* Cheeks */}
      <rect x="3" y="7" width="1" height="1" fill="#FF6B9D" />
      <rect x="12" y="7" width="1" height="1" fill="#FF6B9D" />
    </svg>
  );
}

export function PixelCartridgeIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" fill="#526288" />
      <rect x="3" y="2" width="10" height="2" fill="#98A2BD" />
      {/* Label */}
      <rect x="4" y="5" width="8" height="6" fill="#FFB800" />
      <rect x="5" y="6" width="6" height="2" fill="#121520" />
      <rect x="5" y="9" width="4" height="1" fill="#FF6B9D" />
      {/* Connector */}
      <rect x="4" y="13" width="8" height="2" fill="#232A3D" />
    </svg>
  );
}

export function PixelSignpost({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="7" y="2" width="2" height="13" fill="#6E472B" />
      <rect x="2" y="3" width="11" height="4" fill="#A6744C" />
      <rect x="13" y="4" width="1" height="2" fill="#A6744C" />
      <rect x="4" y="4" width="6" height="1" fill="#FFE066" />
      <rect x="3" y="8" width="10" height="3" fill="#8B5E3C" />
      <rect x="2" y="9" width="1" height="1" fill="#8B5E3C" />
      <rect x="5" y="9" width="5" height="1" fill="#D6DCE8" />
    </svg>
  );
}

export function PixelScrollSprite({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      <rect x="3" y="2" width="10" height="2" fill="#E09F00" />
      <rect x="2" y="3" width="12" height="2" fill="#FFB800" />
      <rect x="4" y="5" width="8" height="7" fill="#F4E7C5" />
      <rect x="5" y="6" width="6" height="1" fill="#8B5E3C" />
      <rect x="5" y="8" width="5" height="1" fill="#8B5E3C" />
      <rect x="5" y="10" width="4" height="1" fill="#8B5E3C" />
      <rect x="2" y="12" width="12" height="2" fill="#FFB800" />
      <rect x="3" y="14" width="10" height="1" fill="#E09F00" />
    </svg>
  );
}

export function PixelCampfire({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" shapeRendering="crispEdges" className={`pixelated ${className}`} aria-hidden="true">
      {/* Glow */}
      <rect x="5" y="4" width="10" height="10" fill="#FFB800" opacity="0.12" />
      {/* Flames */}
      <g className="animate-pixel-flicker origin-bottom">
        <rect x="9" y="3" width="2" height="3" fill="#FFF7CC" />
        <rect x="7" y="6" width="6" height="4" fill="#FFB800" />
        <rect x="6" y="9" width="8" height="4" fill="#FF6B35" />
        <rect x="8" y="8" width="4" height="4" fill="#FFE066" />
        <rect x="9" y="10" width="2" height="2" fill="#FFF7CC" />
      </g>
      {/* Logs */}
      <rect x="4" y="13" width="12" height="2" fill="#8B5E3C" />
      <rect x="3" y="15" width="5" height="2" fill="#6E472B" />
      <rect x="12" y="15" width="5" height="2" fill="#6E472B" />
      {/* Stones */}
      <rect x="2" y="16" width="3" height="2" fill="#526288" />
      <rect x="7" y="16" width="6" height="2" fill="#6E7A99" />
      <rect x="15" y="16" width="3" height="2" fill="#526288" />
    </svg>
  );
}

/** 2D Dungeon Brick Strip Divider */
export function PixelBrickStrip({ accent = "#36415E" }: { accent?: string }) {
  return (
    <div className="w-full select-none" aria-hidden="true">
      <div className="h-1 w-full" style={{ backgroundColor: accent }} />
      <div
        className="h-3 w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #1A1F2E 0px, #1A1F2E 28px, #0D1019 28px, #0D1019 32px)",
        }}
      />
    </div>
  );
}

/** 2D Checkered Arcade / Castle Floor Trim */
export function PixelCheckerTrim() {
  return (
    <div
      className="h-3 w-full select-none opacity-60"
      aria-hidden="true"
      style={{
        backgroundImage:
          "repeating-conic-gradient(#232A3D 0% 25%, #121520 0% 50%)",
        backgroundSize: "12px 12px",
      }}
    />
  );
}

/** Stage Header Badge (e.g. STAGE 01 // GUILD HALL) */
export function PixelStageTag({
  stage,
  biome,
  color = "#FFB800",
}: {
  stage: string;
  biome: string;
  color?: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 border-2 bg-[#121520] px-2.5 py-1 font-pixel-alt text-[11px] uppercase" style={{ borderColor: color, color }}>
      <span className="h-2 w-2" style={{ backgroundColor: color }} />
      <span>{stage}</span>
      <span className="text-[#526288]">//</span>
      <span className="text-[#D6DCE8]">{biome}</span>
    </div>
  );
}

