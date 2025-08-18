import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import SpinWheel from "@/components/SpinWheel";
import UnitCard from "@/components/UnitCard";
import GameModeCard from "@/components/GameModeCard";
import { GAME_MODES } from "@/data/units";
import { type Unit } from "@shared/schema";

// Mock units data - Latest Clash of Clans units
const mockUnits: Unit[] = [
  // ELIXIR TROOPS (Barracks)
  { id: "1", name: "Barbarian", type: "troop", category: "melee", rarity: "common" },
  { id: "2", name: "Archer", type: "troop", category: "ranged", rarity: "common" },
  { id: "3", name: "Giant", type: "troop", category: "tank", rarity: "common" },
  { id: "4", name: "Goblin", type: "troop", category: "melee", rarity: "common" },
  { id: "5", name: "Wall Breaker", type: "troop", category: "utility", rarity: "rare" },
  { id: "6", name: "Balloon", type: "troop", category: "air", rarity: "epic" },
  { id: "7", name: "Wizard", type: "troop", category: "support", rarity: "rare" },
  { id: "8", name: "Healer", type: "troop", category: "support", rarity: "rare" },
  { id: "9", name: "Dragon", type: "troop", category: "air", rarity: "epic" },
  { id: "10", name: "P.E.K.K.A", type: "troop", category: "tank", rarity: "epic" },
  { id: "11", name: "Baby Dragon", type: "troop", category: "air", rarity: "epic" },
  { id: "12", name: "Miner", type: "troop", category: "utility", rarity: "legendary" },
  { id: "13", name: "Electro Dragon", type: "troop", category: "air", rarity: "legendary" },
  { id: "14", name: "Yeti", type: "troop", category: "tank", rarity: "legendary" },
  { id: "15", name: "Apprentice Warden", type: "troop", category: "support", rarity: "legendary" },

  // DARK ELIXIR TROOPS (Dark Barracks)
  { id: "16", name: "Minion", type: "troop", category: "air", rarity: "rare" },
  { id: "17", name: "Hog Rider", type: "troop", category: "tank", rarity: "rare" },
  { id: "18", name: "Valkyrie", type: "troop", category: "melee", rarity: "rare" },
  { id: "19", name: "Golem", type: "troop", category: "tank", rarity: "epic" },
  { id: "20", name: "Witch", type: "troop", category: "support", rarity: "epic" },
  { id: "21", name: "Lava Hound", type: "troop", category: "air", rarity: "legendary" },
  { id: "22", name: "Bowler", type: "troop", category: "ranged", rarity: "epic" },
  { id: "23", name: "Ice Golem", type: "troop", category: "tank", rarity: "epic" },
  { id: "24", name: "Headhunter", type: "troop", category: "ranged", rarity: "legendary" },
  { id: "25", name: "Super Miner", type: "troop", category: "utility", rarity: "legendary" },
  { id: "26", name: "Furnace", type: "troop", category: "building", rarity: "rare" },

  // SUPER TROOPS
  { id: "27", name: "Super Barbarian", type: "troop", category: "melee", rarity: "epic" },
  { id: "28", name: "Super Archer", type: "troop", category: "ranged", rarity: "epic" },
  { id: "29", name: "Super Giant", type: "troop", category: "tank", rarity: "epic" },
  { id: "30", name: "Sneaky Goblin", type: "troop", category: "melee", rarity: "epic" },
  { id: "31", name: "Super Wall Breaker", type: "troop", category: "utility", rarity: "epic" },
  { id: "32", name: "Super Wizard", type: "troop", category: "support", rarity: "epic" },
  { id: "33", name: "Super Minion", type: "troop", category: "air", rarity: "epic" },
  { id: "34", name: "Rocket Balloon", type: "troop", category: "air", rarity: "epic" },
  { id: "35", name: "Super Valkyrie", type: "troop", category: "melee", rarity: "epic" },
  { id: "36", name: "Super Witch", type: "troop", category: "support", rarity: "epic" },
  { id: "37", name: "Ice Hound", type: "troop", category: "air", rarity: "epic" },
  { id: "38", name: "Super Bowler", type: "troop", category: "ranged", rarity: "epic" },

  // HEROES
  { id: "39", name: "Barbarian King", type: "hero", category: "tank", rarity: "legendary" },
  { id: "40", name: "Archer Queen", type: "hero", category: "ranged", rarity: "legendary" },
  { id: "41", name: "Grand Warden", type: "hero", category: "support", rarity: "legendary" },
  { id: "42", name: "Royal Champion", type: "hero", category: "tank", rarity: "legendary" },
  { id: "43", name: "Minion Prince", type: "hero", category: "ranged", rarity: "legendary" },

  // SIEGE MACHINES
  { id: "44", name: "Wall Wrecker", type: "siege", category: "tank", rarity: "epic" },
  { id: "45", name: "Battle Blimp", type: "siege", category: "air", rarity: "epic" },
  { id: "46", name: "Stone Slammer", type: "siege", category: "tank", rarity: "epic" },
  { id: "47", name: "Siege Barracks", type: "siege", category: "support", rarity: "epic" },
  { id: "48", name: "Log Launcher", type: "siege", category: "ranged", rarity: "epic" },
  { id: "49", name: "Flame Flinger", type: "siege", category: "ranged", rarity: "epic" },
  { id: "50", name: "Battle Drill", type: "siege", category: "tank", rarity: "epic" },
  { id: "51", name: "Troop Launcher", type: "siege", category: "support", rarity: "epic" },

  // HERO EQUIPMENT
  // Barbarian King Equipment
  { id: "52", name: "Barbarian Puppet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "53", name: "Rage Vial", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "54", name: "Earthquake Boots", type: "equipment", category: "utility", rarity: "legendary" },
  { id: "55", name: "Vampstache", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "56", name: "Giant Gauntlet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "57", name: "Spiky Ball", type: "equipment", category: "damage", rarity: "legendary" },
  { id: "58", name: "Snake Bracelet", type: "equipment", category: "utility", rarity: "legendary" },

  // Archer Queen Equipment
  { id: "59", name: "Archer Puppet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "60", name: "Invisibility Vial", type: "equipment", category: "utility", rarity: "legendary" },
  { id: "61", name: "Giant Arrow", type: "equipment", category: "damage", rarity: "legendary" },
  { id: "62", name: "Healer Puppet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "63", name: "Magic Mirror", type: "equipment", category: "utility", rarity: "legendary" },
  { id: "64", name: "Frozen Arrow", type: "equipment", category: "damage", rarity: "legendary" },
  { id: "65", name: "Action Figure", type: "equipment", category: "buff", rarity: "legendary" },

  // Grand Warden Equipment
  { id: "66", name: "Healing Tome", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "67", name: "Life Gem", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "68", name: "Fireball", type: "equipment", category: "damage", rarity: "legendary" },
  { id: "69", name: "Rage Vial", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "70", name: "Lavaloon Puppet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "71", name: "Eternal Tome", type: "equipment", category: "buff", rarity: "legendary" },

  // Royal Champion Equipment
  { id: "72", name: "Seeking Shield", type: "equipment", category: "utility", rarity: "legendary" },
  { id: "73", name: "Haste Vial", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "74", name: "Electroboots", type: "equipment", category: "utility", rarity: "legendary" },
  { id: "75", name: "Royal Gem", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "76", name: "Hog Puppet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "77", name: "Rocket Spear", type: "equipment", category: "damage", rarity: "legendary" },

  // Minion Prince Equipment
  { id: "78", name: "Noble Iron", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "79", name: "Henchman Puppet", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "80", name: "Dark Crown", type: "equipment", category: "buff", rarity: "legendary" },
  { id: "81", name: "Dark Orb", type: "equipment", category: "damage", rarity: "legendary" },
  { id: "82", name: "Metal Pants", type: "equipment", category: "utility", rarity: "legendary" },

  // ELIXIR SPELLS
  { id: "83", name: "Lightning Spell", type: "spell", category: "damage", rarity: "common" },
  { id: "84", name: "Healing Spell", type: "spell", category: "buff", rarity: "common" },
  { id: "85", name: "Rage Spell", type: "spell", category: "buff", rarity: "epic" },
  { id: "86", name: "Jump Spell", type: "spell", category: "utility", rarity: "epic" },
  { id: "87", name: "Freeze Spell", type: "spell", category: "control", rarity: "epic" },
  { id: "88", name: "Clone Spell", type: "spell", category: "utility", rarity: "epic" },
  { id: "89", name: "Invisibility Spell", type: "spell", category: "utility", rarity: "epic" },

  // DARK ELIXIR SPELLS
  { id: "90", name: "Poison Spell", type: "spell", category: "damage", rarity: "epic" },
  { id: "91", name: "Earthquake Spell", type: "spell", category: "damage", rarity: "rare" },
  { id: "92", name: "Haste Spell", type: "spell", category: "buff", rarity: "rare" },
  { id: "93", name: "Skeleton Spell", type: "spell", category: "utility", rarity: "epic" },
  { id: "94", name: "Bat Spell", type: "spell", category: "utility", rarity: "epic" },
  { id: "95", name: "Ice Block Spell", type: "spell", category: "control", rarity: "epic" },
];

export default function Randomizer() {
  const { toast } = useToast();
  
  const [selectedMode, setSelectedMode] = useState("chaos");
  const [numPicks, setNumPicks] = useState(3);
  const [numBans, setNumBans] = useState(2);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentPicks, setCurrentPicks] = useState<Unit[]>([]);
  const [currentBans, setCurrentBans] = useState<Unit[]>([]);

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    
    // Simulate spinning delay
    setTimeout(() => {
      // Separate units by type for better randomization
      const troops = mockUnits.filter(unit => unit.type === 'troop');
      const spells = mockUnits.filter(unit => unit.type === 'spell');
      const heroes = mockUnits.filter(unit => unit.type === 'hero');
      const equipment = mockUnits.filter(unit => unit.type === 'equipment');
      const siege = mockUnits.filter(unit => unit.type === 'siege');
      
      // Randomly select picks
      const shuffledTroops = [...troops].sort(() => Math.random() - 0.5);
      const shuffledSpells = [...spells].sort(() => Math.random() - 0.5);
      const shuffledHeroes = [...heroes].sort(() => Math.random() - 0.5);
      const shuffledEquipment = [...equipment].sort(() => Math.random() - 0.5);
      const shuffledSiege = [...siege].sort(() => Math.random() - 0.5);
      
      // Select picks with variety
      const picks: Unit[] = [];
      const maxHeroes = 1; // Only allow 1 hero in picks
      let heroCount = 0;
      
      // Add troops (60% of picks)
      picks.push(...shuffledTroops.slice(0, Math.floor(numPicks * 0.6)));
      
      // Add spells (25% of picks)
      picks.push(...shuffledSpells.slice(0, Math.floor(numPicks * 0.25)));
      
      // Add siege machines (10% of picks)
      picks.push(...shuffledSiege.slice(0, Math.floor(numPicks * 0.1)));
      
      // Add heroes (max 1)
      if (heroCount < maxHeroes && shuffledHeroes.length > 0) {
        picks.push(shuffledHeroes[0]);
        heroCount++;
      }
      
      // Add equipment if available
      if (shuffledEquipment.length > 0 && picks.length < numPicks) {
        picks.push(shuffledEquipment[0]);
      }
      
      // Fill remaining slots with random units
      const remainingUnits = mockUnits.filter(unit => !picks.find(pick => pick.id === unit.id));
      const shuffledRemaining = [...remainingUnits].sort(() => Math.random() - 0.5);
      picks.push(...shuffledRemaining.slice(0, numPicks - picks.length));
      
      // Select bans (ensure only 1 hero can be banned)
      const bans: Unit[] = [];
      const availableForBan = mockUnits.filter(unit => !picks.find(pick => pick.id === unit.id));
      const shuffledForBan = [...availableForBan].sort(() => Math.random() - 0.5);
      
      let heroBanCount = 0;
      for (let i = 0; i < numBans && i < shuffledForBan.length; i++) {
        const unit = shuffledForBan[i];
        if (unit.type === 'hero' && heroBanCount >= 1) {
          // Skip this hero, try next unit
          continue;
        }
        bans.push(unit);
        if (unit.type === 'hero') {
          heroBanCount++;
        }
      }
      
      // Fill remaining ban slots if needed
      if (bans.length < numBans) {
        const remainingForBan = shuffledForBan.filter(
          unit =>
            !bans.find(ban => ban.id === unit.id) &&
            !(heroBanCount >= 1 && unit.type === 'hero')
        );
        bans.push(...remainingForBan.slice(0, numBans - bans.length));
      }

      // Ensure only one hero is included in bans
      const finalBans: Unit[] = [];
      let finalHeroCount = 0;
      for (const unit of bans) {
        if (unit.type === 'hero') {
          if (finalHeroCount >= 1) continue;
          finalHeroCount++;
        }
        finalBans.push(unit);
      }

      setCurrentPicks(picks.slice(0, numPicks));
      setCurrentBans(finalBans.slice(0, numBans));
      setIsSpinning(false);
      
      toast({
        title: "Battle Setup Complete!",
        description: `Generated ${numPicks} picks and ${numBans} bans for ${selectedMode} mode.`,
      });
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
            {mockUnits.slice(0, 12).map((unit: Unit) => (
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
                    {unit.type === 'siege' && '🏰'}
                  </span>
                </div>
                <p className="text-center text-sm font-semibold text-slate-100">{unit.name}</p>
                <p className="text-center text-xs text-slate-400 capitalize">{unit.category}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-6">
            <p className="text-slate-400">
              And {mockUnits.length - 12} more units available for randomization...
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
