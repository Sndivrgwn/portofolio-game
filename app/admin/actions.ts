"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/db";
import {
  achievements,
  characterProfile,
  devlogs,
  experiences,
  games,
  siteConfig,
  skills,
  type DevlogStatus,
} from "@/db/schema";
import {
  createAdminSession,
  destroyAdminSession,
  requireAdmin,
  verifyAdminCredentials,
} from "@/lib/auth";
import { CACHE_TAGS } from "@/lib/data";
import { parseCommaList, parseLineList, slugify } from "@/lib/utils";

export type ActionState = {
  ok?: boolean;
  error?: string;
  message?: string;
};

function ensureDb(): string | null {
  if (!isDatabaseConfigured()) {
    return "DATABASE_URL belum dikonfigurasi di .env.local.";
  }
  return null;
}

// ==========================================
// AUTH ACTIONS
// ==========================================

export async function loginAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const result = await verifyAdminCredentials(email, password);
  if (!result.ok) {
    return { error: result.error || "Login gagal." };
  }

  await createAdminSession(email);
  redirect("/admin");
}

export async function logoutAction() {
  await destroyAdminSession();
  redirect("/admin/login");
}

// ==========================================
// GAME MANAGER ACTIONS
// ==========================================

const gameSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Judul game wajib diisi.").max(120),
  slug: z.string().optional(),
  tagline: z.string().max(240).default(""),
  description: z.string().default(""),
  coverUrl: z.string().default(""),
  galleryUrlsRaw: z.string().default(""),
  engine: z.string().max(80).default(""),
  toolsRaw: z.string().default(""),
  genresRaw: z.string().default(""),
  controls: z.string().default(""),
  status: z.enum(["RELEASED", "IN_PROGRESS", "GAME_JAM", "PROTOTYPE"]),
  playUrl: z.string().default(""),
  downloadUrl: z.string().default(""),
  itchUrl: z.string().default(""),
  githubUrl: z.string().default(""),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
  releasedAt: z.string().optional(),
});

export async function saveGameAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = gameSchema.safeParse({
    id: formData.get("id") ? String(formData.get("id")) : undefined,
    title: String(formData.get("title") ?? "").trim(),
    slug: String(formData.get("slug") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim(),
    description: String(formData.get("description") ?? ""),
    coverUrl: String(formData.get("coverUrl") ?? "").trim(),
    galleryUrlsRaw: String(formData.get("galleryUrls") ?? ""),
    engine: String(formData.get("engine") ?? "").trim(),
    toolsRaw: String(formData.get("tools") ?? ""),
    genresRaw: String(formData.get("genres") ?? ""),
    controls: String(formData.get("controls") ?? ""),
    status: String(formData.get("status") ?? "IN_PROGRESS"),
    playUrl: String(formData.get("playUrl") ?? "").trim(),
    downloadUrl: String(formData.get("downloadUrl") ?? "").trim(),
    itchUrl: String(formData.get("itchUrl") ?? "").trim(),
    githubUrl: String(formData.get("githubUrl") ?? "").trim(),
    isFeatured: formData.get("isFeatured") === "on",
    isPublished: formData.get("isPublished") === "on",
    sortOrder: formData.get("sortOrder") ?? 0,
    releasedAt: String(formData.get("releasedAt") ?? "").trim() || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input tidak valid." };
  }

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) {
    return { error: "Slug tidak valid." };
  }

  const payload = {
    title: data.title,
    slug,
    tagline: data.tagline,
    description: data.description,
    coverUrl: data.coverUrl,
    galleryUrls: parseLineList(data.galleryUrlsRaw),
    engine: data.engine,
    tools: parseCommaList(data.toolsRaw),
    genres: parseCommaList(data.genresRaw),
    controls: data.controls,
    status: data.status,
    playUrl: data.playUrl,
    downloadUrl: data.downloadUrl,
    itchUrl: data.itchUrl,
    githubUrl: data.githubUrl,
    isFeatured: data.isFeatured,
    isPublished: data.isPublished,
    sortOrder: data.sortOrder,
    releasedAt: data.releasedAt ? new Date(data.releasedAt) : null,
    updatedAt: new Date(),
  };

  try {
    const db = getDb();
    if (data.id) {
      await db.update(games).set(payload).where(eq(games.id, data.id));
    } else {
      await db.insert(games).values(payload);
    }

    updateTag(CACHE_TAGS.games);
    updateTag(`game:${slug}`);
    revalidatePath("/");
    revalidatePath(`/games/${slug}`);
    revalidatePath("/admin/games");
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? err.message
          : "Gagal menyimpan game (pastikan slug unik).",
    };
  }

  redirect("/admin/games");
}

