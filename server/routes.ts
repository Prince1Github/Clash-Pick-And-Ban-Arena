import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertChallengeSchema, insertPickBanSessionSchema } from "@shared/schema";
import { z } from "zod";

// Utility functions
function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ123456789'; // Avoiding confusing chars like I, O, 0
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function calculateComboWeirdness(picks: string[], bans: string[]): number {
  // Simple scoring algorithm - can be enhanced based on unit synergies
  let score = 0;
  
  // Base score for number of units
  score += picks.length * 10;
  
  // Bonus for diverse unit types (simplified for now)
  const uniqueTypes = new Set(picks.map(pick => pick.split('-')[0]));
  score += uniqueTypes.size * 15;
  
  // Random factor for "weirdness"
  score += Math.floor(Math.random() * 20);
  
  return score;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Units routes
  app.get('/api/units', async (req, res) => {
    try {
      const type = req.query.type as string;
      const units = type 
        ? await storage.getUnitsByType(type)
        : await storage.getAllUnits();
      res.json(units);
    } catch (error) {
      console.error("Error fetching units:", error);
      res.status(500).json({ message: "Failed to fetch units" });
    }
  });

  // Challenges routes
  app.get('/api/challenges', async (req, res) => {
    try {
      const challenges = await storage.getActiveChallenges();
      res.json(challenges);
    } catch (error) {
      console.error("Error fetching challenges:", error);
      res.status(500).json({ message: "Failed to fetch challenges" });
    }
  });

  app.get('/api/challenges/random', async (req, res) => {
    try {
      const challenges = await storage.getActiveChallenges();
      if (challenges.length === 0) {
        return res.status(404).json({ message: "No active challenges found" });
      }
      const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
      res.json(randomChallenge);
    } catch (error) {
      console.error("Error fetching random challenge:", error);
      res.status(500).json({ message: "Failed to fetch random challenge" });
    }
  });

  app.post('/api/challenges', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const challengeData = insertChallengeSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      
      const challenge = await storage.createChallenge(challengeData);
      res.status(201).json(challenge);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid challenge data", errors: error.errors });
      }
      console.error("Error creating challenge:", error);
      res.status(500).json({ message: "Failed to create challenge" });
    }
  });

  // Pick/Ban Session routes
  app.post('/api/sessions/randomize', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { gameMode, numPicks = 3, numBans = 2 } = req.body;
      
      // Get all units for randomization
      const allUnits = await storage.getAllUnits();
      if (allUnits.length < numPicks + numBans) {
        return res.status(400).json({ message: "Not enough units available for randomization" });
      }

      // Shuffle and select picks and bans
      const shuffled = allUnits.sort(() => Math.random() - 0.5);
      const picks = shuffled.slice(0, numPicks).map(unit => unit.id);
      const bans = shuffled.slice(numPicks, numPicks + numBans).map(unit => unit.id);

      const sessionData = {
        userId,
        gameMode: gameMode || 'chaos',
        picks,
        bans,
      };

      const session = await storage.createPickBanSession(sessionData);
      
      // Update user stats
      const user = await storage.getUser(userId);
      if (user) {
        await storage.updateUserStats(userId, {
          totalBattles: (user.totalBattles || 0) + 1,
        });
      }

      res.status(201).json(session);
    } catch (error) {
      console.error("Error creating randomized session:", error);
      res.status(500).json({ message: "Failed to create randomized session" });
    }
  });

  app.get('/api/sessions/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const sessions = await storage.getUserSessions(userId);
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching user sessions:", error);
      res.status(500).json({ message: "Failed to fetch user sessions" });
    }
  });

  // User Challenge routes
  app.get('/api/user-challenges', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userChallenges = await storage.getUserChallenges(userId);
      res.json(userChallenges);
    } catch (error) {
      console.error("Error fetching user challenges:", error);
      res.status(500).json({ message: "Failed to fetch user challenges" });
    }
  });

  app.post('/api/user-challenges/accept', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { challengeId } = req.body;
      
      const challenge = await storage.getChallengeById(challengeId);
      if (!challenge) {
        return res.status(404).json({ message: "Challenge not found" });
      }

      const userChallenge = await storage.createUserChallenge({
        userId,
        challengeId,
        maxProgress: 1, // Default, could be dynamic based on challenge type
      });

      res.status(201).json(userChallenge);
    } catch (error) {
      console.error("Error accepting challenge:", error);
      res.status(500).json({ message: "Failed to accept challenge" });
    }
  });

  // User stats routes
  app.post('/api/user/complete-battle', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { won } = req.body;
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const updatedStats = {
        battlesWon: won ? (user.battlesWon || 0) + 1 : (user.battlesWon || 0),
        xp: (user.xp || 0) + (won ? 50 : 25), // XP for completing battles
      };

      const updatedUser = await storage.updateUserStats(userId, updatedStats);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating battle stats:", error);
      res.status(500).json({ message: "Failed to update battle stats" });
    }
  });

  // Deck of Fate endpoints
  app.get("/api/deck-of-fate", isAuthenticated, async (req: any, res) => {
    try {
      const cards = await storage.getAllDeckOfFateCards();
      res.json(cards);
    } catch (error) {
      console.error("Error fetching deck of fate cards:", error);
      res.status(500).json({ message: "Failed to fetch cards" });
    }
  });

  app.get("/api/deck-of-fate/random/:count", isAuthenticated, async (req: any, res) => {
    try {
      const count = parseInt(req.params.count) || 3;
      const cards = await storage.getRandomDeckOfFateCards(Math.min(count, 10));
      res.json(cards);
    } catch (error) {
      console.error("Error fetching random cards:", error);
      res.status(500).json({ message: "Failed to fetch random cards" });
    }
  });

  // Battle Room endpoints
  app.post("/api/battle-rooms/create", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const roomCode = generateRoomCode();
      
      const battleRoom = await storage.createBattleRoom({
        roomCode,
        hostId: userId,
        maxPlayers: 2,
        currentPlayers: 1,
        isActive: true,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour expiry
      });

      res.json(battleRoom);
    } catch (error) {
      console.error("Error creating battle room:", error);
      res.status(500).json({ message: "Failed to create battle room" });
    }
  });

  app.post("/api/battle-rooms/join", isAuthenticated, async (req: any, res) => {
    try {
      const { roomCode } = req.body;
      const userId = req.user.claims.sub;

      const room = await storage.joinBattleRoom(roomCode, userId);
      if (!room) {
        return res.status(404).json({ message: "Room not found or full" });
      }

      res.json(room);
    } catch (error) {
      console.error("Error joining battle room:", error);
      res.status(500).json({ message: "Failed to join battle room" });
    }
  });

  // Multiplayer session endpoints  
  app.post("/api/multiplayer/create", isAuthenticated, async (req: any, res) => {
    try {
      const { roomCode, gameMode } = req.body;
      const userId = req.user.claims.sub;

      const session = await storage.createMultiplayerSession({
        userId,
        gameMode,
        roomCode,
        isMultiplayer: true,
        player1Id: userId,
        currentTurn: 'player1',
        phase: 'picking',
        picks: [],
        bans: [],
        player1Picks: [],
        player1Bans: [],
        player2Picks: [],
        player2Bans: [],
        deckOfFateCards: [],
        isCompleted: false,
      });

      res.json(session);
    } catch (error) {
      console.error("Error creating multiplayer session:", error);
      res.status(500).json({ message: "Failed to create multiplayer session" });
    }
  });

  app.post("/api/multiplayer/:sessionId/pick", isAuthenticated, async (req: any, res) => {
    try {
      const { sessionId } = req.params;
      const { unitId } = req.body;
      const userId = req.user.claims.sub;

      const session = await storage.getMultiplayerSession(sessionId);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Determine which player is making the pick
      const isPlayer1 = session.player1Id === userId;
      const isPlayer2 = session.player2Id === userId;

      if (!isPlayer1 && !isPlayer2) {
        return res.status(403).json({ message: "Not a participant in this session" });
      }

      // Check if it's the player's turn
      const currentPlayer = session.currentTurn;
      if ((currentPlayer === 'player1' && !isPlayer1) || (currentPlayer === 'player2' && !isPlayer2)) {
        return res.status(400).json({ message: "Not your turn" });
      }

      // Update picks
      const updates: Partial<typeof session> = {};
      if (isPlayer1) {
        updates.player1Picks = [...(session.player1Picks || []), unitId];
        updates.currentTurn = 'player2';
      } else {
        updates.player2Picks = [...(session.player2Picks || []), unitId];
        updates.currentTurn = 'player1';
      }

      const updatedSession = await storage.updateMultiplayerSession(sessionId, updates);
      res.json(updatedSession);
    } catch (error) {
      console.error("Error making pick:", error);
      res.status(500).json({ message: "Failed to make pick" });
    }
  });

  app.post("/api/multiplayer/:sessionId/ban", isAuthenticated, async (req: any, res) => {
    try {
      const { sessionId } = req.params;
      const { unitId } = req.body;
      const userId = req.user.claims.sub;

      const session = await storage.getMultiplayerSession(sessionId);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Similar logic to pick but for bans
      const isPlayer1 = session.player1Id === userId;
      const isPlayer2 = session.player2Id === userId;

      if (!isPlayer1 && !isPlayer2) {
        return res.status(403).json({ message: "Not a participant in this session" });
      }

      const currentPlayer = session.currentTurn;
      if ((currentPlayer === 'player1' && !isPlayer1) || (currentPlayer === 'player2' && !isPlayer2)) {
        return res.status(400).json({ message: "Not your turn" });
      }

      const updates: Partial<typeof session> = {};
      if (isPlayer1) {
        updates.player1Bans = [...(session.player1Bans || []), unitId];
        updates.currentTurn = 'player2';
      } else {
        updates.player2Bans = [...(session.player2Bans || []), unitId];
        updates.currentTurn = 'player1';
      }

      const updatedSession = await storage.updateMultiplayerSession(sessionId, updates);
      res.json(updatedSession);
    } catch (error) {
      console.error("Error making ban:", error);
      res.status(500).json({ message: "Failed to make ban" });
    }
  });

  // Leaderboard endpoints
  app.get("/api/leaderboard", async (req: any, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const leaderboard = await storage.getLeaderboard(limit);
      res.json(leaderboard);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  app.get("/api/leaderboard/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entries = await storage.getUserLeaderboardEntries(userId);
      res.json(entries);
    } catch (error) {
      console.error("Error fetching user leaderboard:", error);
      res.status(500).json({ message: "Failed to fetch user leaderboard" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
