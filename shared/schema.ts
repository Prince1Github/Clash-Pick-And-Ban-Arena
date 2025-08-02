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
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  level: integer("level").default(1),
  xp: integer("xp").default(0),
  battlesWon: integer("battles_won").default(0),
  totalBattles: integer("total_battles").default(0),
  challengesCompleted: integer("challenges_completed").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const units = pgTable("units", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  type: varchar("type").notNull(), // 'troop', 'spell', 'hero', 'equipment'
  category: varchar("category").notNull(), // 'ground', 'air', 'damage', 'support', etc.
  imageUrl: varchar("image_url"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const challenges = pgTable("challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  difficulty: varchar("difficulty").notNull(), // 'easy', 'medium', 'hard', 'legendary'
  xpReward: integer("xp_reward").default(100),
  createdBy: varchar("created_by").references(() => users.id),
  isActive: boolean("is_active").default(true),
  votes: integer("votes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const pickBanSessions = pgTable("pick_ban_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  gameMode: varchar("game_mode").notNull(), // 'chaos', 'themed', 'hardcore', 'challenge', 'multiplayer'
  roomCode: varchar("room_code"), // For multiplayer sessions
  isMultiplayer: boolean("is_multiplayer").default(false),
  player1Id: varchar("player1_id").references(() => users.id),
  player2Id: varchar("player2_id").references(() => users.id),
  currentTurn: varchar("current_turn"), // player1 or player2
  phase: varchar("phase").default('picking'), // picking, banning, completed
  picks: jsonb("picks").$type<string[]>().default([]),
  bans: jsonb("bans").$type<string[]>().default([]),
  player1Picks: jsonb("player1_picks").$type<string[]>().default([]),
  player1Bans: jsonb("player1_bans").$type<string[]>().default([]),
  player2Picks: jsonb("player2_picks").$type<string[]>().default([]),
  player2Bans: jsonb("player2_bans").$type<string[]>().default([]),
  challengeId: varchar("challenge_id").references(() => challenges.id),
  deckOfFateCards: jsonb("deck_of_fate_cards").$type<string[]>().default([]),
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userChallenges = pgTable("user_challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  challengeId: varchar("challenge_id").references(() => challenges.id),
  progress: integer("progress").default(0),
  maxProgress: integer("max_progress").default(1),
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Deck of Fate cards for gameplay modifiers
export const deckOfFateCards = pgTable("deck_of_fate_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  effect: text("effect").notNull(), // JSON string describing the effect
  rarity: varchar("rarity").notNull(), // 'common', 'rare', 'epic', 'legendary'
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Battle rooms for multiplayer sessions
export const battleRooms = pgTable("battle_rooms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  roomCode: varchar("room_code").notNull().unique(),
  hostId: varchar("host_id").references(() => users.id),
  sessionId: varchar("session_id").references(() => pickBanSessions.id),
  maxPlayers: integer("max_players").default(2),
  currentPlayers: integer("current_players").default(1),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

// Leaderboard for tracking weird combos and wins
export const leaderboard = pgTable("leaderboard", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  sessionId: varchar("session_id").references(() => pickBanSessions.id),
  comboWeirdness: integer("combo_weirdness").default(0), // Algorithm-calculated weirdness score
  difficultyCompleted: varchar("difficulty_completed"),
  specialAchievement: varchar("special_achievement"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUnitSchema = createInsertSchema(units).omit({
  id: true,
  createdAt: true,
});

export const insertChallengeSchema = createInsertSchema(challenges).omit({
  id: true,
  createdAt: true,
});

export const insertPickBanSessionSchema = createInsertSchema(pickBanSessions).omit({
  id: true,
  createdAt: true,
});

export const insertUserChallengeSchema = createInsertSchema(userChallenges).omit({
  id: true,
  createdAt: true,
});

export const insertDeckOfFateCardSchema = createInsertSchema(deckOfFateCards).omit({
  id: true,
  createdAt: true,
});

export const insertBattleRoomSchema = createInsertSchema(battleRooms).omit({
  id: true,
  createdAt: true,
});

export const insertLeaderboardSchema = createInsertSchema(leaderboard).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Unit = typeof units.$inferSelect;
export type InsertUnit = z.infer<typeof insertUnitSchema>;
export type Challenge = typeof challenges.$inferSelect;
export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type PickBanSession = typeof pickBanSessions.$inferSelect;
export type InsertPickBanSession = z.infer<typeof insertPickBanSessionSchema>;
export type UserChallenge = typeof userChallenges.$inferSelect;
export type InsertUserChallenge = z.infer<typeof insertUserChallengeSchema>;
export type DeckOfFateCard = typeof deckOfFateCards.$inferSelect;
export type InsertDeckOfFateCard = z.infer<typeof insertDeckOfFateCardSchema>;
export type BattleRoom = typeof battleRooms.$inferSelect;
export type InsertBattleRoom = z.infer<typeof insertBattleRoomSchema>;
export type LeaderboardEntry = typeof leaderboard.$inferSelect;
export type InsertLeaderboard = z.infer<typeof insertLeaderboardSchema>;
