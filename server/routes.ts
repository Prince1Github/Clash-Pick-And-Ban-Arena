import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertChallengeSchema, insertPickBanSessionSchema } from "@shared/schema";
import { z } from "zod";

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

  const httpServer = createServer(app);
  return httpServer;
}
