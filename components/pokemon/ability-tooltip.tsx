'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Loader2 } from 'lucide-react';
import { getAbility } from '@/lib/api/pokeapi';
import { capitalize } from '@/lib/utils';

interface AbilityTooltipProps {
  abilityName: string;
  isHidden?: boolean;
}

export function AbilityTooltip({ abilityName, isHidden = false }: AbilityTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  const { data: ability, isLoading } = useQuery({
    queryKey: ['ability', abilityName],
    queryFn: () => getAbility(abilityName),
    enabled: isOpen,
  });

  const getEnglishEffect = () => {
    if (!ability) return null;
    const englishEffect = ability.effect_entries.find((e) => e.language.name === 'en');
    return englishEffect?.short_effect || englishEffect?.effect || 'No description available.';
  };

  const getEnglishFlavorText = () => {
    if (!ability) return null;
    const englishFlavor = ability.flavor_text_entries.find((f) => f.language.name === 'en');
    return englishFlavor?.flavor_text.replace(/\n/g, ' ') || null;
  };

  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 transition-colors w-full text-left"
      >
        <span className="font-semibold capitalize flex-1">
          {abilityName.replace('-', ' ')}
        </span>
        {isHidden && (
          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
            Hidden
          </span>
        )}
        <Info className="w-4 h-4 text-gray-400" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border-2 border-gray-200 p-4"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            {isLoading ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-6 h-6 animate-spin text-[#DC0A2D]" />
              </div>
            ) : ability ? (
              <div className="space-y-3">
                {/* Header */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    {capitalize(abilityName.replace('-', ' '))}
                    {isHidden && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                        Hidden Ability
                      </span>
                    )}
                  </h3>
                </div>

                {/* Effect */}
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <p className="text-sm font-semibold text-blue-800 mb-1">Effect</p>
                  <p className="text-sm text-blue-900 leading-relaxed">
                    {getEnglishEffect()}
                  </p>
                </div>

                {/* Flavor Text */}
                {getEnglishFlavorText() && (
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Description</p>
                    <p className="text-sm text-gray-600 leading-relaxed italic">
                      {getEnglishFlavorText()}
                    </p>
                  </div>
                )}

                {/* Generation */}
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                  <span>Introduced in</span>
                  <span className="font-semibold text-gray-700">
                    {capitalize(ability.generation.name.replace('-', ' '))}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">Unable to load ability details</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
