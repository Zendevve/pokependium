'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown } from 'lucide-react';
import { TypeBadge } from '@/components/ui/type-badge';

export interface PokemonFilters {
  generation: string | null;
  types: string[];
  sortBy: 'number' | 'name';
}

interface PokemonFiltersProps {
  onFilterChange: (filters: PokemonFilters) => void;
  currentFilters: PokemonFilters;
}

const GENERATIONS = [
  { value: '1', label: 'Gen I (1-151)', range: [1, 151] },
  { value: '2', label: 'Gen II (152-251)', range: [152, 251] },
  { value: '3', label: 'Gen III (252-386)', range: [252, 386] },
  { value: '4', label: 'Gen IV (387-493)', range: [387, 493] },
  { value: '5', label: 'Gen V (494-649)', range: [494, 649] },
  { value: '6', label: 'Gen VI (650-721)', range: [650, 721] },
  { value: '7', label: 'Gen VII (722-809)', range: [722, 809] },
  { value: '8', label: 'Gen VIII (810-905)', range: [810, 905] },
  { value: '9', label: 'Gen IX (906+)', range: [906, 9999] },
];

const TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];

export function PokemonFiltersComponent({
  onFilterChange,
  currentFilters,
}: PokemonFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerationChange = (generation: string | null) => {
    onFilterChange({ ...currentFilters, generation });
  };

  const handleTypeChange = (type: string) => {
    const currentTypes = currentFilters.types || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type];
    onFilterChange({ ...currentFilters, types: newTypes });
  };

  const handleSortChange = (sortBy: 'number' | 'name') => {
    onFilterChange({ ...currentFilters, sortBy });
  };

  const handleClearFilters = () => {
    onFilterChange({ generation: null, types: [], sortBy: 'number' });
  };

  const hasActiveFilters = currentFilters.generation || (currentFilters.types && currentFilters.types.length > 0);

  return (
    <div className="relative">
      {/* Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
          hasActiveFilters
            ? 'bg-[#DC0A2D] text-white hover:bg-[#BC0A23]'
            : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
        }`}
      >
        <Filter className="w-5 h-5" />
        <span>Filters</span>
        {hasActiveFilters && (
          <span className="ml-1 bg-white text-[#DC0A2D] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
            {(currentFilters.generation ? 1 : 0) + (currentFilters.types?.length || 0)}
          </span>
        )}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Filter Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-0 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 p-6 z-50 min-w-[400px]"
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-800">Filter Pokémon</h3>
                {hasActiveFilters && (
                  <button
                    onClick={handleClearFilters}
                    className="text-sm text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
                  >
                    <X className="w-4 h-4" />
                    Clear All
                  </button>
                )}
              </div>

              {/* Generation Filter */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700">Generation</label>
                <div className="grid grid-cols-3 gap-2">
                  {GENERATIONS.map((gen) => (
                    <button
                      key={gen.value}
                      onClick={() =>
                        handleGenerationChange(
                          currentFilters.generation === gen.value ? null : gen.value
                        )
                      }
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        currentFilters.generation === gen.value
                          ? 'bg-[#DC0A2D] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {gen.label.split(' (')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700">Type (Multiple)</label>
                <div className="grid grid-cols-3 gap-2">
                  {TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleTypeChange(type)}
                      className={`relative overflow-hidden rounded-lg transition-all ${
                        currentFilters.types?.includes(type)
                          ? 'ring-4 ring-[#DC0A2D] scale-105'
                          : 'hover:scale-105'
                      }`}
                    >
                      <TypeBadge type={type} className="w-full justify-center" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700">Sort By</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSortChange('number')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      currentFilters.sortBy === 'number'
                        ? 'bg-[#DC0A2D] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Pokédex #
                  </button>
                  <button
                    onClick={() => handleSortChange('name')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      currentFilters.sortBy === 'name'
                        ? 'bg-[#DC0A2D] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Name (A-Z)
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper function to get generation range
export function getGenerationRange(generation: string | null): [number, number] | null {
  if (!generation) return null;
  const gen = GENERATIONS.find((g) => g.value === generation);
  return gen ? (gen.range as [number, number]) : null;
}
