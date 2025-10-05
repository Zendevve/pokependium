import { type ClassValue, clsx } from 'clsx';

// Utility function for conditional classnames (using clsx only since we don't have tailwind-merge in Tailwind v4)
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Format Pokemon ID with leading zeros
export function formatPokemonId(id: number): string {
  return `#${id.toString().padStart(3, '0')}`;
}

// Capitalize first letter
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Format Pokemon name (handle special cases)
export function formatPokemonName(name: string): string {
  // Handle special cases
  const specialCases: Record<string, string> = {
    'nidoran-f': 'Nidoran♀',
    'nidoran-m': 'Nidoran♂',
    'mr-mime': 'Mr. Mime',
    'mime-jr': 'Mime Jr.',
    'type-null': 'Type: Null',
    'ho-oh': 'Ho-Oh',
  };

  if (specialCases[name.toLowerCase()]) {
    return specialCases[name.toLowerCase()];
  }

  // Regular formatting: capitalize each word
  return name
    .split('-')
    .map((word) => capitalize(word))
    .join(' ');
}

// Convert height from decimetres to meters
export function formatHeight(heightInDecimetres: number): string {
  const meters = heightInDecimetres / 10;
  return `${meters.toFixed(1)} m`;
}

// Convert weight from hectograms to kilograms
export function formatWeight(weightInHectograms: number): string {
  const kilograms = weightInHectograms / 10;
  return `${kilograms.toFixed(1)} kg`;
}

// Get stat name abbreviation
export function getStatAbbreviation(statName: string): string {
  const abbreviations: Record<string, string> = {
    hp: 'HP',
    attack: 'ATK',
    defense: 'DEF',
    'special-attack': 'SP.ATK',
    'special-defense': 'SP.DEF',
    speed: 'SPD',
  };

  return abbreviations[statName] || statName.toUpperCase();
}

// Get color for stat bar based on value
export function getStatColor(value: number): string {
  if (value >= 150) return 'bg-purple-500';
  if (value >= 120) return 'bg-blue-500';
  if (value >= 90) return 'bg-green-500';
  if (value >= 60) return 'bg-yellow-500';
  if (value >= 30) return 'bg-orange-500';
  return 'bg-red-500';
}

// Get type color
export function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  };

  return colors[type.toLowerCase()] || '#777777';
}

// Get generation from Pokemon ID
export function getGeneration(id: number): string {
  if (id <= 151) return 'Generation I';
  if (id <= 251) return 'Generation II';
  if (id <= 386) return 'Generation III';
  if (id <= 493) return 'Generation IV';
  if (id <= 649) return 'Generation V';
  if (id <= 721) return 'Generation VI';
  if (id <= 809) return 'Generation VII';
  if (id <= 905) return 'Generation VIII';
  return 'Generation IX';
}

// Format gender ratio (returns percentage of female)
export function formatGenderRatio(genderRate: number): string {
  if (genderRate === -1) return 'Genderless';
  const femalePercentage = (genderRate / 8) * 100;
  const malePercentage = 100 - femalePercentage;
  return `♂ ${malePercentage.toFixed(1)}% / ♀ ${femalePercentage.toFixed(1)}%`;
}

// Debounce function for search
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}
