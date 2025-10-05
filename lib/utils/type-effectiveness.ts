// Type effectiveness calculations based on official Pokémon type chart
// Multipliers: 0 = immune, 0.25 = double resistant, 0.5 = resistant, 1 = neutral, 2 = weak, 4 = double weak

const typeChart: Record<string, Record<string, number>> = {
  normal: {
    fighting: 2,
    ghost: 0,
  },
  fire: {
    fire: 0.5,
    water: 2,
    grass: 0.5,
    ice: 0.5,
    ground: 2,
    bug: 0.5,
    rock: 2,
    steel: 0.5,
    fairy: 0.5,
  },
  water: {
    fire: 0.5,
    water: 0.5,
    electric: 2,
    grass: 2,
    ice: 0.5,
    steel: 0.5,
  },
  electric: {
    electric: 0.5,
    ground: 2,
    flying: 0.5,
    steel: 0.5,
  },
  grass: {
    fire: 2,
    water: 0.5,
    electric: 0.5,
    grass: 0.5,
    ice: 2,
    poison: 2,
    ground: 0.5,
    flying: 2,
    bug: 2,
  },
  ice: {
    fire: 2,
    ice: 0.5,
    fighting: 2,
    rock: 2,
    steel: 2,
  },
  fighting: {
    flying: 2,
    psychic: 2,
    bug: 0.5,
    rock: 0.5,
    dark: 0.5,
    fairy: 2,
  },
  poison: {
    grass: 0.5,
    fighting: 0.5,
    poison: 0.5,
    ground: 2,
    psychic: 2,
    bug: 0.5,
    fairy: 0.5,
  },
  ground: {
    water: 2,
    electric: 0,
    grass: 2,
    ice: 2,
    poison: 0.5,
    rock: 0.5,
  },
  flying: {
    electric: 2,
    grass: 0.5,
    ice: 2,
    fighting: 0.5,
    ground: 0,
    bug: 0.5,
    rock: 2,
  },
  psychic: {
    fighting: 0.5,
    psychic: 0.5,
    bug: 2,
    ghost: 2,
    dark: 2,
  },
  bug: {
    fire: 2,
    grass: 0.5,
    fighting: 0.5,
    ground: 0.5,
    flying: 2,
    rock: 2,
  },
  rock: {
    normal: 0.5,
    fire: 0.5,
    water: 2,
    grass: 2,
    fighting: 2,
    poison: 0.5,
    ground: 2,
    flying: 0.5,
    steel: 2,
  },
  ghost: {
    normal: 0,
    fighting: 0,
    poison: 0.5,
    bug: 0.5,
    ghost: 2,
    dark: 2,
  },
  dragon: {
    fire: 0.5,
    water: 0.5,
    electric: 0.5,
    grass: 0.5,
    ice: 2,
    dragon: 2,
    fairy: 2,
  },
  dark: {
    fighting: 2,
    psychic: 0,
    bug: 2,
    ghost: 0.5,
    dark: 0.5,
    fairy: 2,
  },
  steel: {
    normal: 0.5,
    fire: 2,
    grass: 0.5,
    ice: 0.5,
    fighting: 2,
    poison: 0,
    ground: 2,
    flying: 0.5,
    psychic: 0.5,
    bug: 0.5,
    rock: 0.5,
    dragon: 0.5,
    steel: 0.5,
    fairy: 0.5,
  },
  fairy: {
    fighting: 0.5,
    poison: 2,
    bug: 0.5,
    dragon: 0,
    dark: 0.5,
    steel: 2,
  },
};

export interface TypeEffectiveness {
  immune: string[]; // 0x damage
  doubleResistant: string[]; // 0.25x damage
  resistant: string[]; // 0.5x damage
  weak: string[]; // 2x damage
  doubleWeak: string[]; // 4x damage
}

/**
 * Calculate type effectiveness for a Pokémon based on its types
 * @param types Array of type names (e.g., ['fire', 'flying'])
 * @returns Object with arrays of types for each effectiveness category
 */
export function calculateTypeEffectiveness(types: string[]): TypeEffectiveness {
  const effectiveness: Record<string, number> = {};

  // All possible types
  const allTypes = [
    'normal', 'fire', 'water', 'electric', 'grass', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
  ];

  // Initialize all types to 1x (neutral)
  allTypes.forEach((type) => {
    effectiveness[type] = 1;
  });

  // Calculate effectiveness for each of the Pokémon's types
  types.forEach((pokemonType) => {
    const typeData = typeChart[pokemonType.toLowerCase()];
    if (typeData) {
      Object.entries(typeData).forEach(([attackingType, multiplier]) => {
        effectiveness[attackingType] *= multiplier;
      });
    }
  });

  // Categorize types by effectiveness
  const result: TypeEffectiveness = {
    immune: [],
    doubleResistant: [],
    resistant: [],
    weak: [],
    doubleWeak: [],
  };

  Object.entries(effectiveness).forEach(([type, multiplier]) => {
    if (multiplier === 0) {
      result.immune.push(type);
    } else if (multiplier === 0.25) {
      result.doubleResistant.push(type);
    } else if (multiplier === 0.5) {
      result.resistant.push(type);
    } else if (multiplier === 2) {
      result.weak.push(type);
    } else if (multiplier === 4) {
      result.doubleWeak.push(type);
    }
  });

  return result;
}

/**
 * Get the effective damage multiplier for an attacking type against a defending Pokémon
 * @param attackingType The type of the attacking move
 * @param defendingTypes Array of the defending Pokémon's types
 * @returns The damage multiplier
 */
export function getDamageMultiplier(
  attackingType: string,
  defendingTypes: string[]
): number {
  let multiplier = 1;

  defendingTypes.forEach((defendingType) => {
    const typeData = typeChart[defendingType.toLowerCase()];
    if (typeData && typeData[attackingType.toLowerCase()] !== undefined) {
      multiplier *= typeData[attackingType.toLowerCase()];
    }
  });

  return multiplier;
}

/**
 * Get effectiveness text for display
 */
export function getEffectivenessText(multiplier: number): string {
  if (multiplier === 0) return 'Immune';
  if (multiplier === 0.25) return 'Double Resistant';
  if (multiplier === 0.5) return 'Resistant';
  if (multiplier === 1) return 'Neutral';
  if (multiplier === 2) return 'Weak';
  if (multiplier === 4) return 'Double Weak';
  return 'Unknown';
}
