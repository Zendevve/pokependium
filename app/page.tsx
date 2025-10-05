'use client';

import { useState } from 'react';
import { GitCompare } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { SearchBar } from '@/components/pokemon/search-bar';
import { PokemonList } from '@/components/pokemon/pokemon-list';
import { PokemonDetail } from '@/components/pokemon/pokemon-detail';
import { PokemonCompare } from '@/components/pokemon/pokemon-compare';
import { FavoritesView } from '@/components/pokemon/favorites-view';
import { PokemonFiltersComponent, type PokemonFilters } from '@/components/pokemon/pokemon-filters';
import { useCompareStore } from '@/lib/store/compare';
import { useFavoritesStore } from '@/lib/store/favorites';

export default function Home() {
  const [selectedPokemonId, setSelectedPokemonId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCompare, setShowCompare] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [filters, setFilters] = useState<PokemonFilters>({
    generation: null,
    type: null,
    sortBy: 'number',
  });

  const { selectedPokemon } = useCompareStore();
  const { favorites } = useFavoritesStore();
  const compareCount = selectedPokemon.filter((p) => p !== null).length;

  const handlePokemonClick = (id: number) => {
    setSelectedPokemonId(id);
  };

  const handleCloseDetail = () => {
    setSelectedPokemonId(null);
  };

  const handleNavigate = (id: number) => {
    setSelectedPokemonId(id);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: PokemonFilters) => {
    setFilters(newFilters);
  };

  // Show favorites view if toggled
  if (showFavorites) {
    return (
      <>
        <FavoritesView
          onPokemonClick={handlePokemonClick}
          onBack={() => setShowFavorites(false)}
        />

        {/* Pokemon Detail Modal */}
        {selectedPokemonId && (
          <PokemonDetail
            pokemonId={selectedPokemonId}
            onClose={handleCloseDetail}
            onNavigate={handleNavigate}
          />
        )}
      </>
    );
  }

  return (
    <>
      {/* Modern Navbar */}
      <Navbar
        onFavoritesClick={() => setShowFavorites(true)}
        onCompareClick={() => setShowCompare(true)}
        compareCount={compareCount}
      />

      {/* Main Content */}
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-24 pb-12">
        <div className="max-w-[1920px] mx-auto px-6">
          {/* Hero Section */}
          <div className="mb-12 text-center">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              Discover Your <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Pokémon</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore comprehensive data, stats, and details for every Pokémon across all generations
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto mb-12 space-y-6">
            <SearchBar onSearch={handleSearch} />
            
            {/* Filters */}
            <div className="flex justify-center">
              <PokemonFiltersComponent
                onFilterChange={handleFilterChange}
                currentFilters={filters}
              />
            </div>
          </div>

          {/* Pokemon Grid */}
          <PokemonList
            onPokemonClick={handlePokemonClick}
            searchQuery={searchQuery}
            filters={filters}
          />
        </div>
      </main>

      {/* Pokemon Detail Modal */}
      {selectedPokemonId && (
        <PokemonDetail
          pokemonId={selectedPokemonId}
          onClose={handleCloseDetail}
          onNavigate={handleNavigate}
        />
      )}

      {/* Pokemon Compare Modal */}
      {showCompare && (
        <PokemonCompare
          onClose={() => setShowCompare(false)}
          onPokemonClick={handlePokemonClick}
        />
      )}

    </>
  );
}
