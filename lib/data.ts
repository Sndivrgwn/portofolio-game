import { cacheLife, cacheTag } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import {
  achievements,
  characterProfile,
  devlogs,
  experiences,
  games,
  siteConfig,
  skills,
  type Achievement,
  type CharacterProfile,
  type Devlog,
  type Experience,
  type Game,
  type SiteConfig,
  type Skill,
} from "@/db/schema";
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CHARACTER_PROFILE,
  DEFAULT_DEVLOGS,
  DEFAULT_EXPERIENCES,
  DEFAULT_GAMES,
  DEFAULT_SITE_CONFIG,
  DEFAULT_SKILLS,
} from "./defaults";

export const CACHE_TAGS = {
  games: "games",
  devlogs: "devlogs",
  character: "character",
  skills: "skills",
  experiences: "experiences",
  achievements: "achievements",
  siteConfig: "site-config",
} as const;

export type DevlogWithGame = Devlog & {
  gameTitle?: string | null;
  gameSlug?: string | null;
};

// ==========================================
// PUBLIC CACHED READS ('use cache')
// ==========================================

export async function getSiteConfig(): Promise<SiteConfig> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.siteConfig);

  if (!isDatabaseConfigured()) return DEFAULT_SITE_CONFIG;
  try {
    const db = getDb();
    const [row] = await db
      .select()
      .from(siteConfig)
      .where(eq(siteConfig.id, 1))
      .limit(1);
    return row ?? DEFAULT_SITE_CONFIG;
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export async function getCharacterProfile(): Promise<CharacterProfile> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.character);

  if (!isDatabaseConfigured()) return DEFAULT_CHARACTER_PROFILE;
  try {
    const db = getDb();
    const [row] = await db
      .select()
      .from(characterProfile)
      .where(eq(characterProfile.id, 1))
      .limit(1);
    return row ?? DEFAULT_CHARACTER_PROFILE;
  } catch {
    return DEFAULT_CHARACTER_PROFILE;
  }
}

export async function getSkills(): Promise<Skill[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.skills);

  if (!isDatabaseConfigured()) return DEFAULT_SKILLS;
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(skills)
      .orderBy(asc(skills.sortOrder), desc(skills.level));
    return rows.length > 0 ? rows : DEFAULT_SKILLS;
  } catch {
    return DEFAULT_SKILLS;
  }
}

export async function getExperiences(): Promise<Experience[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.experiences);

  if (!isDatabaseConfigured()) return DEFAULT_EXPERIENCES;
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(experiences)
      .orderBy(asc(experiences.sortOrder), desc(experiences.createdAt));
    return rows.length > 0 ? rows : DEFAULT_EXPERIENCES;
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}

export async function getAchievements(): Promise<Achievement[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.achievements);

  if (!isDatabaseConfigured()) return DEFAULT_ACHIEVEMENTS;
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(achievements)
      .orderBy(asc(achievements.sortOrder), desc(achievements.createdAt));
    return rows.length > 0 ? rows : DEFAULT_ACHIEVEMENTS;
  } catch {
    return DEFAULT_ACHIEVEMENTS;
  }
}

export async function getPublishedGames(): Promise<Game[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.games);

  if (!isDatabaseConfigured()) return DEFAULT_GAMES;
  try {
    const db = getDb();
    return await db
      .select()
      .from(games)
      .where(eq(games.isPublished, true))
      .orderBy(
        desc(games.isFeatured),
        asc(games.sortOrder),
        desc(games.createdAt)
      );
  } catch {
    return DEFAULT_GAMES;
  }
}

export async function getGameBySlug(slug: string): Promise<Game | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.games, `game:${slug}`);

  if (!isDatabaseConfigured()) {
    return DEFAULT_GAMES.find((g) => g.slug === slug) ?? null;
  }
  try {
    const db = getDb();
    const [row] = await db
      .select()
      .from(games)
      .where(eq(games.slug, slug))
      .limit(1);
    if (!row || !row.isPublished) return null;
    return row;
  } catch {
    return DEFAULT_GAMES.find((g) => g.slug === slug) ?? null;
  }
}

export async function getPublishedDevlogs(): Promise<DevlogWithGame[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.devlogs);

  if (!isDatabaseConfigured()) return DEFAULT_DEVLOGS;
  try {
    const db = getDb();
    const rows = await db
      .select({
        devlog: devlogs,
        gameTitle: games.title,
        gameSlug: games.slug,
      })
      .from(devlogs)
      .leftJoin(games, eq(devlogs.gameId, games.id))
      .where(eq(devlogs.status, "PUBLISHED"))
      .orderBy(desc(devlogs.publishedAt), desc(devlogs.createdAt));

    return rows.map((r) => ({
      ...r.devlog,
      gameTitle: r.gameTitle,
      gameSlug: r.gameSlug,
    }));
  } catch {
    return DEFAULT_DEVLOGS;
  }
}

export async function getDevlogBySlug(
  slug: string
): Promise<DevlogWithGame | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.devlogs, `devlog:${slug}`);

  if (!isDatabaseConfigured()) {
    return DEFAULT_DEVLOGS.find((d) => d.slug === slug) ?? null;
  }
  try {
    const db = getDb();
    const [row] = await db
      .select({
        devlog: devlogs,
        gameTitle: games.title,
        gameSlug: games.slug,
      })
      .from(devlogs)
      .leftJoin(games, eq(devlogs.gameId, games.id))
      .where(eq(devlogs.slug, slug))
      .limit(1);

    if (!row || row.devlog.status !== "PUBLISHED") return null;
    return {
      ...row.devlog,
      gameTitle: row.gameTitle,
      gameSlug: row.gameSlug,
    };
  } catch {
    return DEFAULT_DEVLOGS.find((d) => d.slug === slug) ?? null;
  }
}

