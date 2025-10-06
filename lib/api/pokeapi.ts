import axios from 'axios';
import type {
  Pokemon,
  PokemonSpecies,
  PokemonListResponse,
  EvolutionChain,
  Ability,
  Type,
  SimplifiedPokemon,
} from '@/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Pokemon endpoints
export const getPokemonList = async (
  limit: number = 20,
  offset: number = 0
): Promise<PokemonListResponse> => {
  const response = await api.get<PokemonListResponse>(
    `/pokemon?limit=${limit}&offset=${offset}`
  );
  return response.data;
};

export const getPokemonByName = async (name: string): Promise<Pokemon> => {
  const response = await api.get<Pokemon>(`/pokemon/${name.toLowerCase()}`);
  return response.data;
};

export const getPokemonById = async (id: number): Promise<Pokemon> => {
  const response = await api.get<Pokemon>(`/pokemon/${id}`);
  return response.data;
};

export const getPokemonSpecies = async (id: number): Promise<PokemonSpecies> => {
  const response = await api.get<PokemonSpecies>(`/pokemon-species/${id}`);
  return response.data;
};

// Evolution chain endpoint
export const getEvolutionChain = async (id: number): Promise<EvolutionChain> => {
  const response = await api.get<EvolutionChain>(`/evolution-chain/${id}`);
  return response.data;
};

// Ability endpoint
export const getAbility = async (id: number | string): Promise<Ability> => {
  const response = await api.get<Ability>(`/ability/${id}`);
  return response.data;
};

// Type endpoint
export const getType = async (id: number | string): Promise<Type> => {
  const response = await api.get<Type>(`/type/${id}`);
  return response.data;
};

// Helper function to extract ID from URL
export const getIdFromUrl = (url: string): number => {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
};

// Helper function to get simplified Pokemon data for list view
export const getSimplifiedPokemonList = async (
  limit: number = 20,
  offset: number = 0
): Promise<SimplifiedPokemon[]> => {
  const listResponse = await getPokemonList(limit, offset);
  
  // Fetch full data for each Pokemon in parallel
  const pokemonPromises = listResponse.results.map(async (pokemon) => {
    const id = getIdFromUrl(pokemon.url);
    const fullPokemon = await getPokemonById(id);
    
    return {
      id: fullPokemon.id,
      name: fullPokemon.name,
      image: fullPokemon.sprites.other['official-artwork'].front_default || 
             fullPokemon.sprites.front_default || 
             '',
      types: fullPokemon.types.map((t) => t.type.name),
    };
  });
  
  return Promise.all(pokemonPromises);
};

// Search Pokemon by name or ID (partial match)
export const searchPokemon = async (
  query: string
): Promise<SimplifiedPokemon[]> => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();
  
  // If query is a number, search by ID
  if (!isNaN(Number(searchTerm))) {
    try {
      const pokemon = await getPokemonById(Number(searchTerm));
      return [{
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.sprites.other['official-artwork'].front_default || 
               pokemon.sprites.front_default || 
               '',
        types: pokemon.types.map((t) => t.type.name),
      }];
    } catch (error) {
      return [];
    }
  }
  
  // For name search, fetch all Pokemon and filter locally for partial matches
  try {
    // Fetch all Pokemon (up to Gen 9)
    const allPokemon = await getSimplifiedPokemonList(1025, 0);
    
    // Filter by partial name match
    const matches = allPokemon.filter(pokemon => 
      pokemon.name.toLowerCase().includes(searchTerm) ||
      pokemon.id.toString() === searchTerm
    );
    
    return matches;
  } catch (error) {
    // Fallback: try exact match with API
    try {
      const pokemon = await getPokemonByName(searchTerm);
      return [{
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.sprites.other['official-artwork'].front_default || 
               pokemon.sprites.front_default || 
               '',
        types: pokemon.types.map((t) => t.type.name),
      }];
    } catch (fallbackError) {
      return [];
    }
  }
};

// Get Pokemon with full species data
export const getPokemonWithSpecies = async (
  id: number
): Promise<{ pokemon: Pokemon; species: PokemonSpecies }> => {
  const [pokemon, species] = await Promise.all([
    getPokemonById(id),
    getPokemonSpecies(id),
  ]);
  
  return { pokemon, species };
};

// Get full evolution chain from Pokemon ID
export const getFullEvolutionChain = async (
  pokemonId: number
): Promise<EvolutionChain> => {
  const species = await getPokemonSpecies(pokemonId);
  const chainId = getIdFromUrl(species.evolution_chain.url);
  return getEvolutionChain(chainId);
};

// Get English flavor text (Pokedex entry)
export const getEnglishFlavorText = (
  flavorTextEntries: { flavor_text: string; language: { name: string } }[]
): string => {
  const englishEntry = flavorTextEntries.find(
    (entry) => entry.language.name === 'en'
  );
  return englishEntry
    ? englishEntry.flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ')
    : 'No description available.';
};

// Get English name for abilities, moves, etc.
export const getEnglishName = (
  names: { name: string; language: { name: string } }[]
): string => {
  const englishName = names.find((n) => n.language.name === 'en');
  return englishName ? englishName.name : '';
};

export default api;
