import type { GameStatus, SkillCategory } from "@/db/schema";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function parseCommaList(input: string): string[] {
  return input
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseLineList(input: string): string[] {
  return input
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export const GAME_STATUS_META: Record<
  GameStatus,
  { label: string; colorClass: string; badgeBg: string }
> = {
  RELEASED: {
    label: "RELEASED",
    colorClass: "text-[#2CE8A2]",
    badgeBg: "bg-[#2CE8A2]/15 border-[#2CE8A2] text-[#2CE8A2]",
  },
  IN_PROGRESS: {
    label: "IN PROGRESS",
    colorClass: "text-[#FFB800]",
    badgeBg: "bg-[#FFB800]/15 border-[#FFB800] text-[#FFB800]",
  },
  GAME_JAM: {
    label: "GAME JAM",
    colorClass: "text-[#FF6B9D]",
    badgeBg: "bg-[#FF6B9D]/15 border-[#FF6B9D] text-[#FF6B9D]",
  },
  PROTOTYPE: {
    label: "PROTOTYPE",
    colorClass: "text-[#60A5FA]",
    badgeBg: "bg-[#60A5FA]/15 border-[#60A5FA] text-[#60A5FA]",
  },
};

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  ENGINE: "GAME ENGINES",
  LANGUAGE: "LANGUAGES",
  ART_AUDIO: "ART & AUDIO",
  TOOL: "INVENTORY TOOLS",
};
