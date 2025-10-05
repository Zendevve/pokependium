'use client';

import { motion } from 'framer-motion';
import { Heart, GitCompare, Sparkles, Search } from 'lucide-react';
import { useFavoritesStore } from '@/lib/store/favorites';
import { useCompareStore } from '@/lib/store/compare';

interface NavbarProps {
  onFavoritesClick: () => void;
  onCompareClick: () => void;
  compareCount: number;
}

export function Navbar({ onFavoritesClick, onCompareClick, compareCount }: NavbarProps) {
  const { favorites } = useFavoritesStore();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm"
    >
      <div className="max-w-[1920px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl blur-md opacity-50" />
              <div className="relative bg-gradient-to-r from-red-500 to-pink-500 p-3 rounded-2xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                PokéDex
              </h1>
              <p className="text-xs text-gray-500 font-medium">Explore All Pokémon</p>
            </div>
          </div>

          {/* Center - Stats */}
          <div className="hidden md:flex items-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">1000+</p>
              <p className="text-xs text-gray-500">Pokémon</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">18</p>
              <p className="text-xs text-gray-500">Types</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">9</p>
              <p className="text-xs text-gray-500">Generations</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Compare Button */}
            {compareCount > 0 && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={onCompareClick}
                className="relative flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                <GitCompare className="w-5 h-5" />
                <span className="hidden sm:inline">Compare</span>
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {compareCount}
                </span>
              </motion.button>
            )}

            {/* Favorites Button */}
            <button
              onClick={onFavoritesClick}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all hover:scale-105 ${
                favorites.length > 0
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'fill-white' : ''}`} />
              <span className="hidden sm:inline">Favorites</span>
              {favorites.length > 0 && (
                <span className="bg-white text-red-500 px-2 py-0.5 rounded-full text-xs font-bold">
                  {favorites.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
