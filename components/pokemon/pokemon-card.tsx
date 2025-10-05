'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, GitCompare } from 'lucide-react';
import { TypeBadge } from '@/components/ui/type-badge';
import { StatsPreviewTooltip } from './stats-preview-tooltip';
import { formatPokemonId, formatPokemonName } from '@/lib/utils';
import { useFavoritesStore } from '@/lib/store/favorites';
import { useCompareStore } from '@/lib/store/compare';
import { useToast } from '@/lib/contexts/toast-context';
import type { SimplifiedPokemon } from '@/types/pokemon';

interface PokemonCardProps {
  pokemon: SimplifiedPokemon;
  onClick: () => void;
}

export function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const { isInCompare, addToCompare, canAddToCompare } = useCompareStore();
  const toast = useToast();
  const [showPreview, setShowPreview] = useState(false);
  const favorite = isFavorite(pokemon.id);
  const inCompare = isInCompare(pokemon.id);
  const canCompare = canAddToCompare();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const wasFavorite = favorite;
    toggleFavorite(pokemon.id);
    
    if (wasFavorite) {
      toast.info(`Removed ${formatPokemonName(pokemon.name)} from favorites`);
    } else {
      toast.success(`Added ${formatPokemonName(pokemon.name)} to favorites!`);
    }
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!inCompare && canCompare) {
      addToCompare(pokemon.id);
      toast.success(`Added ${formatPokemonName(pokemon.name)} to comparison!`);
    } else if (!canCompare) {
      toast.warning('Comparison is full! Remove a Pokémon first.');
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      onMouseEnter={() => setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
      className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100"
    >
      {/* Stats Preview Tooltip */}
      <StatsPreviewTooltip pokemonId={pokemon.id} isVisible={showPreview} />
      {/* Action buttons */}
      <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleCompareClick}
          disabled={inCompare || !canCompare}
          className={`p-2.5 rounded-xl backdrop-blur-xl transition-all shadow-lg ${
            inCompare
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
              : canCompare
              ? 'bg-white/90 hover:bg-white text-gray-700 hover:scale-110'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          aria-label="Add to compare"
        >
          <GitCompare className="w-4 h-4" />
        </button>
        <button
          onClick={handleFavoriteClick}
          className="p-2.5 rounded-xl bg-white/90 backdrop-blur-xl hover:bg-white transition-all shadow-lg hover:scale-110"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-4 h-4 ${
              favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Pokemon ID */}
      <div className="absolute top-4 left-4 z-10">
        <span className="text-xs font-black text-gray-400 bg-gray-50 px-3 py-1.5 rounded-xl">
          {formatPokemonId(pokemon.id)}
        </span>
      </div>
      
      {/* Compare Badge */}
      {inCompare && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-16 right-4 z-10"
        >
          <span className="text-xs font-bold text-white bg-gradient-to-r from-blue-500 to-purple-500 px-3 py-1 rounded-xl shadow-lg">
            Selected
          </span>
        </motion.div>
      )}

      {/* Pokemon Image */}
      <div className="relative h-56 flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        {pokemon.image ? (
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            width={180}
            height={180}
            className="object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-300"
            priority={pokemon.id <= 20}
          />
        ) : (
          <div className="w-40 h-40 bg-gray-100 rounded-full flex items-center justify-center">
            <span className="text-gray-300 text-5xl">?</span>
          </div>
        )}
      </div>

      {/* Pokemon Info */}
      <div className="p-5 space-y-3 bg-gradient-to-t from-gray-50 to-transparent">
        <h3 className="text-xl font-black text-gray-900 text-center">
          {formatPokemonName(pokemon.name)}
        </h3>

        {/* Type Badges */}
        <div className="flex gap-2 justify-center flex-wrap">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