export async function getDevlogsByGameId(
  gameId: string
): Promise<DevlogWithGame[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.devlogs);

  if (!isDatabaseConfigured()) {
    return DEFAULT_DEVLOGS.filter((d) => d.gameId === gameId);
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(devlogs)
      .where(eq(devlogs.gameId, gameId))
      .orderBy(desc(devlogs.publishedAt), desc(devlogs.createdAt));
    return rows.filter((r) => r.status === "PUBLISHED");
  } catch {
    return [];
  }
}

// ==========================================
// ADMIN UNCACHED READS (Always Fresh)
// ==========================================

export async function getAdminOverviewData() {
  if (!isDatabaseConfigured()) {
    return {
      dbConnected: false,
      dbError: "DATABASE_URL belum dikonfigurasi di .env.local",
      totalGames: 0,
      publishedGames: 0,
      featuredGames: 0,
      totalDevlogs: 0,
      publishedDevlogs: 0,
      totalSkills: 0,
      maintenanceMode: false,
      recentGames: [] as Game[],
      recentDevlogs: [] as Devlog[],
    };
  }

  try {
    const db = getDb();
    const [allGames, allDevlogs, allSkills, configRows] = await Promise.all([
      db.select().from(games).orderBy(desc(games.updatedAt)),
      db.select().from(devlogs).orderBy(desc(devlogs.updatedAt)),
      db.select().from(skills),
      db.select().from(siteConfig).where(eq(siteConfig.id, 1)).limit(1),
    ]);

    return {
      dbConnected: true,
      dbError: null as string | null,
      totalGames: allGames.length,
      publishedGames: allGames.filter((g) => g.isPublished).length,
      featuredGames: allGames.filter((g) => g.isFeatured).length,
      totalDevlogs: allDevlogs.length,
      publishedDevlogs: allDevlogs.filter((d) => d.status === "PUBLISHED")
        .length,
      totalSkills: allSkills.length,
      maintenanceMode: configRows[0]?.maintenanceMode ?? false,
      recentGames: allGames.slice(0, 5),
      recentDevlogs: allDevlogs.slice(0, 5),
    };
  } catch (err) {
    return {
      dbConnected: false,
      dbError:
        err instanceof Error ? err.message : "Gagal terhubung ke Neon DB",
      totalGames: 0,
      publishedGames: 0,
      featuredGames: 0,
      totalDevlogs: 0,
      publishedDevlogs: 0,
      totalSkills: 0,
      maintenanceMode: false,
      recentGames: [] as Game[],
      recentDevlogs: [] as Devlog[],
    };
  }
}

export async function getAllGamesAdmin(): Promise<Game[]> {
  if (!isDatabaseConfigured()) return [];
  const db = getDb();
  return db
    .select()
    .from(games)
    .orderBy(desc(games.isFeatured), asc(games.sortOrder), desc(games.createdAt));
}

export async function getGameByIdAdmin(id: string): Promise<Game | null> {
  if (!isDatabaseConfigured()) return null;
  const db = getDb();
  const [row] = await db.select().from(games).where(eq(games.id, id)).limit(1);
  return row ?? null;
}

export async function getAllDevlogsAdmin(): Promise<DevlogWithGame[]> {
  if (!isDatabaseConfigured()) return [];
  const db = getDb();
  const rows = await db
    .select({
      devlog: devlogs,
      gameTitle: games.title,
      gameSlug: games.slug,
    })
    .from(devlogs)
    .leftJoin(games, eq(devlogs.gameId, games.id))
    .orderBy(desc(devlogs.updatedAt));

  return rows.map((r) => ({
    ...r.devlog,
    gameTitle: r.gameTitle,
    gameSlug: r.gameSlug,
  }));
}

export async function getDevlogByIdAdmin(id: string): Promise<Devlog | null> {
  if (!isDatabaseConfigured()) return null;
  const db = getDb();
  const [row] = await db
    .select()
    .from(devlogs)
    .where(eq(devlogs.id, id))
    .limit(1);
  return row ?? null;
}

export async function getCharacterProfileAdmin(): Promise<CharacterProfile> {
  if (!isDatabaseConfigured()) return DEFAULT_CHARACTER_PROFILE;
  const db = getDb();
  const [row] = await db
    .select()
    .from(characterProfile)
    .where(eq(characterProfile.id, 1))
    .limit(1);
  return row ?? DEFAULT_CHARACTER_PROFILE;
}

export async function getAllSkillsAdmin(): Promise<Skill[]> {
  if (!isDatabaseConfigured()) return [];
  const db = getDb();
  return db
    .select()
    .from(skills)
    .orderBy(asc(skills.sortOrder), desc(skills.level));
}

export async function getAllExperiencesAdmin(): Promise<Experience[]> {
  if (!isDatabaseConfigured()) return [];
  const db = getDb();
  return db
    .select()
    .from(experiences)
    .orderBy(asc(experiences.sortOrder), desc(experiences.createdAt));
}

export async function getAllAchievementsAdmin(): Promise<Achievement[]> {
  if (!isDatabaseConfigured()) return [];
  const db = getDb();
  return db
    .select()
    .from(achievements)
    .orderBy(asc(achievements.sortOrder), desc(achievements.createdAt));
}

export async function getSiteConfigAdmin(): Promise<SiteConfig> {
  if (!isDatabaseConfigured()) return DEFAULT_SITE_CONFIG;
  const db = getDb();
  const [row] = await db
    .select()
    .from(siteConfig)
    .where(eq(siteConfig.id, 1))
    .limit(1);
  return row ?? DEFAULT_SITE_CONFIG;
}
