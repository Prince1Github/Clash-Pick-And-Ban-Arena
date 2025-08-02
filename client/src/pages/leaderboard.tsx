import { useQuery } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Zap, Crown, Swords, Target } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface LeaderboardEntry {
  id: string;
  userId: string;
  sessionId: string;
  comboWeirdness: number;
  difficultyCompleted: string;
  specialAchievement?: string;
  createdAt: string;
  userName?: string;
  userEmail?: string;
}

export default function Leaderboard() {
  const { user } = useAuth();
  
  const { data: leaderboard = [], isLoading } = useQuery<LeaderboardEntry[]>({
    queryKey: ["/api/leaderboard"],
  });

  const { data: userEntries = [] } = useQuery<LeaderboardEntry[]>({
    queryKey: ["/api/leaderboard/user"],
    enabled: !!user,
  });

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'chaos': return <Zap className="w-4 h-4" />;
      case 'hardcore': return <Swords className="w-4 h-4" />;
      case 'themed': return <Target className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'chaos': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'hardcore': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'themed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getWeirdnessLevel = (score: number) => {
    if (score >= 100) return { level: "Legendary", color: "bg-purple-500/20 text-purple-400" };
    if (score >= 80) return { level: "Epic", color: "bg-pink-500/20 text-pink-400" };
    if (score >= 60) return { level: "Rare", color: "bg-blue-500/20 text-blue-400" };
    if (score >= 40) return { level: "Uncommon", color: "bg-green-500/20 text-green-400" };
    return { level: "Common", color: "bg-gray-500/20 text-gray-400" };
  };

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className="w-8 h-8 text-yellow-500" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">
            Hall of Fame
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Celebrating the most creative and daring Clash commanders
        </p>
      </div>

      {/* Global Leaderboard */}
      <Card className="border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-orange-500/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            Global Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          {leaderboard.length === 0 ? (
            <div className="text-center py-8">
              <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No entries yet. Be the first to make history!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {leaderboard.slice(0, 10).map((entry, index) => {
                const weirdness = getWeirdnessLevel(entry.comboWeirdness);
                const isTopThree = index < 3;
                
                return (
                  <div
                    key={entry.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                      isTopThree
                        ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30'
                        : 'bg-card border-border hover:bg-accent/50'
                    }`}
                  >
                    {/* Rank */}
                    <div className="flex-shrink-0">
                      {index === 0 && (
                        <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                          <Crown className="w-4 h-4 text-yellow-900" />
                        </div>
                      )}
                      {index === 1 && (
                        <div className="w-8 h-8 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center text-gray-800 font-bold">
                          2
                        </div>
                      )}
                      {index === 2 && (
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center text-amber-100 font-bold">
                          3
                        </div>
                      )}
                      {index > 2 && (
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground font-semibold">
                          {index + 1}
                        </div>
                      )}
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">
                        {entry.userName || entry.userEmail?.split('@')[0] || 'Anonymous Commander'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Achievement Badge */}
                    {entry.specialAchievement && (
                      <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
                        {entry.specialAchievement}
                      </Badge>
                    )}

                    {/* Difficulty */}
                    <Badge className={getDifficultyColor(entry.difficultyCompleted)}>
                      {getDifficultyIcon(entry.difficultyCompleted)}
                      <span className="ml-1 capitalize">{entry.difficultyCompleted}</span>
                    </Badge>

                    {/* Weirdness Score */}
                    <div className="text-right">
                      <Badge className={weirdness.color}>
                        <Zap className="w-3 h-3 mr-1" />
                        {entry.comboWeirdness}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{weirdness.level}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Personal Best */}
      {user && userEntries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-blue-500" />
              Your Best Performances
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {userEntries.slice(0, 5).map((entry) => {
                const weirdness = getWeirdnessLevel(entry.comboWeirdness);
                
                return (
                  <div
                    key={entry.id}
                    className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={getDifficultyColor(entry.difficultyCompleted)}>
                          {getDifficultyIcon(entry.difficultyCompleted)}
                          <span className="ml-1 capitalize">{entry.difficultyCompleted}</span>
                        </Badge>
                        {entry.specialAchievement && (
                          <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
                            {entry.specialAchievement}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(entry.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={weirdness.color}>
                        <Zap className="w-3 h-3 mr-1" />
                        {entry.comboWeirdness}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{weirdness.level}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{leaderboard.length}</p>
                <p className="text-sm text-muted-foreground">Total Entries</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">
                  {leaderboard.length > 0 ? Math.max(...leaderboard.map(e => e.comboWeirdness)) : 0}
                </p>
                <p className="text-sm text-muted-foreground">Highest Weirdness</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{userEntries.length}</p>
                <p className="text-sm text-muted-foreground">Your Entries</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}