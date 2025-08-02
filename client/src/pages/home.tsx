import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Dice6, Users, Target, TrendingUp, Zap, Flame, Palette, Crown } from "lucide-react";
import GameModeCard from "@/components/GameModeCard";
import { GAME_MODES } from "@/data/units";
import { useState } from "react";

export default function Home() {
  const { user } = useAuth();
  const [selectedMode, setSelectedMode] = useState<string>("");

  const { data: userStats } = useQuery({
    queryKey: ["/api/auth/user"],
    enabled: !!user,
  });

  const { data: recentChallenges } = useQuery({
    queryKey: ["/api/challenges"],
  });

  return (
    <div className="min-h-screen pt-8">
      {/* Hero Section */}
      <section className="py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,<svg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'><g fill='none' fill-rule='evenodd'><g fill='%233b82f6' fill-opacity='0.1'><polygon points='30,0 60,30 30,60 0,30'/></g></g></svg>")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-gaming text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gaming-cyan">Welcome back,</span>{" "}
              <span className="text-slate-100">{user?.firstName || "Champion"}!</span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Ready to revolutionize your strategy? Choose your battle mode and let chaos guide your path to victory.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/randomizer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-glow"
                >
                  <Dice6 className="mr-2" />
                  Start Randomizer
                </Button>
              </Link>
              
              <Link href="/challenges">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-gaming-blue text-gaming-blue hover:bg-gaming-blue hover:text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300"
                >
                  <Target className="mr-2" />
                  Browse Challenges
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Level", value: userStats?.level || 1, icon: <TrendingUp className="text-gaming-cyan" /> },
              { label: "Total Battles", value: userStats?.totalBattles || 0, icon: <Zap className="text-gaming-amber" /> },
              { label: "Battles Won", value: userStats?.battlesWon || 0, icon: <Crown className="text-gaming-emerald" /> },
              { label: "Challenges", value: userStats?.challengesCompleted || 0, icon: <Target className="text-gaming-red" /> },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gaming-dark border border-gaming-blue/30 hover:border-gaming-cyan transition-all">
                  <CardContent className="p-4 text-center">
                    <div className="flex justify-center mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold text-slate-100 mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Game Modes */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-gaming text-3xl md:text-4xl font-bold text-center mb-12 text-gaming-cyan">
            Choose Your Battle Mode
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {GAME_MODES.map((mode) => (
              <GameModeCard
                key={mode.id}
                {...mode}
                onSelect={setSelectedMode}
                isSelected={selectedMode === mode.id}
              />
            ))}
          </div>
          
          {selectedMode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Link href={`/randomizer?mode=${selectedMode}`}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
                >
                  Start {GAME_MODES.find(m => m.id === selectedMode)?.name}
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Recent Challenges */}
      <section className="py-12 px-4 bg-gaming-slate/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-gaming text-2xl md:text-3xl font-bold text-gaming-cyan">
              Featured Challenges
            </h2>
            <Link href="/challenges">
              <Button variant="outline" className="border-gaming-blue text-gaming-blue hover:bg-gaming-blue hover:text-white">
                View All
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentChallenges?.slice(0, 3).map((challenge: any, index: number) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gaming-dark border border-gaming-blue/30 hover:border-gaming-cyan transition-all card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        challenge.difficulty === 'legendary' ? 'bg-gaming-red text-white' :
                        challenge.difficulty === 'hard' ? 'bg-gaming-emerald text-gaming-dark' :
                        challenge.difficulty === 'medium' ? 'bg-gaming-amber text-gaming-dark' :
                        'bg-gaming-cyan text-gaming-dark'
                      }`}>
                        {challenge.difficulty.toUpperCase()}
                      </span>
                      <div className="text-gaming-cyan">
                        {challenge.difficulty === 'legendary' ? <Crown /> :
                         challenge.difficulty === 'hard' ? <Flame /> :
                         challenge.difficulty === 'medium' ? <Zap /> :
                         <Target />}
                      </div>
                    </div>
                    
                    <h3 className="font-gaming text-lg font-bold mb-3 text-slate-100">
                      {challenge.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                      {challenge.description}
                    </p>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gaming-emerald font-semibold">
                        +{challenge.xpReward} XP
                      </span>
                      <Button size="sm" variant="outline" className="border-gaming-cyan text-gaming-cyan hover:bg-gaming-cyan hover:text-white">
                        Accept
                      </Button>
                    </div>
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
