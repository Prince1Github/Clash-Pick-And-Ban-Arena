import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Wand2, Dice6 } from "lucide-react";

interface SpinWheelProps {
  onSpin: () => void;
  isSpinning: boolean;
}

export default function SpinWheel({ onSpin, isSpinning }: SpinWheelProps) {
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (isSpinning) return;
    
    const newRotation = rotation + 1440 + Math.random() * 720; // 4-6 full rotations
    setRotation(newRotation);
    onSpin();
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* Spin Wheel */}
      <div className="relative">
        <motion.div
          className="w-80 h-80 rounded-full border-8 border-gaming-blue/30 bg-gradient-to-br from-gaming-slate to-gaming-dark flex items-center justify-center"
          animate={{ rotate: rotation }}
          transition={{ duration: 3, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="w-64 h-64 rounded-full border-4 border-gaming-cyan/50 bg-gaming-dark flex items-center justify-center relative overflow-hidden">
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Dice6 className="text-6xl text-gaming-cyan" />
            </div>
            
            {/* Wheel segments */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
              <div
                key={angle}
                className={`absolute top-0 left-1/2 w-1 h-32 transform -translate-x-1/2 origin-bottom`}
                style={{
                  transform: `translateX(-50%) rotate(${angle}deg)`,
                  backgroundColor: [
                    "var(--gaming-blue)",
                    "var(--gaming-cyan)",
                    "var(--gaming-emerald)",
                    "var(--gaming-amber)",
                    "var(--gaming-red)",
                    "var(--gaming-blue)",
                    "var(--gaming-cyan)",
                    "var(--gaming-emerald)",
                  ][index],
                }}
              />
            ))}
          </div>
        </motion.div>
        
        {/* Wheel pointer */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-gaming-cyan z-10" />
      </div>

      {/* Spin Button */}
      <Button
        onClick={handleSpin}
        disabled={isSpinning}
        className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-glow disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Wand2 className="mr-2" />
        {isSpinning ? "SPINNING..." : "SPIN THE WHEEL OF FATE"}
      </Button>
      
      <p className="text-slate-400 text-sm text-center">
        Click to generate your random picks and bans!
      </p>
    </div>
  );
}
