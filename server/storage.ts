import {
  users,
  units,
  challenges,
  pickBanSessions,
  userChallenges,
  deckOfFateCards,
  battleRooms,
  leaderboard,
  type User,
  type UpsertUser,
  type Unit,
  type InsertUnit,
  type Challenge,
  type InsertChallenge,
  type PickBanSession,
  type InsertPickBanSession,
  type UserChallenge,
  type InsertUserChallenge,
  type DeckOfFateCard,
  type BattleRoom,
  type InsertBattleRoom,
  type LeaderboardEntry,
  type InsertLeaderboard,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStats(userId: string, stats: Partial<User>): Promise<User | undefined>;
  
  // Unit operations
  getAllUnits(): Promise<Unit[]>;
  getUnitsByType(type: string): Promise<Unit[]>;
  createUnit(unit: InsertUnit): Promise<Unit>;
  
  // Challenge operations
  getAllChallenges(): Promise<Challenge[]>;
  getActiveChallenges(): Promise<Challenge[]>;
  getChallengeById(id: string): Promise<Challenge | undefined>;
  createChallenge(challenge: InsertChallenge): Promise<Challenge>;
  updateChallengeVotes(id: string, votes: number): Promise<Challenge | undefined>;
  
  // Pick/Ban Session operations
  createPickBanSession(session: InsertPickBanSession): Promise<PickBanSession>;
  getSessionById(id: string): Promise<PickBanSession | undefined>;
  getUserSessions(userId: string): Promise<PickBanSession[]>;
  updateSession(id: string, updates: Partial<PickBanSession>): Promise<PickBanSession | undefined>;
  
  // User Challenge operations
  getUserChallenges(userId: string): Promise<UserChallenge[]>;
  createUserChallenge(userChallenge: InsertUserChallenge): Promise<UserChallenge>;
  updateUserChallengeProgress(userId: string, challengeId: string, progress: number): Promise<UserChallenge | undefined>;
  completeUserChallenge(userId: string, challengeId: string): Promise<UserChallenge | undefined>;
  
  // Deck of Fate operations
  getAllDeckOfFateCards(): Promise<DeckOfFateCard[]>;
  getRandomDeckOfFateCards(count: number): Promise<DeckOfFateCard[]>;
  getDeckOfFateCardsByRarity(rarity: string): Promise<DeckOfFateCard[]>;
  
  // Battle Room operations
  createBattleRoom(battleRoom: InsertBattleRoom): Promise<BattleRoom>;
  getBattleRoomByCode(roomCode: string): Promise<BattleRoom | undefined>;
  joinBattleRoom(roomCode: string, userId: string): Promise<BattleRoom | undefined>;
  updateBattleRoom(roomId: string, updates: Partial<BattleRoom>): Promise<BattleRoom | undefined>;
  
  // Multiplayer Session operations
  createMultiplayerSession(session: InsertPickBanSession): Promise<PickBanSession>;
  updateMultiplayerSession(sessionId: string, updates: Partial<PickBanSession>): Promise<PickBanSession | undefined>;
  getMultiplayerSession(sessionId: string): Promise<PickBanSession | undefined>;
  
  // Leaderboard operations
  createLeaderboardEntry(entry: InsertLeaderboard): Promise<LeaderboardEntry>;
  getLeaderboard(limit?: number): Promise<LeaderboardEntry[]>;
  getUserLeaderboardEntries(userId: string): Promise<LeaderboardEntry[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStats(userId: string, stats: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...stats, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Unit operations
  async getAllUnits(): Promise<Unit[]> {
    return await db.select().from(units).orderBy(asc(units.name));
  }

  async getUnitsByType(type: string): Promise<Unit[]> {
    return await db.select().from(units).where(eq(units.type, type)).orderBy(asc(units.name));
  }

  async createUnit(unit: InsertUnit): Promise<Unit> {
    const [newUnit] = await db.insert(units).values(unit).returning();
    return newUnit;
  }

  // Challenge operations
  async getAllChallenges(): Promise<Challenge[]> {
    return await db.select().from(challenges).orderBy(desc(challenges.createdAt));
  }

  async getActiveChallenges(): Promise<Challenge[]> {
    return await db.select().from(challenges)
      .where(eq(challenges.isActive, true))
      .orderBy(desc(challenges.votes));
  }

  async getChallengeById(id: string): Promise<Challenge | undefined> {
    const [challenge] = await db.select().from(challenges).where(eq(challenges.id, id));
    return challenge;
  }

  async createChallenge(challenge: InsertChallenge): Promise<Challenge> {
    const [newChallenge] = await db.insert(challenges).values(challenge).returning();
    return newChallenge;
  }

  async updateChallengeVotes(id: string, votes: number): Promise<Challenge | undefined> {
    const [challenge] = await db
      .update(challenges)
      .set({ votes })
      .where(eq(challenges.id, id))
      .returning();
    return challenge;
  }

  // Pick/Ban Session operations
  async createPickBanSession(session: InsertPickBanSession): Promise<PickBanSession> {
    const [newSession] = await db.insert(pickBanSessions).values([session]).returning();
    return newSession;
  }

  async getSessionById(id: string): Promise<PickBanSession | undefined> {
    const [session] = await db.select().from(pickBanSessions).where(eq(pickBanSessions.id, id));
    return session;
  }

  async getUserSessions(userId: string): Promise<PickBanSession[]> {
    return await db.select().from(pickBanSessions)
      .where(eq(pickBanSessions.userId, userId))
      .orderBy(desc(pickBanSessions.createdAt));
  }

  async updateSession(id: string, updates: Partial<PickBanSession>): Promise<PickBanSession | undefined> {
    const [session] = await db
      .update(pickBanSessions)
      .set(updates)
      .where(eq(pickBanSessions.id, id))
      .returning();
    return session;
  }

  // User Challenge operations
  async getUserChallenges(userId: string): Promise<UserChallenge[]> {
    return await db.select().from(userChallenges)
      .where(eq(userChallenges.userId, userId))
      .orderBy(desc(userChallenges.createdAt));
  }

  async createUserChallenge(userChallenge: InsertUserChallenge): Promise<UserChallenge> {
    const [newUserChallenge] = await db.insert(userChallenges).values(userChallenge).returning();
    return newUserChallenge;
  }

  async updateUserChallengeProgress(userId: string, challengeId: string, progress: number): Promise<UserChallenge | undefined> {
    const [userChallenge] = await db
      .update(userChallenges)
      .set({ progress })
      .where(and(
        eq(userChallenges.userId, userId),
        eq(userChallenges.challengeId, challengeId)
      ))
      .returning();
    return userChallenge;
  }

  async completeUserChallenge(userId: string, challengeId: string): Promise<UserChallenge | undefined> {
    // First get the maxProgress value
    const currentChallenge = await db.select()
      .from(userChallenges)
      .where(and(
        eq(userChallenges.userId, userId),
        eq(userChallenges.challengeId, challengeId)
      ))
      .limit(1);
    
    if (currentChallenge.length === 0) return undefined;
    
    const [userChallenge] = await db
      .update(userChallenges)
      .set({ 
        isCompleted: true, 
        completedAt: new Date(),
        progress: currentChallenge[0].maxProgress
      })
      .where(and(
        eq(userChallenges.userId, userId),
        eq(userChallenges.challengeId, challengeId)
      ))
      .returning();
    return userChallenge;
  }

  // Deck of Fate operations
  async getAllDeckOfFateCards(): Promise<DeckOfFateCard[]> {
    return await db.select().from(deckOfFateCards).where(eq(deckOfFateCards.isActive, true));
  }

  async getRandomDeckOfFateCards(count: number): Promise<DeckOfFateCard[]> {
    const cards = await db.select().from(deckOfFateCards).where(eq(deckOfFateCards.isActive, true));
    const shuffled = cards.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  async getDeckOfFateCardsByRarity(rarity: string): Promise<DeckOfFateCard[]> {
    return await db.select().from(deckOfFateCards)
      .where(and(eq(deckOfFateCards.rarity, rarity), eq(deckOfFateCards.isActive, true)));
  }

  // Battle Room operations
  async createBattleRoom(battleRoom: InsertBattleRoom): Promise<BattleRoom> {
    const [newRoom] = await db.insert(battleRooms).values(battleRoom).returning();
    return newRoom;
  }

  async getBattleRoomByCode(roomCode: string): Promise<BattleRoom | undefined> {
    const [room] = await db.select().from(battleRooms)
      .where(and(eq(battleRooms.roomCode, roomCode), eq(battleRooms.isActive, true)));
    return room;
  }

  async joinBattleRoom(roomCode: string, userId: string): Promise<BattleRoom | undefined> {
    const room = await this.getBattleRoomByCode(roomCode);
    if (!room || room.currentPlayers >= room.maxPlayers) return undefined;

    const [updatedRoom] = await db.update(battleRooms)
      .set({ 
        currentPlayers: room.currentPlayers + 1,
      })
      .where(eq(battleRooms.id, room.id))
      .returning();
    return updatedRoom;
  }

  async updateBattleRoom(roomId: string, updates: Partial<BattleRoom>): Promise<BattleRoom | undefined> {
    const [updatedRoom] = await db.update(battleRooms)
      .set(updates)
      .where(eq(battleRooms.id, roomId))
      .returning();
    return updatedRoom;
  }

  // Multiplayer Session operations
  async createMultiplayerSession(session: InsertPickBanSession): Promise<PickBanSession> {
    const [newSession] = await db.insert(pickBanSessions).values(session).returning();
    return newSession;
  }

  async updateMultiplayerSession(sessionId: string, updates: Partial<PickBanSession>): Promise<PickBanSession | undefined> {
    const [updatedSession] = await db.update(pickBanSessions)
      .set(updates)
      .where(eq(pickBanSessions.id, sessionId))
      .returning();
    return updatedSession;
  }

  async getMultiplayerSession(sessionId: string): Promise<PickBanSession | undefined> {
    const [session] = await db.select().from(pickBanSessions).where(eq(pickBanSessions.id, sessionId));
    return session;
  }

  // Leaderboard operations
  async createLeaderboardEntry(entry: InsertLeaderboard): Promise<LeaderboardEntry> {
    const [newEntry] = await db.insert(leaderboard).values(entry).returning();
    return newEntry;
  }

  async getLeaderboard(limit: number = 50): Promise<LeaderboardEntry[]> {
    return await db.select({
      id: leaderboard.id,
      userId: leaderboard.userId,
      sessionId: leaderboard.sessionId,
      comboWeirdness: leaderboard.comboWeirdness,
      difficultyCompleted: leaderboard.difficultyCompleted,
      specialAchievement: leaderboard.specialAchievement,
      createdAt: leaderboard.createdAt,
      // Join with users to get user info
      userName: users.firstName,
      userEmail: users.email,
    })
    .from(leaderboard)
    .leftJoin(users, eq(leaderboard.userId, users.id))
    .orderBy(desc(leaderboard.comboWeirdness), desc(leaderboard.createdAt))
    .limit(limit);
  }

  async getUserLeaderboardEntries(userId: string): Promise<LeaderboardEntry[]> {
    return await db.select().from(leaderboard)
      .where(eq(leaderboard.userId, userId))
      .orderBy(desc(leaderboard.createdAt));
  }
}

export const storage = new DatabaseStorage();
