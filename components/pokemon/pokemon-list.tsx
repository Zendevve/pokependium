'use client';

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PokemonCard } from './pokemon-card';
import { PokemonCardSkeleton } from '@/components/ui/skeleton';
import { getSimplifiedPokemonList, searchPokemon } from '@/lib/api/pokeapi';
import { getGenerationRange, type PokemonFilters } from './pokemon-filters';
import type { SimplifiedPokemon } from '@/types/pokemon';

interface PokemonListProps {
  onPokemonClick: (id: number) => void;
  searchQuery?: string;
  filters: PokemonFilters;
}

const POKEMON_PER_PAGE = 20;

export function PokemonList({
  onPokemonClick,
  searchQuery = '',
  filters,
}: PokemonListProps) {
  const [page, setPage] = useState(0);

  // Query for Pokemon list
  const { data: rawPokemonList, isLoading, error } = useQuery<SimplifiedPokemon[]>({
    queryKey: ['pokemon-list', page, searchQuery],
    queryFn: async () => {
      if (searchQuery.trim()) {
        // Search mode
        return searchPokemon(searchQuery);
      }
      // Normal pagination mode
      return getSimplifiedPokemonList(POKEMON_PER_PAGE, page * POKEMON_PER_PAGE);
    },
  });

  // Apply filters and sorting
  const pokemonList = useMemo(() => {
    if (!rawPokemonList) return [];

    let filtered = [...rawPokemonList];

    // Filter by generation
    if (filters.generation) {
      const range = getGenerationRange(filters.generation);
      if (range) {
        filtered = filtered.filter(
          (p) => p.id >= range[0] && p.id <= range[1]
        );
      }
    }

    // Filter by type
    if (filters.type) {
      filtered = filtered.filter((p) =>
        p.types.some((t) => t.toLowerCase() === filters.type?.toLowerCase())
      );
    }

    // Sort
    if (filters.sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
  }, [rawPokemonList, filters]);

  const handlePrevPage = () => {
    if (page > 0) {
      setPage(page - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    setPage(page + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        {/* Skeleton Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
          {Array.from({ length: 20 }).map((_, index) => (
            <PokemonCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-red-600 font-medium text-lg">
            Error loading Pokémon data
          </p>
          <p className="text-gray-600 mt-2">Please try again later</p>
        </div>
      </div>
    );
  }

  if (!pokemonList || pokemonList.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-gray-600 font-medium text-lg">
            No Pokémon found
          </p>
          <p className="text-gray-500 mt-2">
            Try a different search term
          </p>
        </div>
      </div>
    );
  }

  const isSearchMode = searchQuery.trim().length > 0;
  const hasActiveFilters = filters.generation || filters.type;
  const showPagination = !isSearchMode && !hasActiveFilters && pokemonList.length === POKEMON_PER_PAGE;

  return (
    <div className="space-y-8">
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6 shadow-sm">
          <p className="text-sm text-gray-700 font-medium flex items-center gap-2">
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              {pokemonList.length}
            </span>
            Pokémon found
            {filters.generation && ` from Generation ${filters.generation}`}
            {filters.type && ` of type ${filters.type.charAt(0).toUpperCase() + filters.type.slice(1)}`}
          </p>
        </div>
      )}

      {/* Pokemon Grid - Modern responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {pokemonList.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onClick={() => onPokemonClick(pokemon.id)}
          />
        ))}
      </div>

      {/* Pagination Controls - Modern design */}
      {showPagination && (
        <div className="flex items-center justify-center gap-4 pt-8">
          <button
            onClick={handlePrevPage}
            disabled={page === 0}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed hover:shadow-xl hover:scale-105 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="px-6 py-4 rounded-2xl bg-white border-2 border-gray-200 font-bold text-gray-800 shadow-sm">
            Page {page + 1}
          </div>

          <button
            onClick={handleNextPage}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold hover:shadow-xl hover:scale-105 transition-all"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
