import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Zap, 
  Shield, 
  Sword, 
  Crown, 
  Star,
  RefreshCw 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DeckOfFateCardProps {
  card: {
    id: string;
    name: string;
    description: string;
    effect: string;
    rarity: string;
  };
  isFlipped?: boolean;
  onFlip?: () => void;
}

const rarityConfig = {
  common: {
    color: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    gradient: "from-gray-400 to-gray-600",
    icon: Star
  },
  uncommon: {
    color: "bg-green-500/20 text-green-400 border-green-500/30", 
    gradient: "from-green-400 to-green-600",
    icon: Shield
  },
  rare: {
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    gradient: "from-blue-400 to-blue-600", 
    icon: Sword
  },
  epic: {
    color: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    gradient: "from-purple-400 to-purple-600",
    icon: Zap
  },
  legendary: {
    color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    gradient: "from-yellow-400 to-orange-500",
    icon: Crown
  }
};

export default function DeckOfFateCard({ card, isFlipped = true, onFlip }: DeckOfFateCardProps) {
  const config = rarityConfig[card.rarity as keyof typeof rarityConfig] || rarityConfig.common;
  const IconComponent = config.icon;

  return (
    <div className="relative w-64 h-80 cursor-pointer" onClick={onFlip}>
      <AnimatePresence mode="wait">
        {isFlipped ? (
          <motion.div
            key="front"
            initial={{ rotateY: 180 }}
            animate={{ rotateY: 0 }}
            exit={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Card className={`h-full border-2 bg-gradient-to-br from-card to-card/80 hover:shadow-lg transition-all duration-300 ${config.color}`}>
              <CardContent className="p-4 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <Badge className={config.color}>
                    <IconComponent className="w-3 h-3 mr-1" />
                    {card.rarity.charAt(0).toUpperCase() + card.rarity.slice(1)}
                  </Badge>
                  <Sparkles className="w-5 h-5 text-muted-foreground" />
                </div>

                {/* Card Name */}
                <h3 className={`text-xl font-bold text-center mb-4 bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
                  {card.name}
                </h3>

                {/* Card Art Placeholder */}
                <div className={`flex-1 rounded-lg bg-gradient-to-br ${config.gradient} opacity-20 flex items-center justify-center mb-4`}>
                  <IconComponent className="w-16 h-16 text-white/40" />
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <p className="text-sm text-center text-muted-foreground">
                    {card.description}
                  </p>
                  
                  {/* Effect Details */}
                  <div className="p-2 bg-background/50 rounded border border-border/50">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold">Effect:</span>
                      <br />
                      {getEffectDescription(card.effect)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ rotateY: 180 }}
            animate={{ rotateY: 0 }}
            exit={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Card className="h-full border-2 border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-blue-900/20 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-4 h-full flex flex-col items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                    Deck of Fate
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Click to reveal the card's mystical power
                  </p>
                  <div className="flex justify-center">
                    <RefreshCw className="w-4 h-4 text-muted-foreground animate-spin" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function getEffectDescription(effectJson: string): string {
  try {
    const effect = JSON.parse(effectJson);
    
    switch (effect.type) {
      case "spell_multiplier":
        return `All spell effects are multiplied by ${effect.value}x`;
      case "restrict_category":
        return `Only ${effect.allowed.join(', ')} units can be picked`;
      case "ban_type":
        return `${effect.banned.join(', ')} units are banned from this battle`;
      case "require_type":
        return `Must pick at least ${effect.min} ${effect.required.join(' or ')} unit(s)`;
      case "unit_boost":
        return `${effect.unit} deals ${effect.multiplier}x damage`;
      case "ignore_bans":
        return "All bans are ignored - pure chaos!";
      case "restrict_units":
        return `Only these units allowed: ${effect.allowed.join(', ')}`;
      case "require_category":
        return `Must include ${effect.min} ${effect.required.join(' or ')} unit(s)`;
      default:
        return "Special battle modifier active";
    }
  } catch {
    return "Special battle modifier active";
  }
}