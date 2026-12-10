import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Enums
export const gameStatusEnum = pgEnum("game_status", [
  "RELEASED",
  "IN_PROGRESS",
  "GAME_JAM",
  "PROTOTYPE",
]);

export const devlogStatusEnum = pgEnum("devlog_status", ["DRAFT", "PUBLISHED"]);

export const skillCategoryEnum = pgEnum("skill_category", [
  "ENGINE",
  "LANGUAGE",
  "ART_AUDIO",
  "TOOL",
]);

export const experienceKindEnum = pgEnum("experience_kind", [
  "WORK",
  "EDUCATION",
  "ORGANIZATION",
]);

export const achievementIconEnum = pgEnum("achievement_icon", [
  "TROPHY",
  "MEDAL",
  "CROWN",
  "STAR",
]);

// 1. Games Table (Game Cartridge Gallery)
export const games = pgTable("games", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  tagline: text("tagline").notNull().default(""),
  description: text("description").notNull().default(""),
  coverUrl: text("cover_url").notNull().default(""),
  galleryUrls: jsonb("gallery_urls").$type<string[]>().notNull().default([]),
  engine: text("engine").notNull().default(""),
  tools: jsonb("tools").$type<string[]>().notNull().default([]),
  genres: jsonb("genres").$type<string[]>().notNull().default([]),
  controls: text("controls").notNull().default(""),
  status: gameStatusEnum("status").notNull().default("IN_PROGRESS"),
  playUrl: text("play_url").notNull().default(""),
  downloadUrl: text("download_url").notNull().default(""),
  itchUrl: text("itch_url").notNull().default(""),
  githubUrl: text("github_url").notNull().default(""),
  isFeatured: boolean("is_featured").notNull().default(false),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  releasedAt: timestamp("released_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// 2. Devlogs Table (Quest Log & Changelog)
export const devlogs = pgTable("devlogs", {
  id: uuid("id").defaultRandom().primaryKey(),
  gameId: uuid("game_id").references(() => games.id, { onDelete: "set null" }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  versionLabel: text("version_label").notNull().default("Devlog #01"),
  excerpt: text("excerpt").notNull().default(""),
  contentMd: text("content_md").notNull().default(""),
  coverUrl: text("cover_url").notNull().default(""),
  status: devlogStatusEnum("status").notNull().default("DRAFT"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// 3. Character Profile Table (Singleton id = 1)
export const characterProfile = pgTable("character_profile", {
  id: integer("id").primaryKey().default(1),
  displayName: text("display_name").notNull().default("PLAYER ONE"),
  classTitle: text("class_title").notNull().default("Indie Game Developer"),
  level: integer("level").notNull().default(1),
  bio: text("bio").notNull().default(""),
  avatarUrl: text("avatar_url").notNull().default(""),
  location: text("location").notNull().default(""),
  availabilityStatus: text("availability_status")
    .notNull()
    .default("Open for Collabs"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// 4. Skills Table (Skill Tree / Inventory Tools)
export const skills = pgTable("skills", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: skillCategoryEnum("category").notNull().default("ENGINE"),
  level: integer("level").notNull().default(50),
  iconUrl: text("icon_url").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// 5. Site & Social Config Table (Singleton id = 1)
export const siteConfig = pgTable("site_config", {
  id: integer("id").primaryKey().default(1),
  siteTitle: text("site_title").notNull().default("PIXEL FORGE // Game Dev Portfolio"),
  startScreenHeading: text("start_screen_heading").notNull().default("PIXEL FORGE"),
  startScreenSubtitle: text("start_screen_subtitle")
    .notNull()
    .default("Crafting retro-inspired worlds, tight mechanics, and tiny playable experiments."),
  bgmUrl: text("bgm_url").notNull().default(""),
  sfxHoverUrl: text("sfx_hover_url").notNull().default(""),
  sfxClickUrl: text("sfx_click_url").notNull().default(""),
  bgmDefaultOn: boolean("bgm_default_on").notNull().default(true),
  sfxDefaultOn: boolean("sfx_default_on").notNull().default(true),
  crtDefaultOn: boolean("crt_default_on").notNull().default(true),
  itchUrl: text("itch_url").notNull().default(""),
  githubUrl: text("github_url").notNull().default(""),
  linkedinUrl: text("linkedin_url").notNull().default(""),
  twitterUrl: text("twitter_url").notNull().default(""),
  contactEmail: text("contact_email").notNull().default(""),
  maintenanceMode: boolean("maintenance_mode").notNull().default(false),
  maintenanceMessage: text("maintenance_message")
    .notNull()
    .default("SAVE FILE UNDER MAINTENANCE. PLEASE CHECK BACK SOON!"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// 6. Background / Experience & Education Timeline
export const experiences = pgTable("experiences", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  kind: experienceKindEnum("kind").notNull().default("WORK"),
  period: text("period").notNull().default(""),
  description: text("description").notNull().default(""),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// 7. Trophy Room / Achievements & Awards
export const achievements = pgTable("achievements", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  event: text("event").notNull(),
  rank: text("rank").notNull().default("WINNER"),
  year: text("year").notNull().default("2026"),
  icon: achievementIconEnum("icon").notNull().default("TROPHY"),
  description: text("description").notNull().default(""),
  proofUrl: text("proof_url").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// Relations
export const gamesRelations = relations(games, ({ many }) => ({
  devlogs: many(devlogs),
}));

export const devlogsRelations = relations(devlogs, ({ one }) => ({
  game: one(games, {
    fields: [devlogs.gameId],
    references: [games.id],
  }),
}));

// Types
export type Game = typeof games.$inferSelect;
export type NewGame = typeof games.$inferInsert;
export type GameStatus = (typeof gameStatusEnum.enumValues)[number];

export type Devlog = typeof devlogs.$inferSelect;
export type NewDevlog = typeof devlogs.$inferInsert;
export type DevlogStatus = (typeof devlogStatusEnum.enumValues)[number];

export type CharacterProfile = typeof characterProfile.$inferSelect;
export type Skill = typeof skills.$inferSelect;
export type SkillCategory = (typeof skillCategoryEnum.enumValues)[number];
export type SiteConfig = typeof siteConfig.$inferSelect;
export type Experience = typeof experiences.$inferSelect;
export type ExperienceKind = (typeof experienceKindEnum.enumValues)[number];
export type Achievement = typeof achievements.$inferSelect;
export type AchievementIcon = (typeof achievementIconEnum.enumValues)[number];
