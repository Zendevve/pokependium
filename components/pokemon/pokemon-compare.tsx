'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeftRight, Loader2, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { TypeBadge } from '@/components/ui/type-badge';
import { AbilityTooltip } from '@/components/pokemon/ability-tooltip';
import { getPokemonWithSpecies } from '@/lib/api/pokeapi';
import {
  formatPokemonId,
  formatPokemonName,
  formatHeight,
  formatWeight,
  getStatAbbreviation,
  getStatColor,
} from '@/lib/utils';
import { useCompareStore } from '@/lib/store/compare';

interface PokemonCompareProps {
  onClose: () => void;
  onPokemonClick?: (id: number) => void;
}

export function PokemonCompare({ onClose, onPokemonClick }: PokemonCompareProps) {
  const { selectedPokemon, removeFromCompare, swapPokemon, clearCompare } = useCompareStore();

  const { data: pokemon1 } = useQuery({
    queryKey: ['pokemon-compare', selectedPokemon[0]],
    queryFn: () => getPokemonWithSpecies(selectedPokemon[0]!),
    enabled: selectedPokemon[0] !== null,
  });

  const { data: pokemon2 } = useQuery({
    queryKey: ['pokemon-compare', selectedPokemon[1]],
    queryFn: () => getPokemonWithSpecies(selectedPokemon[1]!),
    enabled: selectedPokemon[1] !== null,
  });

  const bothLoaded = pokemon1 && pokemon2;

  if (!selectedPokemon[0] && !selectedPokemon[1]) {
    return null;
  }

  const handleClose = () => {
    clearCompare();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-[#DC0A2D] to-[#BC0A23] text-white p-6 rounded-t-3xl z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <h2 className="text-3xl font-bold">Compare Pokémon</h2>
              </div>
              <div className="flex gap-2">
                {bothLoaded && (
                  <button
                    onClick={swapPokemon}
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <ArrowLeftRight className="w-5 h-5" />
                    Swap
                  </button>
                )}
                <button
                  onClick={handleClose}
                  className="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          {/* Comparison Content */}
          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Pokemon 1 */}
              <PokemonCompareCard
                data={pokemon1}
                slot={0}
                onRemove={() => removeFromCompare(0)}
                onCardClick={onPokemonClick}
              />

              {/* Pokemon 2 */}
              <PokemonCompareCard
                data={pokemon2}
                slot={1}
                onRemove={() => removeFromCompare(1)}
                onCardClick={onPokemonClick}
              />
            </div>

            {/* Stats Comparison */}
            {bothLoaded && (
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Stat Comparison</h3>
                <StatsComparison pokemon1={pokemon1} pokemon2={pokemon2} />
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function PokemonCompareCard({
  data,
  slot,
  onRemove,
  onCardClick,
}: {
  data: any;
  slot: number;
  onRemove: () => void;
  onCardClick?: (id: number) => void;
}) {
  if (!data) {
    return (
      <div className="border-4 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-gray-400 text-lg font-semibold">
          Slot {slot + 1} Empty
        </p>
        <p className="text-gray-400 text-sm mt-2">
          Select a Pokémon to compare
        </p>
      </div>
    );
  }

  const { pokemon, species } = data;
  const totalStats = pokemon.stats.reduce((sum: number, stat: any) => sum + stat.base_stat, 0);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 relative border-2 border-gray-200">
      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-10"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Pokemon Image */}
      <div
        className="relative h-48 flex items-center justify-center mb-4 cursor-pointer"
        onClick={() => onCardClick?.(pokemon.id)}
      >
        {pokemon.sprites.other['official-artwork'].front_default ? (
          <Image
            src={pokemon.sprites.other['official-artwork'].front_default}
            alt={pokemon.name}
            width={180}
            height={180}
            className="object-contain drop-shadow-2xl hover:scale-110 transition-transform"
          />
        ) : (
          <div className="text-gray-400 text-6xl">?</div>
        )}
      </div>

      {/* Pokemon Info */}
      <div className="text-center space-y-3">
        <div>
          <p className="text-sm text-gray-500">{formatPokemonId(pokemon.id)}</p>
          <h3 className="text-2xl font-bold text-gray-800">
            {formatPokemonName(pokemon.name)}
          </h3>
        </div>

        {/* Types */}
        <div className="flex gap-2 justify-center">
          {pokemon.types.map((type: any) => (
            <TypeBadge key={type.type.name} type={type.type.name} />
          ))}
        </div>

        {/* Basic Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-white rounded-lg p-3">
            <p className="text-xs text-gray-500">Height</p>
            <p className="text-lg font-bold text-gray-800">
              {formatHeight(pokemon.height)}
            </p>
          </div>
          <div className="bg-white rounded-lg p-3">
            <p className="text-xs text-gray-500">Weight</p>
            <p className="text-lg font-bold text-gray-800">
              {formatWeight(pokemon.weight)}
            </p>
          </div>
        </div>

        {/* Total Stats */}
        <div className="bg-[#DC0A2D] text-white rounded-lg p-3">
          <p className="text-sm opacity-90">Total Base Stats</p>
          <p className="text-3xl font-bold">{totalStats}</p>
        </div>

        {/* Abilities */}
        <div className="text-left">
          <p className="text-sm font-bold text-gray-700 mb-2">Abilities</p>
          <div className="space-y-2">
            {pokemon.abilities.map((ability: any) => (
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
  );
}

function StatsComparison({ pokemon1, pokemon2 }: { pokemon1: any; pokemon2: any }) {
  const stats1 = pokemon1.pokemon.stats;
  const stats2 = pokemon2.pokemon.stats;

  return (
    <div className="space-y-4">
      {stats1.map((stat1: any, index: number) => {
        const stat2 = stats2[index];
        const diff = stat1.base_stat - stat2.base_stat;
        const maxStat = Math.max(stat1.base_stat, stat2.base_stat);

        return (
          <div key={stat1.stat.name} className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-gray-700 w-24">
                {getStatAbbreviation(stat1.stat.name)}
              </span>
              <div className="flex items-center gap-4 flex-1 justify-center">
                <div className="text-right w-16">
                  <span className={`text-lg font-bold ${diff > 0 ? 'text-green-600' : diff < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                    {stat1.base_stat}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {diff > 0 ? (
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  ) : diff < 0 ? (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  ) : (
                    <Minus className="w-5 h-5 text-gray-400" />
                  )}
                  <span className="text-sm text-gray-500 w-12 text-center">
                    {diff > 0 ? `+${diff}` : diff}
                  </span>
                </div>
                <div className="text-left w-16">
                  <span className={`text-lg font-bold ${diff < 0 ? 'text-green-600' : diff > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                    {stat2.base_stat}
                  </span>
                </div>
              </div>
            </div>
            {/* Visual bars */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getStatColor(stat1.base_stat)}`}
                  style={{ width: `${(stat1.base_stat / maxStat) * 100}%` }}
                />
              </div>
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getStatColor(stat2.base_stat)}`}
                  style={{ width: `${(stat2.base_stat / maxStat) * 100}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