export async function deleteGameAction(id: string) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  await db.delete(games).where(eq(games.id, id));
  updateTag(CACHE_TAGS.games);
  revalidatePath("/");
  revalidatePath("/admin/games");
}

export async function toggleGameFeaturedAction(id: string, current: boolean) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  await db
    .update(games)
    .set({ isFeatured: !current, updatedAt: new Date() })
    .where(eq(games.id, id));
  updateTag(CACHE_TAGS.games);
  revalidatePath("/");
  revalidatePath("/admin/games");
}

// ==========================================
// DEVLOG / QUEST LOG ACTIONS
// ==========================================

const devlogSchema = z.object({
  id: z.string().optional(),
  gameId: z.string().optional(),
  title: z.string().min(1, "Judul devlog wajib diisi.").max(160),
  slug: z.string().optional(),
  versionLabel: z.string().max(40).default("Devlog #01"),
  excerpt: z.string().max(320).default(""),
  contentMd: z.string().min(1, "Konten Markdown wajib diisi."),
  coverUrl: z.string().default(""),
  status: z.enum(["DRAFT", "PUBLISHED"]),
});

export async function saveDevlogAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = devlogSchema.safeParse({
    id: formData.get("id") ? String(formData.get("id")) : undefined,
    gameId: String(formData.get("gameId") ?? "").trim() || undefined,
    title: String(formData.get("title") ?? "").trim(),
    slug: String(formData.get("slug") ?? "").trim(),
    versionLabel: String(formData.get("versionLabel") ?? "Devlog #01").trim(),
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    contentMd: String(formData.get("contentMd") ?? ""),
    coverUrl: String(formData.get("coverUrl") ?? "").trim(),
    status: String(formData.get("status") ?? "DRAFT"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input tidak valid." };
  }

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (!slug) return { error: "Slug tidak valid." };

  const now = new Date();

  try {
    const db = getDb();
    if (data.id) {
      const [existing] = await db
        .select()
        .from(devlogs)
        .where(eq(devlogs.id, data.id))
        .limit(1);

      await db
        .update(devlogs)
        .set({
          gameId: data.gameId || null,
          title: data.title,
          slug,
          versionLabel: data.versionLabel,
          excerpt: data.excerpt,
          contentMd: data.contentMd,
          coverUrl: data.coverUrl,
          status: data.status,
          publishedAt:
            data.status === "PUBLISHED"
              ? existing?.publishedAt ?? now
              : existing?.publishedAt ?? null,
          updatedAt: now,
        })
        .where(eq(devlogs.id, data.id));
    } else {
      await db.insert(devlogs).values({
        gameId: data.gameId || null,
        title: data.title,
        slug,
        versionLabel: data.versionLabel,
        excerpt: data.excerpt,
        contentMd: data.contentMd,
        coverUrl: data.coverUrl,
        status: data.status,
        publishedAt: data.status === "PUBLISHED" ? now : null,
        updatedAt: now,
      });
    }

    updateTag(CACHE_TAGS.devlogs);
    updateTag(`devlog:${slug}`);
    revalidatePath("/");
    revalidatePath(`/devlog/${slug}`);
    revalidatePath("/admin/devlogs");
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? err.message
          : "Gagal menyimpan devlog (pastikan slug unik).",
    };
  }

  redirect("/admin/devlogs");
}

export async function deleteDevlogAction(id: string) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  await db.delete(devlogs).where(eq(devlogs.id, id));
  updateTag(CACHE_TAGS.devlogs);
  revalidatePath("/");
  revalidatePath("/admin/devlogs");
}

export async function toggleDevlogStatusAction(
  id: string,
  currentStatus: DevlogStatus
) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  const nextStatus: DevlogStatus =
    currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

  await db
    .update(devlogs)
    .set({
      status: nextStatus,
      publishedAt: nextStatus === "PUBLISHED" ? new Date() : null,
      updatedAt: new Date(),
    })
    .where(eq(devlogs.id, id));

  updateTag(CACHE_TAGS.devlogs);
  revalidatePath("/");
  revalidatePath("/admin/devlogs");
}

// ==========================================
// CHARACTER & SKILLS ACTIONS
// ==========================================

const characterSchema = z.object({
  displayName: z.string().min(1, "Nama tampilan wajib diisi.").max(80),
  classTitle: z.string().min(1, "Class/Title wajib diisi.").max(120),
  level: z.coerce.number().int().min(1).max(99),
  bio: z.string().default(""),
  avatarUrl: z.string().default(""),
  location: z.string().max(80).default(""),
  availabilityStatus: z.string().max(120).default(""),
});

