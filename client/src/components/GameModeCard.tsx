import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface GameModeCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  onSelect: (mode: string) => void;
  isSelected?: boolean;
}

export default function GameModeCard({
  id,
  name,
  description,
  icon,
  color,
  gradient,
  onSelect,
  isSelected = false
}: GameModeCardProps) {
  const colorClasses = {
    'gaming-red': 'border-gaming-red/30 hover:border-gaming-red',
    'gaming-amber': 'border-gaming-amber/30 hover:border-gaming-amber',
    'gaming-emerald': 'border-gaming-emerald/30 hover:border-gaming-emerald',
    'gaming-cyan': 'border-gaming-cyan/30 hover:border-gaming-cyan',
  };

  const textColors = {
    'gaming-red': 'text-gaming-red',
    'gaming-amber': 'text-gaming-amber',
    'gaming-emerald': 'text-gaming-emerald',
    'gaming-cyan': 'text-gaming-cyan',
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    >
      <Card
        className={`bg-gaming-dark border cursor-pointer transition-all duration-300 ${
          colorClasses[color as keyof typeof colorClasses]
        } ${isSelected ? `border-${color}` : ''}`}
        onClick={() => onSelect(id)}
      >
        <CardContent className="p-6 text-center">
          <motion.div
            className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center mx-auto mb-4`}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <i className={`${icon} text-2xl text-white`} />
          </motion.div>
          
          <h3 className={`font-gaming text-xl font-bold mb-3 ${textColors[color as keyof typeof textColors]}`}>
            {name}
          </h3>
          
          <p className="text-slate-400 text-sm leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
