import { useEffect } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Trophy, Medal, Target, Zap, Crown, TrendingUp, Calendar, Award } from "lucide-react";

export default function Profile() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: userSessions } = useQuery({
    queryKey: ["/api/sessions/user"],
    enabled: isAuthenticated,
  });

  const { data: userChallenges } = useQuery({
    queryKey: ["/api/user-challenges"],
    enabled: isAuthenticated,
  });

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen pt-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gaming-cyan mx-auto mb-4"></div>
          <p className="text-slate-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  const levelProgress = ((user.xp % 1000) / 1000) * 100; // Assuming 1000 XP per level
  const nextLevelXP = (user.level * 1000) - user.xp;
  const winRate = user.totalBattles > 0 ? Math.round((user.battlesWon / user.totalBattles) * 100) : 0;

  const achievements = [
    {
      title: "First Steps",
      description: "Complete your first battle",
      icon: <Target className="text-gaming-cyan" />,
      unlocked: user.totalBattles > 0,
    },
    {
      title: "Battle Veteran",
      description: "Win 10 battles",
      icon: <Medal className="text-gaming-amber" />,
      unlocked: user.battlesWon >= 10,
    },
    {
      title: "Challenge Seeker",
      description: "Complete 5 challenges",
      icon: <Trophy className="text-gaming-emerald" />,
      unlocked: user.challengesCompleted >= 5,
    },
    {
      title: "Arena Master",
      description: "Reach level 10",
      icon: <Crown className="text-gaming-red" />,
      unlocked: user.level >= 10,
    },
  ];

  return (
    <div className="min-h-screen pt-8">
      {/* Profile Header */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gaming-slate/50 border border-gaming-blue/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Profile Info */}
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-gaming-cyan bg-gaming-dark flex items-center justify-center overflow-hidden">
                    {user.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt="User Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl">👤</span>
                    )}
                  </div>
                  
                  <h3 className="font-gaming text-xl font-bold text-gaming-cyan mb-2">
                    {user.firstName || "Arena Player"}
                  </h3>
                  
                  <Badge variant="secondary" className="mb-4">
                    Level {user.level} • Arena {user.level < 5 ? "Rookie" : user.level < 15 ? "Veteran" : "Champion"}
                  </Badge>
                  
                  <div className="bg-gaming-dark rounded-lg p-3">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Level Progress</span>
                      <span className="text-gaming-cyan">{user.xp % 1000}/1000 XP</span>
                    </div>
                    <Progress value={levelProgress} className="h-2 bg-gaming-slate">
                      <div 
                        className="h-full bg-gradient-to-r from-gaming-blue to-gaming-cyan rounded-full transition-all duration-300"
                        style={{ width: `${levelProgress}%` }}
                      />
                    </Progress>
                    <p className="text-xs text-slate-400 mt-1">
                      {nextLevelXP} XP to next level
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="md:col-span-2">
                  <h4 className="font-gaming text-lg font-bold mb-4 text-slate-200">
                    Battle Statistics
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 }}
                      className="bg-gaming-dark rounded-lg p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-gaming-emerald mb-1">
                        {user.battlesWon}
                      </div>
                      <div className="text-sm text-slate-400">Battles Won</div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="bg-gaming-dark rounded-lg p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-gaming-cyan mb-1">
                        {user.totalBattles}
                      </div>
                      <div className="text-sm text-slate-400">Total Battles</div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="bg-gaming-dark rounded-lg p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-gaming-amber mb-1">
                        {user.challengesCompleted}
                      </div>
                      <div className="text-sm text-slate-400">Challenges</div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="bg-gaming-dark rounded-lg p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-gaming-red mb-1">
                        {winRate}%
                      </div>
                      <div className="text-sm text-slate-400">Win Rate</div>
                    </motion.div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center bg-gaming-dark rounded-lg p-3">
                      <TrendingUp className="text-gaming-cyan mr-2" size={16} />
                      <div>
                        <div className="font-semibold">Total XP</div>
                        <div className="text-slate-400">{user.xp.toLocaleString()}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center bg-gaming-dark rounded-lg p-3">
                      <Calendar className="text-gaming-emerald mr-2" size={16} />
                      <div>
                        <div className="font-semibold">Member Since</div>
                        <div className="text-slate-400">
                          {new Date(user.createdAt || '').toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-gaming text-2xl font-bold mb-8 text-gaming-cyan">
            Achievements
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`border transition-all ${
                  achievement.unlocked 
                    ? 'bg-gaming-dark border-gaming-emerald/30 hover:border-gaming-emerald' 
                    : 'bg-gaming-slate/30 border-gaming-slate opacity-60'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <div className={`mr-4 ${achievement.unlocked ? '' : 'grayscale'}`}>
                        {achievement.icon}
                      </div>
                      <div>
                        <h3 className={`font-semibold ${
                          achievement.unlocked ? 'text-slate-100' : 'text-slate-400'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className="text-sm text-slate-400">
                          {achievement.description}
                        </p>
                      </div>
                      {achievement.unlocked && (
                        <div className="ml-auto">
                          <Award className="text-gaming-emerald" size={20} />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-12 px-4 bg-gaming-slate/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-gaming text-2xl font-bold mb-8 text-gaming-cyan">
            Recent Activity
          </h2>
          
          <div className="space-y-4">
            {userSessions?.slice(0, 5).map((session: any, index: number) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gaming-dark border border-gaming-blue/30">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gaming-slate rounded-lg flex items-center justify-center mr-4">
                          <Zap className="text-gaming-cyan" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-100">
                            {session.gameMode.charAt(0).toUpperCase() + session.gameMode.slice(1)} Mode Battle
                          </h3>
                          <p className="text-sm text-slate-400">
                            {session.picks?.length || 0} picks, {session.bans?.length || 0} bans
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={session.isCompleted ? "default" : "secondary"}>
                          {session.isCompleted ? "Completed" : "In Progress"}
                        </Badge>
                        <p className="text-xs text-slate-400 mt-1">
                          {new Date(session.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )) ?? (
              <Card className="bg-gaming-dark border border-gaming-blue/30">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl mb-4">⚔️</div>
                  <h3 className="font-gaming text-lg font-bold mb-2 text-gaming-cyan">
                    No Recent Activity
                  </h3>
                  <p className="text-slate-400">
                    Start your first battle to see your activity here!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