export async function saveCharacterAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = characterSchema.safeParse({
    displayName: String(formData.get("displayName") ?? "").trim(),
    classTitle: String(formData.get("classTitle") ?? "").trim(),
    level: formData.get("level") ?? 1,
    bio: String(formData.get("bio") ?? ""),
    avatarUrl: String(formData.get("avatarUrl") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
    availabilityStatus: String(formData.get("availabilityStatus") ?? "").trim(),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input tidak valid." };
  }

  try {
    const db = getDb();
    await db
      .insert(characterProfile)
      .values({ id: 1, ...parsed.data, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: characterProfile.id,
        set: { ...parsed.data, updatedAt: new Date() },
      });

    updateTag(CACHE_TAGS.character);
    revalidatePath("/");
    revalidatePath("/admin/character");
    return { ok: true, message: "Character profile berhasil disimpan!" };
  } catch (err) {
    return {
      error:
        err instanceof Error ? err.message : "Gagal menyimpan character profile.",
    };
  }
}

const skillSchema = z.object({
  name: z.string().min(1, "Nama skill wajib diisi.").max(60),
  category: z.enum(["ENGINE", "LANGUAGE", "ART_AUDIO", "TOOL"]),
  level: z.coerce.number().int().min(1).max(99),
  iconUrl: z.string().default(""),
  sortOrder: z.coerce.number().int().default(0),
});

export async function addSkillAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = skillSchema.safeParse({
    name: String(formData.get("name") ?? "").trim(),
    category: String(formData.get("category") ?? "ENGINE"),
    level: formData.get("level") ?? 50,
    iconUrl: String(formData.get("iconUrl") ?? "").trim(),
    sortOrder: formData.get("sortOrder") ?? 0,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input skill tidak valid." };
  }

  try {
    const db = getDb();
    await db.insert(skills).values({
      ...parsed.data,
      updatedAt: new Date(),
    });
    updateTag(CACHE_TAGS.skills);
    revalidatePath("/");
    revalidatePath("/admin/character");
    return { ok: true, message: `Skill "${parsed.data.name}" ditambahkan.` };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menambahkan skill.",
    };
  }
}

export async function deleteSkillAction(id: string) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  await db.delete(skills).where(eq(skills.id, id));
  updateTag(CACHE_TAGS.skills);
  revalidatePath("/");
  revalidatePath("/admin/character");
}

// ==========================================
// BACKGROUND / EXPERIENCES ACTIONS
// ==========================================

const experienceSchema = z.object({
  title: z.string().min(1, "Judul/Peran wajib diisi.").max(120),
  organization: z.string().min(1, "Instansi/Organisasi wajib diisi.").max(120),
  kind: z.enum(["WORK", "EDUCATION", "ORGANIZATION"]),
  period: z.string().max(60).default(""),
  description: z.string().default(""),
  highlightsRaw: z.string().default(""),
  sortOrder: z.coerce.number().int().default(0),
});

export async function addExperienceAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = experienceSchema.safeParse({
    title: String(formData.get("title") ?? "").trim(),
    organization: String(formData.get("organization") ?? "").trim(),
    kind: String(formData.get("kind") ?? "WORK"),
    period: String(formData.get("period") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    highlightsRaw: String(formData.get("highlights") ?? ""),
    sortOrder: formData.get("sortOrder") ?? 0,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input tidak valid." };
  }

  try {
    const db = getDb();
    await db.insert(experiences).values({
      title: parsed.data.title,
      organization: parsed.data.organization,
      kind: parsed.data.kind,
      period: parsed.data.period,
      description: parsed.data.description,
      highlights: parseLineList(parsed.data.highlightsRaw),
      sortOrder: parsed.data.sortOrder,
      updatedAt: new Date(),
    });
    updateTag(CACHE_TAGS.experiences);
    revalidatePath("/");
    revalidatePath("/admin/journey");
    return { ok: true, message: `"${parsed.data.title}" ditambahkan ke Background.` };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menambah background.",
    };
  }
}

export async function deleteExperienceAction(id: string) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  await db.delete(experiences).where(eq(experiences.id, id));
  updateTag(CACHE_TAGS.experiences);
  revalidatePath("/");
  revalidatePath("/admin/journey");
}

// ==========================================
// TROPHY ROOM / ACHIEVEMENTS ACTIONS
// ==========================================

