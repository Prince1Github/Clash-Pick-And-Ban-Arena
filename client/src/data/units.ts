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
  // Elixir Troops (18 total)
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
    id: 'goblin',
    name: 'Goblin',
    type: 'troop',
    category: 'ground',
    description: 'Fast unit that targets resource buildings'
  },
  {
    id: 'wall-breaker',
    name: 'Wall Breaker',
    type: 'troop',
    category: 'ground',
    description: 'Deals massive damage to walls'
  },
  {
    id: 'balloon',
    name: 'Balloon',
    type: 'troop',
    category: 'air',
    description: 'Flying bomb unit targeting defenses'
  },
  {
    id: 'wizard',
    name: 'Wizard',
    type: 'troop',
    category: 'ground',
    description: 'Magical attacker with splash damage'
  },
  {
    id: 'healer',
    name: 'Healer',
    type: 'troop',
    category: 'air',
    description: 'Flying unit that heals friendly ground troops'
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
    id: 'baby-dragon',
    name: 'Baby Dragon',
    type: 'troop',
    category: 'air',
    description: 'Flying unit that gets rage when alone'
  },
  {
    id: 'miner',
    name: 'Miner',
    type: 'troop',
    category: 'ground',
    description: 'Burrows underground to bypass walls'
  },
  {
    id: 'electro-dragon',
    name: 'Electro Dragon',
    type: 'troop',
    category: 'air',
    description: 'Flying unit with chain lightning attacks'
  },
  {
    id: 'yeti',
    name: 'Yeti',
    type: 'troop',
    category: 'ground',
    description: 'Spawns Yetimites when taking damage'
  },
  {
    id: 'dragon-rider',
    name: 'Dragon Rider',
    type: 'troop',
    category: 'air',
    description: 'Flying unit with special abilities'
  },
  {
    id: 'electro-titan',
    name: 'Electro Titan',
    type: 'troop',
    category: 'ground',
    description: 'Ground unit with electrical attacks'
  },
  {
    id: 'root-rider',
    name: 'Root Rider',
    type: 'troop',
    category: 'ground',
    description: 'Can demolish walls easily'
  },
  {
    id: 'thrower',
    name: 'Thrower',
    type: 'troop',
    category: 'ground',
    description: 'Ranged unit that throws projectiles'
  },

  // Dark Elixir Troops (12 total)
  {
    id: 'minion',
    name: 'Minion',
    type: 'troop',
    category: 'air',
    description: 'Fast flying unit with ranged attacks'
  },
  {
    id: 'hog-rider',
    name: 'Hog Rider',
    type: 'troop',
    category: 'ground',
    description: 'Fast melee unit that jumps over walls'
  },
  {
    id: 'valkyrie',
    name: 'Valkyrie',
    type: 'troop',
    category: 'ground',
    description: 'A fearsome warrior that spins with her axe'
  },
  {
    id: 'golem',
    name: 'Golem',
    type: 'troop',
    category: 'ground',
    description: 'A mighty tank that splits into smaller golems'
  },
  {
    id: 'witch',
    name: 'Witch',
    type: 'troop',
    category: 'ground',
    description: 'Summons an army of skeletons'
  },
  {
    id: 'lava-hound',
    name: 'Lava Hound',
    type: 'troop',
    category: 'air',
    description: 'Flying tank that splits into Lava Pups'
  },
  {
    id: 'bowler',
    name: 'Bowler',
    type: 'troop',
    category: 'ground',
    description: 'Throws boulders that hit two targets'
  },
  {
    id: 'ice-golem',
    name: 'Ice Golem',
    type: 'troop',
    category: 'ground',
    description: 'Tank with freeze effect on death'
  },
  {
    id: 'headhunter',
    name: 'Headhunter',
    type: 'troop',
    category: 'ground',
    description: 'Targets heroes specifically'
  },
  {
    id: 'apprentice-warden',
    name: 'Apprentice Warden',
    type: 'troop',
    category: 'ground',
    description: 'Support unit with special abilities'
  },
  {
    id: 'druid',
    name: 'Druid',
    type: 'troop',
    category: 'ground',
    description: 'Nature unit that spawns a bear'
  },
  {
    id: 'furnace',
    name: 'Furnace',
    type: 'troop',
    category: 'ground',
    description: 'Spawns Firemites when destroyed'
  },

  // Heroes (5 total - only one can be banned at max)
  {
    id: 'barbarian-king',
    name: 'Barbarian King',
    type: 'hero',
    category: 'ground',
    description: 'Mighty melee hero with Iron Fist ability'
  },
  {
    id: 'archer-queen',
    name: 'Archer Queen',
    type: 'hero',
    category: 'ground',
    description: 'Powerful ranged hero with Royal Cloak ability'
  },
  {
    id: 'grand-warden',
    name: 'Grand Warden',
    type: 'hero',
    category: 'air',
    description: 'Support hero with life aura and Eternal Tome ability'
  },
  {
    id: 'royal-champion',
    name: 'Royal Champion',
    type: 'hero',
    category: 'ground',
    description: 'Seeking shield hero with area damage'
  },
  {
    id: 'battle-machine',
    name: 'Battle Machine',
    type: 'hero',
    category: 'ground',
    description: 'Builder Base exclusive mechanical hero'
  },

  // Elixir Spells (9 total)
  {
    id: 'lightning',
    name: 'Lightning Spell',
    type: 'spell',
    category: 'damage',
    description: 'Electrifies and damages buildings and units'
  },
  {
    id: 'healing',
    name: 'Healing Spell',
    type: 'spell',
    category: 'support',
    description: 'Heals friendly units in a small area'
  },
  {
    id: 'rage',
    name: 'Rage Spell',
    type: 'spell',
    category: 'support',
    description: 'Makes friendly units faster and stronger'
  },
  {
    id: 'jump',
    name: 'Jump Spell',
    type: 'spell',
    category: 'support',
    description: 'Allows ground units to jump over walls'
  },
  {
    id: 'freeze',
    name: 'Freeze Spell',
    type: 'spell',
    category: 'support',
    description: 'Freezes enemy defenses and units'
  },
  {
    id: 'clone',
    name: 'Clone Spell',
    type: 'spell',
    category: 'support',
    description: 'Creates temporary copies of troops'
  },
  {
    id: 'invisibility',
    name: 'Invisibility Spell',
    type: 'spell',
    category: 'support',
    description: 'Makes troops invisible to defenses'
  },
  {
    id: 'recall',
    name: 'Recall Spell',
    type: 'spell',
    category: 'support',
    description: 'Brings troops back to a safe location'
  },
  {
    id: 'overgrowth',
    name: 'Overgrowth Spell',
    type: 'spell',
    category: 'support',
    description: 'Creates temporary walls and obstacles'
  },

  // Dark Spells (6 total)
  {
    id: 'poison',
    name: 'Poison Spell',
    type: 'spell',
    category: 'damage',
    description: 'Damages and slows enemy troops in area'
  },
  {
    id: 'earthquake',
    name: 'Earthquake Spell',
    type: 'spell',
    category: 'damage',
    description: 'Damages buildings and walls in area'
  },
  {
    id: 'haste',
    name: 'Haste Spell',
    type: 'spell',
    category: 'support',
    description: 'Increases troop movement speed'
  },
  {
    id: 'skeleton',
    name: 'Skeleton Spell',
    type: 'spell',
    category: 'support',
    description: 'Summons an army of skeletons'
  },
  {
    id: 'bat',
    name: 'Bat Spell',
    type: 'spell',
    category: 'support',
    description: 'Summons a swarm of bats'
  },
  {
    id: 'ice-block',
    name: 'Ice Block Spell',
    type: 'spell',
    category: 'support',
    description: 'Protects troops with icy shield (NEW 2025)'
  },

  // Siege Machines (7 total)
  {
    id: 'wall-wrecker',
    name: 'Wall Wrecker',
    type: 'troop',
    category: 'siege',
    description: 'Breaks through walls to transport troops'
  },
  {
    id: 'battle-blimp',
    name: 'Battle Blimp',
    type: 'troop',
    category: 'siege',
    description: 'Flying siege machine'
  },
  {
    id: 'stone-slammer',
    name: 'Stone Slammer',
    type: 'troop',
    category: 'siege',
    description: 'Air-targeting siege machine'
  },
  {
    id: 'siege-barracks',
    name: 'Siege Barracks',
    type: 'troop',
    category: 'siege',
    description: 'Deploys troops continuously in battle'
  },
  {
    id: 'log-launcher',
    name: 'Log Launcher',
    type: 'troop',
    category: 'siege',
    description: 'Rolls through base dealing damage'
  },
  {
    id: 'flame-flinger',
    name: 'Flame Flinger',
    type: 'troop',
    category: 'siege',
    description: 'Long-range artillery siege machine'
  },
  {
    id: 'battle-drill',
    name: 'Battle Drill',
    type: 'troop',
    category: 'siege',
    description: 'Underground siege machine'
  },

  // Equipment (Hero Equipment - sample set)
  {
    id: 'barbarian-puppet',
    name: 'Barbarian Puppet',
    type: 'equipment',
    category: 'support',
    description: 'Spawns barbarians during battle'
  },
  {
    id: 'rage-vial',
    name: 'Rage Vial',
    type: 'equipment',
    category: 'support',
    description: 'Provides rage effect to hero'
  },
  {
    id: 'archer-puppet',
    name: 'Archer Puppet',
    type: 'equipment',
    category: 'support',
    description: 'Spawns archers during battle'
  },
  {
    id: 'invisibility-vial',
    name: 'Invisibility Vial',
    type: 'equipment',
    category: 'support',
    description: 'Makes hero invisible temporarily'
  },
  {
    id: 'healing-tome',
    name: 'Healing Tome',
    type: 'equipment',
    category: 'support',
    description: 'Heals hero and nearby troops'
  },
  {
    id: 'seeking-shield',
    name: 'Seeking Shield',
    type: 'equipment',
    category: 'damage',
    description: 'Bounces between targets dealing damage'
  },
  {
    id: 'earthquake-boots',
    name: 'Earthquake Boots',
    type: 'equipment',
    category: 'damage',
    description: 'Deals area damage when hero moves'
  },
  {
    id: 'frozen-arrow',
    name: 'Frozen Arrow',
    type: 'equipment',
    category: 'damage',
    description: 'Slows enemies with icy projectiles'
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
    description: 'Get daring challenges with each pick. Win without using Rage Spells!',
    icon: 'fas fa-target',
    color: 'gaming-cyan',
    gradient: 'from-gaming-cyan to-blue-600'
  }
];
