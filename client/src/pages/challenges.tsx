import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import ChallengeCard from "@/components/ChallengeCard";
import { Plus, Shuffle } from "lucide-react";
import { type Challenge } from "@shared/schema";

export default function Challenges() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [newChallenge, setNewChallenge] = useState({
    title: "",
    description: "",
    difficulty: "easy",
    xpReward: 100,
  });

  const { data: challenges, isLoading } = useQuery({
    queryKey: ["/api/challenges"],
    enabled: isAuthenticated,
  });

  const { data: userChallenges } = useQuery({
    queryKey: ["/api/user-challenges"],
    enabled: isAuthenticated,
  });

  const randomChallengeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("GET", "/api/challenges/random");
    },
    onSuccess: async (response) => {
      const challenge = await response.json();
      toast({
        title: "Random Challenge Selected!",
        description: challenge.title,
      });
      // Auto-scroll to the challenge in the list
      document.getElementById(`challenge-${challenge.id}`)?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to get random challenge. Please try again.",
        variant: "destructive",
      });
    },
  });

  const submitChallengeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/challenges", newChallenge);
    },
    onSuccess: async (response) => {
      const challenge = await response.json();
      queryClient.invalidateQueries({ queryKey: ["/api/challenges"] });
      setNewChallenge({
        title: "",
        description: "",
        difficulty: "easy",
        xpReward: 100,
      });
      setShowSubmitForm(false);
      toast({
        title: "Challenge Submitted!",
        description: "Your challenge has been added to the community pool.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to submit challenge. Please try again.",
        variant: "destructive",
      });
    },
  });

  const acceptChallengeMutation = useMutation({
    mutationFn: async (challengeId: string) => {
      return await apiRequest("POST", "/api/user-challenges/accept", { challengeId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-challenges"] });
      toast({
        title: "Challenge Accepted!",
        description: "Good luck completing this challenge!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to accept challenge. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getUserChallengeProgress = (challengeId: string) => {
    const userChallenge = userChallenges?.find((uc: any) => uc.challengeId === challengeId);
    return {
      progress: userChallenge?.progress || 0,
      maxProgress: userChallenge?.maxProgress || 1,
      isCompleted: userChallenge?.isCompleted || false,
    };
  };

  return (
    <div className="min-h-screen pt-8">
      {/* Header */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-gaming text-3xl md:text-4xl font-bold mb-4 text-gaming-cyan">
            Challenge Arena
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Accept epic challenges and push your skills to the limit!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => randomChallengeMutation.mutate()}
              disabled={randomChallengeMutation.isPending}
              className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
            >
              <Shuffle className="mr-2" />
              {randomChallengeMutation.isPending ? "Finding..." : "Random Challenge"}
            </Button>
            
            <Button
              variant="outline"
              onClick={() => setShowSubmitForm(!showSubmitForm)}
              className="border-gaming-amber text-gaming-amber hover:bg-gaming-amber hover:text-white font-bold py-3 px-6 rounded-lg"
            >
              <Plus className="mr-2" />
              Submit Challenge
            </Button>
          </div>
        </div>
      </section>

      {/* Submit Challenge Form */}
      {showSubmitForm && (
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-8 px-4 bg-gaming-slate/30"
        >
          <div className="max-w-2xl mx-auto">
            <Card className="bg-gaming-dark border border-gaming-blue/30">
              <CardContent className="p-6">
                <h3 className="font-gaming text-xl font-bold mb-4 text-gaming-cyan text-center">
                  Submit Your Challenge
                </h3>
                
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Challenge Title
                      </label>
                      <Input
                        value={newChallenge.title}
                        onChange={(e) => setNewChallenge({ ...newChallenge, title: e.target.value })}
                        placeholder="Enter challenge title"
                        className="bg-gaming-slate border-gaming-blue/30 text-slate-100"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Difficulty
                      </label>
                      <Select
                        value={newChallenge.difficulty}
                        onValueChange={(value) => setNewChallenge({ ...newChallenge, difficulty: value })}
                      >
                        <SelectTrigger className="bg-gaming-slate border-gaming-blue/30 text-slate-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="easy">Easy (100 XP)</SelectItem>
                          <SelectItem value="medium">Medium (200 XP)</SelectItem>
                          <SelectItem value="hard">Hard (400 XP)</SelectItem>
                          <SelectItem value="legendary">Legendary (1000 XP)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Description
                    </label>
                    <Textarea
                      value={newChallenge.description}
                      onChange={(e) => setNewChallenge({ ...newChallenge, description: e.target.value })}
                      placeholder="Describe your challenge..."
                      rows={3}
                      className="bg-gaming-slate border-gaming-blue/30 text-slate-100"
                    />
                  </div>
                  
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={() => submitChallengeMutation.mutate()}
                      disabled={!newChallenge.title || !newChallenge.description || submitChallengeMutation.isPending}
                      className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-2 px-6 rounded-lg"
                    >
                      <Plus className="mr-2" />
                      {submitChallengeMutation.isPending ? "Submitting..." : "Submit Challenge"}
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={() => setShowSubmitForm(false)}
                      className="border-gaming-red text-gaming-red hover:bg-gaming-red hover:text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>
      )}

      {/* Challenges Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-gaming text-2xl font-bold mb-8 text-gaming-cyan">
            Active Challenges
          </h2>
          
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-gaming-dark border border-gaming-blue/30 rounded-xl p-6 animate-pulse">
                  <div className="h-4 bg-gaming-slate rounded mb-4"></div>
                  <div className="h-6 bg-gaming-slate rounded mb-3"></div>
                  <div className="h-12 bg-gaming-slate rounded mb-4"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gaming-slate rounded w-16"></div>
                    <div className="h-8 bg-gaming-slate rounded w-16"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : challenges && challenges.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.map((challenge: Challenge, index: number) => {
                const { progress, maxProgress, isCompleted } = getUserChallengeProgress(challenge.id);
                return (
                  <motion.div
                    key={challenge.id}
                    id={`challenge-${challenge.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ChallengeCard
                      challenge={challenge}
                      onAccept={(challengeId) => acceptChallengeMutation.mutate(challengeId)}
                      progress={progress}
                      maxProgress={maxProgress}
                      isCompleted={isCompleted}
                    />
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <Card className="bg-gaming-dark border border-gaming-blue/30">
              <CardContent className="p-12 text-center">
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="font-gaming text-xl font-bold mb-4 text-gaming-cyan">
                  No Active Challenges
                </h3>
                <p className="text-slate-400 mb-6">
                  Be the first to submit a challenge to the community!
                </p>
                <Button
                  onClick={() => setShowSubmitForm(true)}
                  className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-2 px-6 rounded-lg"
                >
                  <Plus className="mr-2" />
                  Submit First Challenge
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 px-4 bg-gaming-slate/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-gaming text-2xl font-bold mb-8 text-center text-gaming-cyan">
            Challenge Tips
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Start Small",
                description: "Begin with easy challenges to build momentum and earn your first XP rewards.",
                icon: "🎯"
              },
              {
                title: "Be Creative",
                description: "Submit unique challenges that test unconventional strategies and army compositions.",
                icon: "💡"
              },
              {
                title: "Track Progress",
                description: "Monitor your challenge completion rate and aim for consistent improvement.",
                icon: "📈"
              },
              {
                title: "Community First",
                description: "Vote for challenges that are fun, fair, and engaging for all skill levels.",
                icon: "👥"
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="bg-gaming-dark border border-gaming-blue/30 hover:border-gaming-cyan transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <span className="text-3xl mr-4">{tip.icon}</span>
                      <h3 className="font-gaming text-lg font-bold text-gaming-cyan">
                        {tip.title}
                      </h3>
                    </div>
                    <p className="text-slate-400">
                      {tip.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
