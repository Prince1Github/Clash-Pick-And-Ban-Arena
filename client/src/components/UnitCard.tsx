import { motion } from "framer-motion";
import { CheckCircle, XCircle, Plus, Ban } from "lucide-react";
import { type Unit } from "@shared/schema";

interface UnitCardProps {
  unit?: Unit;
  type: "pick" | "ban" | "placeholder";
  index: number;
  isAnimating?: boolean;
}

export default function UnitCard({ unit, type, index, isAnimating = false }: UnitCardProps) {
  const getIcon = () => {
    switch (type) {
      case "pick":
        return <CheckCircle className="text-3xl text-gaming-emerald" />;
      case "ban":
        return <XCircle className="text-3xl text-gaming-red" />;
      case "placeholder":
        return <Plus className="text-3xl text-gaming-emerald/50" />;
      default:
        return <Plus className="text-3xl text-gaming-emerald/50" />;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "pick":
        return "border-gaming-emerald";
      case "ban":
        return "border-gaming-red";
      case "placeholder":
        return "border-gaming-emerald/30";
      default:
        return "border-gaming-slate/30";
    }
  };

  const getPlaceholderText = () => {
    return type === "pick" ? "Spin to reveal picks" : "Spin to reveal bans";
  };

  if (!unit) {
    return (
      <div className={`bg-gaming-dark border-2 border-dashed ${getBorderColor()} rounded-lg p-6 text-center`}>
        <div className="mb-2">{getIcon()}</div>
        <p className="text-slate-400 text-sm">{getPlaceholderText()}</p>
      </div>
    );
  }

  return (
    <motion.div
      className={`bg-gaming-dark border-2 ${getBorderColor()} rounded-lg p-4 text-center`}
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.2,
        type: "spring",
        bounce: 0.4
      }}
    >
      <div className="mb-2">{getIcon()}</div>
      
      {/* Unit image placeholder */}
      <div className="w-16 h-16 bg-gaming-slate rounded-lg mx-auto mb-3 flex items-center justify-center">
        <span className="text-2xl">
          {unit.type === 'troop' && '⚔️'}
          {unit.type === 'spell' && '✨'}
          {unit.type === 'hero' && '👑'}
          {unit.type === 'equipment' && '🛡️'}
          {unit.type === 'siege' && '🏰'}
        </span>
      </div>
      
      <h4 className="font-semibold text-slate-100 mb-1">{unit.name}</h4>
      <p className="text-xs text-slate-400 capitalize">{unit.category}</p>
    </motion.div>
  );
}