const achievementSchema = z.object({
  title: z.string().min(1, "Judul penghargaan wajib diisi.").max(140),
  event: z.string().min(1, "Nama event/kompetisi wajib diisi.").max(140),
  rank: z.string().max(40).default("WINNER"),
  year: z.string().max(20).default("2026"),
  icon: z.enum(["TROPHY", "MEDAL", "CROWN", "STAR"]),
  description: z.string().default(""),
  proofUrl: z.string().default(""),
  sortOrder: z.coerce.number().int().default(0),
});

export async function addAchievementAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = achievementSchema.safeParse({
    title: String(formData.get("title") ?? "").trim(),
    event: String(formData.get("event") ?? "").trim(),
    rank: String(formData.get("rank") ?? "WINNER").trim(),
    year: String(formData.get("year") ?? "2026").trim(),
    icon: String(formData.get("icon") ?? "TROPHY"),
    description: String(formData.get("description") ?? "").trim(),
    proofUrl: String(formData.get("proofUrl") ?? "").trim(),
    sortOrder: formData.get("sortOrder") ?? 0,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input tidak valid." };
  }

  try {
    const db = getDb();
    await db.insert(achievements).values({
      ...parsed.data,
      updatedAt: new Date(),
    });
    updateTag(CACHE_TAGS.achievements);
    revalidatePath("/");
    revalidatePath("/admin/journey");
    return { ok: true, message: `Trophy "${parsed.data.title}" ditambahkan.` };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Gagal menambah penghargaan.",
    };
  }
}

export async function deleteAchievementAction(id: string) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return;
  const db = getDb();
  await db.delete(achievements).where(eq(achievements.id, id));
  updateTag(CACHE_TAGS.achievements);
  revalidatePath("/");
  revalidatePath("/admin/journey");
}

// ==========================================
// SITE & SOCIAL CONFIG ACTIONS
// ==========================================

const siteConfigSchema = z.object({
  siteTitle: z.string().min(1, "Site title wajib diisi.").max(120),
  startScreenHeading: z.string().min(1, "Heading wajib diisi.").max(80),
  startScreenSubtitle: z.string().max(300).default(""),
  bgmUrl: z.string().default(""),
  sfxHoverUrl: z.string().default(""),
  sfxClickUrl: z.string().default(""),
  bgmDefaultOn: z.boolean().default(true),
  sfxDefaultOn: z.boolean().default(true),
  crtDefaultOn: z.boolean().default(true),
  itchUrl: z.string().default(""),
  githubUrl: z.string().default(""),
  linkedinUrl: z.string().default(""),
  twitterUrl: z.string().default(""),
  contactEmail: z.string().default(""),
  maintenanceMode: z.boolean().default(false),
  maintenanceMessage: z.string().max(300).default(""),
});

export async function saveSiteConfigAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const dbErr = ensureDb();
  if (dbErr) return { error: dbErr };

  const parsed = siteConfigSchema.safeParse({
    siteTitle: String(formData.get("siteTitle") ?? "").trim(),
    startScreenHeading: String(formData.get("startScreenHeading") ?? "").trim(),
    startScreenSubtitle: String(formData.get("startScreenSubtitle") ?? "").trim(),
    bgmUrl: String(formData.get("bgmUrl") ?? "").trim(),
    sfxHoverUrl: String(formData.get("sfxHoverUrl") ?? "").trim(),
    sfxClickUrl: String(formData.get("sfxClickUrl") ?? "").trim(),
    bgmDefaultOn: formData.get("bgmDefaultOn") === "on",
    sfxDefaultOn: formData.get("sfxDefaultOn") === "on",
    crtDefaultOn: formData.get("crtDefaultOn") === "on",
    itchUrl: String(formData.get("itchUrl") ?? "").trim(),
    githubUrl: String(formData.get("githubUrl") ?? "").trim(),
    linkedinUrl: String(formData.get("linkedinUrl") ?? "").trim(),
    twitterUrl: String(formData.get("twitterUrl") ?? "").trim(),
    contactEmail: String(formData.get("contactEmail") ?? "").trim(),
    maintenanceMode: formData.get("maintenanceMode") === "on",
    maintenanceMessage: String(formData.get("maintenanceMessage") ?? "").trim(),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Input tidak valid." };
  }

  try {
    const db = getDb();
    await db
      .insert(siteConfig)
      .values({ id: 1, ...parsed.data, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteConfig.id,
        set: { ...parsed.data, updatedAt: new Date() },
      });

    updateTag(CACHE_TAGS.siteConfig);
    revalidatePath("/", "layout");
    revalidatePath("/admin/settings");
    return { ok: true, message: "Konfigurasi situs berhasil disimpan!" };
  } catch (err) {
    return {
      error:
        err instanceof Error ? err.message : "Gagal menyimpan konfigurasi situs.",
    };
  }
}
