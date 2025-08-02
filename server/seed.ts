import { db } from "./db";
import { units, challenges, deckOfFateCards } from "@shared/schema";
import { INITIAL_UNITS } from "../client/src/data/units";

async function seedDatabase() {
  console.log("🌱 Seeding database...");

  try {
    // Check if units already exist
    const existingUnits = await db.select().from(units).limit(1);
    
    if (existingUnits.length === 0) {
      console.log("📦 Inserting initial units...");
      
      for (const unit of INITIAL_UNITS) {
        await db.insert(units).values({
          id: unit.id,
          name: unit.name,
          type: unit.type,
          category: unit.category,
          description: unit.description,
          imageUrl: unit.imageUrl,
        });
      }
      
      console.log(`✅ Inserted ${INITIAL_UNITS.length} units`);
    } else {
      console.log("✅ Units already exist in database");
    }

    // Check if challenges already exist
    const existingChallenges = await db.select().from(challenges).limit(1);
    
    if (existingChallenges.length === 0) {
      console.log("🎯 Inserting initial challenges...");
      
      const initialChallenges = [
        {
          title: "No Rage, No Problem",
          description: "Win a battle without using any Rage spells. Prove that raw strategy beats raw power!",
          difficulty: "easy",
          xpReward: 100,
          isActive: true,
        },
        {
          title: "Air Force Only",
          description: "Complete a battle using only flying units. Ground forces are for the weak!",
          difficulty: "medium",
          xpReward: 200,
          isActive: true,
        },
        {
          title: "David vs Goliath",
          description: "Win a battle without using any tank units (Giants, Golems, P.E.K.K.As). Size doesn't matter!",
          difficulty: "hard",
          xpReward: 400,
          isActive: true,
        },
        {
          title: "Spell Master",
          description: "Win a battle where spells deal more damage than your troops. Magic is supreme!",
          difficulty: "legendary",
          xpReward: 1000,
          isActive: true,
        },
        {
          title: "Speed Demon",
          description: "Complete a battle in under 2 minutes using only fast-moving units.",
          difficulty: "medium",
          xpReward: 250,
          isActive: true,
        },
        {
          title: "One-Star Wonder",
          description: "Win with exactly one star - no more, no less. Precision is key!",
          difficulty: "hard",
          xpReward: 500,
          isActive: true,
        },
      ];
      
      for (const challenge of initialChallenges) {
        await db.insert(challenges).values(challenge);
      }
      
      console.log(`✅ Inserted ${initialChallenges.length} challenges`);
    } else {
      console.log("✅ Challenges already exist in database");
    }

    // Check if Deck of Fate cards already exist
    const existingCards = await db.select().from(deckOfFateCards).limit(1);
    
    if (existingCards.length === 0) {
      console.log("🃏 Inserting Deck of Fate cards...");
      
      const initialCards = [
        {
          name: "Double Trouble",
          description: "All spell effects are doubled for this battle",
          effect: '{"type": "spell_multiplier", "value": 2}',
          rarity: "epic",
          isActive: true,
        },
        {
          name: "Air Supremacy",
          description: "Only flying units can be picked",
          effect: '{"type": "restrict_category", "allowed": ["air"]}',
          rarity: "rare",
          isActive: true,
        },
        {
          name: "Ground Force",
          description: "Only ground units can be picked",
          effect: '{"type": "restrict_category", "allowed": ["ground"]}',
          rarity: "rare",
          isActive: true,
        },
        {
          name: "Spell Forbidden",
          description: "No spells allowed in this battle",
          effect: '{"type": "ban_type", "banned": ["spell"]}',
          rarity: "uncommon",
          isActive: true,
        },
        {
          name: "Hero's Last Stand",
          description: "You must pick at least one hero",
          effect: '{"type": "require_type", "required": ["hero"], "min": 1}',
          rarity: "common",
          isActive: true,
        },
        {
          name: "Lightning Storm",
          description: "All lightning spells deal triple damage",
          effect: '{"type": "unit_boost", "unit": "lightning", "multiplier": 3}',
          rarity: "legendary",
          isActive: true,
        },
        {
          name: "Chaos Unleashed",
          description: "All bans are ignored - pure chaos mode!",
          effect: '{"type": "ignore_bans"}',
          rarity: "legendary",
          isActive: true,
        },
        {
          name: "Equipment Master",
          description: "You must use at least 2 equipment pieces",
          effect: '{"type": "require_type", "required": ["equipment"], "min": 2}',
          rarity: "uncommon",
          isActive: true,
        },
        {
          name: "Siege Warfare",
          description: "You must include at least one siege machine",
          effect: '{"type": "require_category", "required": ["siege"], "min": 1}',
          rarity: "rare",
          isActive: true,
        },
        {
          name: "Speed Demon",
          description: "Only fast-moving units allowed",
          effect: '{"type": "restrict_units", "allowed": ["minion", "hog-rider", "goblin", "healer"]}',
          rarity: "epic",
          isActive: true,
        }
      ];
      
      for (const card of initialCards) {
        await db.insert(deckOfFateCards).values(card);
      }
      
      console.log(`✅ Inserted ${initialCards.length} Deck of Fate cards`);
    } else {
      console.log("✅ Deck of Fate cards already exist in database");
    }

    console.log("🎉 Database seeding completed successfully!");
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run seeding if this file is executed directly
seedDatabase()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

export { seedDatabase };