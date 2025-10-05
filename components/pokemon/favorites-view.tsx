'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Heart, Trash2, Download, ArrowLeft, Loader2 } from 'lucide-react';
import { PokemonCard } from './pokemon-card';
import { getPokemonById } from '@/lib/api/pokeapi';
import { useFavoritesStore } from '@/lib/store/favorites';
import { useToast } from '@/lib/contexts/toast-context';
import type { SimplifiedPokemon } from '@/types/pokemon';

interface FavoritesViewProps {
  onPokemonClick: (id: number) => void;
  onBack: () => void;
}

export function FavoritesView({ onPokemonClick, onBack }: FavoritesViewProps) {
  const { favorites } = useFavoritesStore();
  const toast = useToast();

  // Fetch all favorite Pokémon
  const { data: favoritePokemon, isLoading } = useQuery<SimplifiedPokemon[]>({
    queryKey: ['favorites-pokemon', favorites],
    queryFn: async () => {
      if (favorites.length === 0) return [];
      
      const pokemonPromises = favorites.map(async (id) => {
        const pokemon = await getPokemonById(id);
        return {
          id: pokemon.id,
          name: pokemon.name,
          image: pokemon.sprites.other['official-artwork'].front_default || 
                 pokemon.sprites.front_default || 
                 '',
          types: pokemon.types.map((t) => t.type.name),
        };
      });
      
      return Promise.all(pokemonPromises);
    },
    enabled: favorites.length > 0,
  });

  const handleClearAll = () => {
    if (confirm('Are you sure you want to remove all favorites?')) {
      const count = favorites.length;
      favorites.forEach((id) => {
        useFavoritesStore.getState().removeFavorite(id);
      });
      toast.success(`Cleared ${count} Pokémon from favorites!`);
    }
  };

  const handleExport = () => {
    const data = {
      exportDate: new Date().toISOString(),
      totalFavorites: favorites.length,
      favorites: favoritePokemon?.map((p) => ({
        id: p.id,
        name: p.name,
        types: p.types,
      })) || [],
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pokedex-favorites-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success(`Exported ${favorites.length} favorites to JSON!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#DC0A2D] to-[#BC0A23] rounded-3xl shadow-2xl p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-white" />
              </button>
              <div className="flex items-center gap-3">
                <Heart className="w-8 h-8 text-white fill-white" />
                <div>
                  <h1 className="text-3xl font-bold text-white">My Favorites</h1>
                  <p className="text-white/80 text-sm">
                    {favorites.length} Pokémon saved
                  </p>
                </div>
              </div>
            </div>

            {favorites.length > 0 && (
              <div className="flex gap-3">
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors text-white font-semibold"
                >
                  <Download className="w-5 h-5" />
                  Export
                </button>
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500/80 rounded-full hover:bg-red-600 transition-colors text-white font-semibold"
                >
                  <Trash2 className="w-5 h-5" />
                  Clear All
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {isLoading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <Loader2 className="w-12 h-12 animate-spin text-[#DC0A2D] mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Loading favorites...</p>
              </div>
            </div>
          ) : favorites.length === 0 ? (
            <EmptyState onBack={onBack} />
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <p className="text-sm text-gray-500 mb-1">Total Favorites</p>
                  <p className="text-4xl font-bold text-[#DC0A2D]">{favorites.length}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <p className="text-sm text-gray-500 mb-1">Most Common Type</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {getMostCommonType(favoritePokemon)}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <p className="text-sm text-gray-500 mb-1">Latest Addition</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {favoritePokemon && favoritePokemon.length > 0
                      ? `#${favoritePokemon[favoritePokemon.length - 1].id}`
                      : '-'}
                  </p>
                </div>
              </div>

              {/* Pokémon Grid */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {favoritePokemon?.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      onClick={() => onPokemonClick(pokemon.id)}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function EmptyState({ onBack }: { onBack: () => void }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <Heart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            No Favorites Yet
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            Start building your collection by clicking the heart icon on any Pokémon card!
          </p>
        </div>

        <button
          onClick={onBack}
          className="px-8 py-4 bg-[#DC0A2D] text-white rounded-full font-bold text-lg hover:bg-[#BC0A23] transition-colors shadow-lg"
        >
          Browse Pokémon
        </button>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Quick Tips</h3>
          <ul className="text-left text-gray-600 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#DC0A2D] font-bold">•</span>
              <span>Click the heart icon on any Pokémon card to add it to favorites</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC0A2D] font-bold">•</span>
              <span>Your favorites are saved locally and persist across sessions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC0A2D] font-bold">•</span>
              <span>Export your collection anytime as a JSON file</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function getMostCommonType(pokemon?: SimplifiedPokemon[]): string {
  if (!pokemon || pokemon.length === 0) return '-';

  const typeCounts: Record<string, number> = {};
  
  pokemon.forEach((p) => {
    p.types.forEach((type) => {
      typeCounts[type] = (typeCounts[type] || 0) + 1;
    });
  });

  const mostCommon = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0];
  return mostCommon ? mostCommon[0].charAt(0).toUpperCase() + mostCommon[0].slice(1) : '-';
}
