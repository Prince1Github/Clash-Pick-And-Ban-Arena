import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import SpinWheel from "@/components/SpinWheel";
import UnitCard from "@/components/UnitCard";
import GameModeCard from "@/components/GameModeCard";
import { GAME_MODES } from "@/data/units";
import { type Unit } from "@shared/schema";

export default function Randomizer() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  
  const [selectedMode, setSelectedMode] = useState("chaos");
  const [numPicks, setNumPicks] = useState(3);
  const [numBans, setNumBans] = useState(2);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentPicks, setCurrentPicks] = useState<Unit[]>([]);
  const [currentBans, setCurrentBans] = useState<Unit[]>([]);

  const { data: units } = useQuery({
    queryKey: ["/api/units"],
    enabled: isAuthenticated,
  });

  const randomizeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/sessions/randomize", {
        gameMode: selectedMode,
        numPicks,
        numBans,
      });
    },
    onSuccess: async (response) => {
      const session = await response.json();
      
      // Get the actual unit data for picks and bans
      if (units) {
        const picks = session.picks.map((id: string) => 
          units.find((unit: Unit) => unit.id === id)
        ).filter(Boolean);
        
        const bans = session.bans.map((id: string) => 
          units.find((unit: Unit) => unit.id === id)
        ).filter(Boolean);
        
        setCurrentPicks(picks);
        setCurrentBans(bans);
      }
      
      queryClient.invalidateQueries({ queryKey: ["/api/sessions/user"] });
      toast({
        title: "Battle Setup Complete!",
        description: `Generated ${numPicks} picks and ${numBans} bans for ${selectedMode} mode.`,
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
        description: "Failed to generate randomization. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    
    // Simulate spinning delay
    setTimeout(() => {
      randomizeMutation.mutate();
      setIsSpinning(false);
    }, 3000);
  };

  const resetResults = () => {
    setCurrentPicks([]);
    setCurrentBans([]);
  };

  return (
    <div className="min-h-screen pt-8">
      {/* Header */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-gaming text-3xl md:text-4xl font-bold mb-4 text-gaming-cyan">
            Battle Randomizer
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Spin the wheel of fate and discover your destiny!
          </p>
        </div>
      </section>

      {/* Game Mode Selection */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-gaming text-2xl font-bold mb-6 text-center text-gaming-cyan">
            Select Game Mode
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {GAME_MODES.map((mode) => (
              <GameModeCard
                key={mode.id}
                {...mode}
                onSelect={setSelectedMode}
                isSelected={selectedMode === mode.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main Randomizer Interface */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Spin Wheel */}
            <div className="flex justify-center">
              <SpinWheel onSpin={handleSpin} isSpinning={isSpinning} />
            </div>

            {/* Configuration */}
            <div className="space-y-6">
              <Card className="bg-gaming-slate/50 border border-gaming-blue/30">
                <CardContent className="p-6">
                  <h3 className="font-gaming text-xl font-bold mb-4 text-gaming-cyan">
                    Spin Configuration
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Number of Picks
                      </label>
                      <Select value={numPicks.toString()} onValueChange={(value) => setNumPicks(parseInt(value))}>
                        <SelectTrigger className="w-full bg-gaming-dark border-gaming-blue/30 text-slate-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">3 Picks</SelectItem>
                          <SelectItem value="4">4 Picks</SelectItem>
                          <SelectItem value="5">5 Picks</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Number of Bans
                      </label>
                      <Select value={numBans.toString()} onValueChange={(value) => setNumBans(parseInt(value))}>
                        <SelectTrigger className="w-full bg-gaming-dark border-gaming-blue/30 text-slate-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 Bans</SelectItem>
                          <SelectItem value="3">3 Bans</SelectItem>
                          <SelectItem value="4">4 Bans</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {(currentPicks.length > 0 || currentBans.length > 0) && (
                <div className="text-center space-y-4">
                  <Button
                    variant="outline"
                    onClick={resetResults}
                    className="border-gaming-amber text-gaming-amber hover:bg-gaming-amber hover:text-white"
                  >
                    Reset Results
                  </Button>
                  
                  <Button
                    className="w-full bg-gradient-to-r from-gaming-emerald to-green-600 hover:from-green-600 hover:to-gaming-emerald text-white font-bold py-2 px-4 rounded-lg"
                    onClick={() => {
                      // TODO: Implement battle completion logic
                      toast({
                        title: "Battle Complete!",
                        description: "Your battle has been recorded. Great job!",
                      });
                    }}
                  >
                    Complete Battle
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results Display */}
      <section className="py-16 px-4 bg-gaming-slate/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Picks Section */}
            <div>
              <h3 className="font-gaming text-2xl font-bold mb-6 text-gaming-emerald flex items-center">
                <span className="mr-3">✓</span>
                Your Picks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from({ length: numPicks }).map((_, index) => (
                  <UnitCard
                    key={`pick-${index}`}
                    unit={currentPicks[index]}
                    type="pick"
                    index={index}
                    isAnimating={currentPicks.length > 0}
                  />
                ))}
              </div>
            </div>

            {/* Bans Section */}
            <div>
              <h3 className="font-gaming text-2xl font-bold mb-6 text-gaming-red flex items-center">
                <span className="mr-3">✕</span>
                Your Bans
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from({ length: numBans }).map((_, index) => (
                  <UnitCard
                    key={`ban-${index}`}
                    unit={currentBans[index]}
                    type="ban"
                    index={index}
                    isAnimating={currentBans.length > 0}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Units Preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-gaming text-3xl font-bold text-center mb-8 text-gaming-cyan">
            Available Units
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {units?.slice(0, 12).map((unit: Unit) => (
              <motion.div
                key={unit.id}
                className="bg-gaming-dark border border-gaming-blue/30 rounded-lg p-3 hover:border-gaming-cyan transition-all card-hover"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-full h-16 bg-gaming-slate rounded mb-2 flex items-center justify-center">
                  <span className="text-2xl">
                    {unit.type === 'troop' && '⚔️'}
                    {unit.type === 'spell' && '✨'}
                    {unit.type === 'hero' && '👑'}
                    {unit.type === 'equipment' && '🛡️'}
                  </span>
                </div>
                <p className="text-center text-sm font-semibold text-slate-100">{unit.name}</p>
                <p className="text-center text-xs text-slate-400 capitalize">{unit.category}</p>
              </motion.div>
            ))}
          </div>
          
          {units && units.length > 12 && (
            <div className="text-center mt-6">
              <p className="text-slate-400">
                And {units.length - 12} more units available for randomization...
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
