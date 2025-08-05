import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  json,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const sessions = pgTable("sessions", {
  sid: varchar("sid").primaryKey(),
  sess: json("sess").notNull(),
  expire: timestamp("expire", { mode: "date" }).notNull(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").notNull().unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: text("profile_image_url"),
  level: integer("level").default(1),
  xp: integer("xp").default(0),
  totalBattles: integer("total_battles").default(0),
  battlesWon: integer("battles_won").default(0),
  challengesCompleted: integer("challenges_completed").default(0),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
});

export const challenges = pgTable("challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  difficulty: varchar("difficulty").notNull(),
  xpReward: integer("xp_reward").notNull(),
  createdBy: varchar("created_by").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  isActive: boolean("is_active").default(true),
});

export const userChallenges = pgTable("user_challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  challengeId: varchar("challenge_id").notNull(),
  progress: integer("progress").default(0),
  maxProgress: integer("max_progress").default(1),
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
});

export const pickBanSessions = pgTable("pick_ban_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  gameMode: varchar("game_mode").notNull(),
  picks: json("picks").notNull(),
  bans: json("bans").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
});

export const units = pgTable("units", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  type: varchar("type").notNull(),
  category: varchar("category").notNull(),
  rarity: varchar("rarity").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
});

export const deckOfFateCards = pgTable("deck_of_fate_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  effect: text("effect").notNull(),
  rarity: varchar("rarity").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
});

export const battleRooms = pgTable("battle_rooms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  roomCode: varchar("room_code").notNull().unique(),
  hostId: varchar("host_id").notNull(),
  maxPlayers: integer("max_players").notNull(),
  currentPlayers: integer("current_players").notNull(),
  isActive: boolean("is_active").default(true),
  expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
});

export const multiplayerSessions = pgTable("multiplayer_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  gameMode: varchar("game_mode").notNull(),
  roomCode: varchar("room_code").notNull(),
  isMultiplayer: boolean("is_multiplayer").default(true),
  player1Id: varchar("player1_id"),
  player2Id: varchar("player2_id"),
  currentTurn: varchar("current_turn"),
  phase: varchar("phase"),
  picks: json("picks"),
  bans: json("bans"),
  player1Picks: json("player1_picks"),
  player1Bans: json("player1_bans"),
  player2Picks: json("player2_picks"),
  player2Bans: json("player2_bans"),
  deckOfFateCards: json("deck_of_fate_cards"),
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
});

// Zod schemas for type safety
import { z } from "zod";

export const insertChallengeSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard", "legendary"]),
  xpReward: z.number().positive(),
  createdBy: z.string(),
});

export const insertPickBanSessionSchema = z.object({
  userId: z.string(),
  gameMode: z.string(),
  picks: z.array(z.string()),
  bans: z.array(z.string()),
});

export type Challenge = z.infer<typeof insertChallengeSchema> & {
  id: string;
  createdAt: Date;
  isActive: boolean;
};

export type Unit = {
  id: string;
  name: string;
  type: "troop" | "spell" | "hero" | "equipment" | "siege";
  category: string;
  rarity: "common" | "rare" | "epic" | "legendary";
};
