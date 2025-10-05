'use client';

import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';
import { getPokemonById } from '@/lib/api/pokeapi';
import { getStatAbbreviation, getStatColor } from '@/lib/utils';
import { StatsPreviewSkeleton } from '@/components/ui/skeleton';

interface StatsPreviewTooltipProps {
  pokemonId: number;
  isVisible: boolean;
}

export function StatsPreviewTooltip({ pokemonId, isVisible }: StatsPreviewTooltipProps) {
  const { data: pokemon, isLoading } = useQuery({
    queryKey: ['pokemon-preview', pokemonId],
    queryFn: () => getPokemonById(pokemonId),
    enabled: isVisible,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="absolute left-full top-0 ml-4 z-50 pointer-events-none"
        >
          {isLoading ? (
            <StatsPreviewSkeleton />
          ) : pokemon ? (
            <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900">Quick Stats</h3>
                <div className="flex items-center gap-1.5 bg-gradient-to-r from-yellow-100 to-amber-100 px-3 py-1 rounded-full">
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  <span className="text-sm font-bold text-amber-800">
                    {pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0)}
                  </span>
                </div>
              </div>

              {/* Compact Stats */}
              <div className="space-y-2">
                {pokemon.stats.map((stat) => {
                  const percentage = (stat.base_stat / 255) * 100;
                  return (
                    <div key={stat.stat.name} className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500 w-14">
                        {getStatAbbreviation(stat.stat.name)}
                      </span>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getStatColor(stat.base_stat)} transition-all`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-700 w-8 text-right">
                        {stat.base_stat}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Abilities */}
              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs font-bold text-gray-500 mb-2">Abilities</p>
                <div className="flex flex-wrap gap-1.5">
                  {pokemon.abilities.map((ability) => (
                    <span
                      key={ability.ability.name}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        ability.is_hidden
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {ability.ability.name.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              {/* Physical Info */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="bg-blue-50 rounded-lg px-3 py-2">
                  <p className="text-xs text-blue-600 font-medium">Height</p>
                  <p className="text-sm font-bold text-blue-900">
                    {(pokemon.height / 10).toFixed(1)}m
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg px-3 py-2">
                  <p className="text-xs text-purple-600 font-medium">Weight</p>
                  <p className="text-sm font-bold text-purple-900">
                    {(pokemon.weight / 10).toFixed(1)}kg
                  </p>
                </div>
              </div>

              {/* Hint */}
              <p className="text-xs text-gray-400 text-center pt-2">
                Click card for full details
              </p>
            </div>
            </div>
          ) : null}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
