import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Target, Crown, Flame } from "lucide-react";
import { type Challenge } from "@shared/schema";

interface ChallengeCardProps {
  challenge: Challenge;
  onAccept?: (challengeId: string) => void;
  progress?: number;
  maxProgress?: number;
  isCompleted?: boolean;
}

export default function ChallengeCard({
  challenge,
  onAccept,
  progress = 0,
  maxProgress = 1,
  isCompleted = false
}: ChallengeCardProps) {
  const getDifficultyConfig = (difficulty: string) => {
    const configs = {
      easy: {
        color: 'bg-gaming-cyan text-gaming-dark',
        icon: <Target className="text-gaming-cyan text-xl" />,
        borderColor: 'border-gaming-cyan/30 hover:border-gaming-cyan'
      },
      medium: {
        color: 'bg-gaming-amber text-gaming-dark',
        icon: <Star className="text-gaming-amber text-xl" />,
        borderColor: 'border-gaming-amber/30 hover:border-gaming-amber'
      },
      hard: {
        color: 'bg-gaming-emerald text-gaming-dark',
        icon: <Flame className="text-gaming-emerald text-xl" />,
        borderColor: 'border-gaming-emerald/30 hover:border-gaming-emerald'
      },
      legendary: {
        color: 'bg-gaming-red text-white',
        icon: <Crown className="text-gaming-red text-xl" />,
        borderColor: 'border-gaming-red/30 hover:border-gaming-red'
      }
    };
    return configs[difficulty as keyof typeof configs] || configs.easy;
  };

  const difficultyConfig = getDifficultyConfig(challenge.difficulty);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    >
      <Card className={`bg-gaming-dark border transition-all card-hover ${difficultyConfig.borderColor}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Badge className={`${difficultyConfig.color} px-3 py-1 text-sm font-bold uppercase`}>
              {challenge.difficulty}
            </Badge>
            {difficultyConfig.icon}
          </div>
          
          <h3 className="font-gaming text-lg font-bold mb-3 text-slate-100">
            {challenge.title}
          </h3>
          
          <p className="text-slate-400 text-sm mb-4 leading-relaxed">
            {challenge.description}
          </p>
          
          <div className="flex justify-between items-center">
            <span className="text-gaming-emerald font-semibold">
              +{challenge.xpReward} XP
            </span>
            
            {progress > 0 || isCompleted ? (
              <div className="text-sm text-slate-400">
                <span className={`font-bold ${isCompleted ? 'text-gaming-emerald' : 'text-gaming-cyan'}`}>
                  {progress}/{maxProgress}
                </span> {isCompleted ? 'completed' : 'progress'}
              </div>
            ) : onAccept ? (
              <Button
                size="sm"
                className={`${difficultyConfig.color} hover:opacity-80 transition-opacity`}
                onClick={() => onAccept(challenge.id)}
              >
                Accept
              </Button>
            ) : null}
          </div>
          
          {progress > 0 && !isCompleted && (
            <div className="mt-4">
              <div className="w-full bg-gaming-slate rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-gaming-blue to-gaming-cyan h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(progress / maxProgress) * 100}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
