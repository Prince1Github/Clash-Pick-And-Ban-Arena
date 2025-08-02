// Initial unit data for the application
// This will be replaced by database data once units are populated

export interface UnitData {
  id: string;
  name: string;
  type: 'troop' | 'spell' | 'hero' | 'equipment';
  category: string;
  imageUrl?: string;
  description?: string;
}

export const INITIAL_UNITS: UnitData[] = [
  // Troops
  {
    id: 'barbarian',
    name: 'Barbarian',
    type: 'troop',
    category: 'ground',
    description: 'A fierce warrior with sword and shield'
  },
  {
    id: 'archer',
    name: 'Archer',
    type: 'troop',
    category: 'ground',
    description: 'Ranged attacker with bow and arrow'
  },
  {
    id: 'giant',
    name: 'Giant',
    type: 'troop',
    category: 'ground',
    description: 'Massive tank unit with high health'
  },
  {
    id: 'wizard',
    name: 'Wizard',
    type: 'troop',
    category: 'ground',
    description: 'Magical attacker with splash damage'
  },
  {
    id: 'dragon',
    name: 'Dragon',
    type: 'troop',
    category: 'air',
    description: 'Flying unit that breathes fire'
  },
  {
    id: 'pekka',
    name: 'P.E.K.K.A',
    type: 'troop',
    category: 'ground',
    description: 'Armored knight with devastating attacks'
  },
  {
    id: 'balloon',
    name: 'Balloon',
    type: 'troop',
    category: 'air',
    description: 'Flying bomb unit targeting defenses'
  },
  {
    id: 'minion',
    name: 'Minion',
    type: 'troop',
    category: 'air',
    description: 'Fast flying unit with ranged attacks'
  },
  
  // Spells
  {
    id: 'lightning',
    name: 'Lightning Spell',
    type: 'spell',
    category: 'damage',
    description: 'Deals massive damage to a small area'
  },
  {
    id: 'heal',
    name: 'Heal Spell',
    type: 'spell',
    category: 'support',
    description: 'Heals troops in a designated area'
  },
  {
    id: 'rage',
    name: 'Rage Spell',
    type: 'spell',
    category: 'support',
    description: 'Increases speed and damage of troops'
  },
  {
    id: 'freeze',
    name: 'Freeze Spell',
    type: 'spell',
    category: 'support',
    description: 'Freezes defenses and troops in place'
  },
  {
    id: 'jump',
    name: 'Jump Spell',
    type: 'spell',
    category: 'support',
    description: 'Allows troops to jump over walls'
  },
  
  // Heroes
  {
    id: 'barbarian-king',
    name: 'Barbarian King',
    type: 'hero',
    category: 'ground',
    description: 'Powerful melee hero with special abilities'
  },
  {
    id: 'archer-queen',
    name: 'Archer Queen',
    type: 'hero',
    category: 'ground',
    description: 'Ranged hero with stealth ability'
  },
  {
    id: 'grand-warden',
    name: 'Grand Warden',
    type: 'hero',
    category: 'air',
    description: 'Support hero that buffs nearby troops'
  },
  
  // Equipment
  {
    id: 'rage-vial',
    name: 'Rage Vial',
    type: 'equipment',
    category: 'support',
    description: 'Equipment that provides rage effect'
  },
  {
    id: 'healing-tome',
    name: 'Healing Tome',
    type: 'equipment',
    category: 'support',
    description: 'Equipment that provides healing'
  },
  {
    id: 'earthquake-boots',
    name: 'Earthquake Boots',
    type: 'equipment',
    category: 'damage',
    description: 'Equipment that deals area damage'
  }
];

export const GAME_MODES = [
  {
    id: 'chaos',
    name: 'Chaos Mode',
    description: 'Randomly picks crazy combos and unexpected strategies. Pure chaos awaits!',
    icon: 'fas fa-bolt',
    color: 'gaming-red',
    gradient: 'from-gaming-red to-red-600'
  },
  {
    id: 'themed',
    name: 'Themed Mode',
    description: 'Only allows picks from specific themes like "Ice Troops" or "No Elixir Units".',
    icon: 'fas fa-palette',
    color: 'gaming-amber',
    gradient: 'from-gaming-amber to-yellow-600'
  },
  {
    id: 'hardcore',
    name: 'Hardcore Mode',
    description: 'Bans OP meta units and forces creative strategies. For true champions!',
    icon: 'fas fa-fire',
    color: 'gaming-emerald',
    gradient: 'from-gaming-emerald to-green-600'
  },
  {
    id: 'challenge',
    name: 'Challenge Roulette',
    description: 'Get dare challenges with each pick. Win without using Rage Spells!',
    icon: 'fas fa-target',
    color: 'gaming-cyan',
    gradient: 'from-gaming-cyan to-blue-600'
  }
];
