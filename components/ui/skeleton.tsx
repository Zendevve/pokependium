'use client';

import { motion } from 'framer-motion';

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <motion.div
      animate={{
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded ${className}`}
    />
  );
}

export function PokemonCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
      {/* ID Badge */}
      <div className="absolute top-4 left-4 z-10">
        <Skeleton className="w-16 h-6 rounded-xl" />
      </div>

      {/* Image Area */}
      <div className="relative h-56 flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <Skeleton className="w-40 h-40 rounded-full" />
      </div>

      {/* Info Area */}
      <div className="p-5 space-y-3 bg-gradient-to-t from-gray-50 to-transparent">
        {/* Name */}
        <Skeleton className="h-7 w-3/4 mx-auto rounded-lg" />

        {/* Type Badges */}
        <div className="flex gap-2 justify-center">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function PokemonDetailSkeleton() {
  return (
    <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-t-3xl">
        <div className="flex items-center justify-between">
          <Skeleton className="h-10 w-48 bg-white/20" />
          <div className="flex gap-2">
            <Skeleton className="w-10 h-10 rounded-full bg-white/20" />
            <Skeleton className="w-32 h-10 rounded-full bg-white/20" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-8">
        {/* Image and Info Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="flex flex-col items-center space-y-4">
            <Skeleton className="w-full aspect-square max-w-sm rounded-2xl" />
            <div className="flex gap-3">
              <Skeleton className="h-10 w-32 rounded-full" />
              <Skeleton className="h-10 w-32 rounded-full" />
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <Skeleton className="h-6 w-32 mb-2 rounded" />
              <Skeleton className="h-20 w-full rounded-xl" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
            </div>
            <Skeleton className="h-20 rounded-xl" />
          </div>
        </div>

        {/* Stats */}
        <div>
          <Skeleton className="h-8 w-32 mb-4 rounded" />
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-10 w-full rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function StatsPreviewSkeleton() {
  return (
    <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <Skeleton className="h-6 w-24 rounded" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>

        {/* Stats */}
        <div className="space-y-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <Skeleton className="h-4 w-14 rounded" />
              <Skeleton className="flex-1 h-2 rounded-full" />
              <Skeleton className="h-4 w-8 rounded" />
            </div>
          ))}
        </div>

        {/* Abilities */}
        <div className="pt-3 border-t border-gray-100">
          <Skeleton className="h-4 w-16 mb-2 rounded" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        </div>

        {/* Physical Info */}
        <div className="grid grid-cols-2 gap-2">
          <Skeleton className="h-16 rounded-lg" />
          <Skeleton className="h-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
