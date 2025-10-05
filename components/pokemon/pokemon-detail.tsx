'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { TypeBadge } from '@/components/ui/type-badge';
import { EvolutionChain } from '@/components/pokemon/evolution-chain';
import { TypeEffectiveness } from '@/components/pokemon/type-effectiveness';
import { AbilityTooltip } from '@/components/pokemon/ability-tooltip';
import { PokemonDetailSkeleton } from '@/components/ui/skeleton';
import { 
  getPokemonWithSpecies,
  getEnglishFlavorText,
} from '@/lib/api/pokeapi';
import {
  formatPokemonId,
  formatPokemonName,
  formatHeight,
  formatWeight,
  getStatAbbreviation,
  getStatColor,
  formatGenderRatio,
} from '@/lib/utils';
import { useFavoritesStore } from '@/lib/store/favorites';

interface PokemonDetailProps {
  pokemonId: number;
  onClose: () => void;
  onNavigate?: (id: number) => void;
}

export function PokemonDetail({
  pokemonId,
  onClose,
  onNavigate,
}: PokemonDetailProps) {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const favorite = isFavorite(pokemonId);
  const [isShiny, setIsShiny] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ['pokemon-detail', pokemonId],
    queryFn: () => getPokemonWithSpecies(pokemonId),
  });

  const handlePrevious = () => {
    if (pokemonId > 1 && onNavigate) {
      onNavigate(pokemonId - 1);
    }
  };

  const handleNext = () => {
    if (onNavigate) {
      onNavigate(pokemonId + 1);
    }
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <PokemonDetailSkeleton />
        </motion.div>
      </motion.div>
    );
  }

  if (error || !data) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
        onClick={onClose}
      >
        <div className="text-white text-center">
          <p className="text-xl font-bold">Error loading Pokémon</p>
          <button
            onClick={onClose}
            className="mt-4 px-6 py-2 bg-white text-gray-800 rounded-full font-semibold"
          >
            Close
          </button>
        </div>
      </motion.div>
    );
  }

  const { pokemon, species } = data;
  const flavorText = getEnglishFlavorText(species.flavor_text_entries);
  const genus = species.genera.find((g) => g.language.name === 'en')?.genus || '';
  const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
        >
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-[#DC0A2D] to-[#BC0A23] text-white p-6 rounded-t-3xl z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>
                <div>
                  <span className="text-sm opacity-80">{formatPokemonId(pokemon.id)}</span>
                  <h2 className="text-3xl font-bold">{formatPokemonName(pokemon.name)}</h2>
                  <p className="text-sm opacity-90">{genus}</p>
                </div>
              </div>
              
              <button
                onClick={() => toggleFavorite(pokemon.id)}
                className="p-3 hover:bg-white/20 rounded-full transition-colors"
                aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart
                  className={`w-8 h-8 ${
                    favorite ? 'fill-white text-white' : 'text-white'
                  }`}
                />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={handlePrevious}
                disabled={pokemonId === 1}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* Image and Basic Info */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Image */}
              <div className="flex flex-col items-center">
                <div className="relative w-full aspect-square max-w-sm bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 flex items-center justify-center overflow-hidden">
                  {/* Shiny Badge */}
                  {isShiny && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-white px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg"
                    >
                      <Sparkles className="w-4 h-4" />
                      SHINY
                    </motion.div>
                  )}
                  
                  {/* Sparkle Effect */}
                  {isShiny && (
                    <div className="absolute inset-0 pointer-events-none">
                      <motion.div
                        animate={{
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-yellow-200/20 via-pink-200/20 to-purple-200/20"
                      />
                    </div>
                  )}
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isShiny ? 'shiny' : 'normal'}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {(isShiny ? pokemon.sprites.other['official-artwork'].front_shiny : pokemon.sprites.other['official-artwork'].front_default) ? (
                        <Image
                          src={isShiny && pokemon.sprites.other['official-artwork'].front_shiny 
                            ? pokemon.sprites.other['official-artwork'].front_shiny 
                            : pokemon.sprites.other['official-artwork'].front_default || ''}
                          alt={`${isShiny ? 'Shiny ' : ''}${pokemon.name}`}
                          width={400}
                          height={400}
                          className="object-contain drop-shadow-2xl"
                          priority
                        />
                      ) : (
                        <div className="text-gray-400 text-6xl">?</div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Shiny Toggle Button */}
                <div className="mt-4">
                  <button
                    onClick={() => setIsShiny(!isShiny)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-lg ${
                      isShiny
                        ? 'bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    <Sparkles className="w-5 h-5" />
                    {isShiny ? 'Show Normal' : 'Show Shiny'}
                  </button>
                </div>

                {/* Types */}
                <div className="flex gap-3 mt-4">
                  {pokemon.types.map((type) => (
                    <TypeBadge key={type.type.name} type={type.type.name} className="text-base px-6 py-2" />
                  ))}
                </div>
              </div>

              {/* Basic Info */}
              <div className="space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Pokédex Entry</h3>
                  <p className="text-gray-600 leading-relaxed">{flavorText}</p>
                </div>

                {/* Physical Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-500 mb-1">Height</p>
                    <p className="text-2xl font-bold text-gray-800">{formatHeight(pokemon.height)}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-500 mb-1">Weight</p>
                    <p className="text-2xl font-bold text-gray-800">{formatWeight(pokemon.weight)}</p>
                  </div>
                </div>

                {/* Gender Ratio */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500 mb-1">Gender Ratio</p>
                  <p className="text-lg font-bold text-gray-800">{formatGenderRatio(species.gender_rate)}</p>
                </div>

                {/* Abilities */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Abilities</h3>
                  <p className="text-sm text-gray-500 mb-3">Hover or click for details</p>
                  <div className="space-y-2">
                    {pokemon.abilities.map((ability) => (
                      <AbilityTooltip
                        key={ability.ability.name}
                        abilityName={ability.ability.name}
                        isHidden={ability.is_hidden}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Base Stats</h3>
              <div className="space-y-3">
                {pokemon.stats.map((stat) => {
                  const percentage = (stat.base_stat / 255) * 100;
                  return (
                    <div key={stat.stat.name}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-gray-700 w-24">
                          {getStatAbbreviation(stat.stat.name)}
                        </span>
                        <span className="font-bold text-gray-800 w-12 text-right">
                          {stat.base_stat}
                        </span>
                        <div className="flex-1 ml-4 bg-gray-200 rounded-full h-6 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className={`h-full ${getStatColor(stat.base_stat)} rounded-full`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {/* Total */}
                <div className="pt-3 border-t-2 border-gray-300">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-800 text-lg">TOTAL</span>
                    <span className="font-bold text-gray-800 text-xl">{totalStats}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                <p className="text-sm text-blue-600 mb-1">Capture Rate</p>
                <p className="text-2xl font-bold text-blue-800">{species.capture_rate}</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                <p className="text-sm text-green-600 mb-1">Base Happiness</p>
                <p className="text-2xl font-bold text-green-800">{species.base_happiness}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                <p className="text-sm text-purple-600 mb-1">Base Experience</p>
                <p className="text-2xl font-bold text-purple-800">{pokemon.base_experience}</p>
              </div>
            </div>

            {/* Evolution Chain */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
              <EvolutionChain 
                pokemonId={pokemon.id} 
                onPokemonClick={onNavigate}
              />
            </div>

            {/* Type Effectiveness */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Type Effectiveness</h3>
              <TypeEffectiveness types={pokemon.types.map((t) => t.type.name)} />
            </div>

            {/* Legendary/Mythical Status */}
            {(species.is_legendary || species.is_mythical) && (
              <div className="bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-yellow-400 rounded-xl p-4">
                <p className="text-lg font-bold text-amber-800 text-center">
                  {species.is_legendary && '⭐ Legendary Pokémon'}
                  {species.is_mythical && '✨ Mythical Pokémon'}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
