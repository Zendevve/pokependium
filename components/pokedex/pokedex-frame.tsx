'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PokedexFrameProps {
  children: ReactNode;
}

export function PokedexFrame({ children }: PokedexFrameProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        {/* Pokedex Device Frame */}
        <div className="bg-gradient-to-br from-[#DC0A2D] via-[#CC0A28] to-[#BC0A23] rounded-3xl shadow-2xl p-6 relative">
          {/* Top decoration - LED indicators */}
          <div className="flex items-center gap-4 mb-6">
            {/* Large LED */}
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 10px rgba(59, 130, 246, 0.5)',
                  '0 0 20px rgba(59, 130, 246, 0.8)',
                  '0 0 10px rgba(59, 130, 246, 0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-16 h-16 rounded-full bg-blue-400 border-4 border-white shadow-inner relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-500"></div>
              <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-white/40"></div>
            </motion.div>

            {/* Small LEDs */}
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-red-500 border-2 border-white shadow-inner"></div>
              <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white shadow-inner"></div>
              <div className="w-6 h-6 rounded-full bg-green-400 border-2 border-white shadow-inner"></div>
            </div>
          </div>

          {/* Screen */}
          <div className="bg-[#1A1A2E] rounded-2xl p-4 shadow-inner border-8 border-gray-800 relative overflow-hidden">
            {/* CRT screen effect overlay */}
            <div className="absolute inset-0 pointer-events-none z-10 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white to-transparent animate-pulse"></div>
            </div>

            {/* Screen content */}
            <div className="bg-[#E8F4F8] rounded-lg min-h-[600px] relative overflow-hidden">
              {children}
            </div>
          </div>

          {/* Bottom controls */}
          <div className="mt-6 flex items-center justify-between">
            {/* D-pad */}
            <div className="relative w-32 h-32">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 grid grid-cols-3 grid-rows-3 gap-0">
                  <div className="col-start-2 row-start-1 bg-gray-800 rounded-t-lg"></div>
                  <div className="col-start-1 row-start-2 bg-gray-800 rounded-l-lg"></div>
                  <div className="col-start-2 row-start-2 bg-gray-700"></div>
                  <div className="col-start-3 row-start-2 bg-gray-800 rounded-r-lg"></div>
                  <div className="col-start-2 row-start-3 bg-gray-800 rounded-b-lg"></div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-full bg-blue-600 border-4 border-blue-800 shadow-lg hover:bg-blue-500 transition-colors cursor-pointer"></div>
              <div className="w-16 h-16 rounded-full bg-red-600 border-4 border-red-800 shadow-lg hover:bg-red-500 transition-colors cursor-pointer"></div>
            </div>

            {/* Small buttons */}
            <div className="flex gap-3">
              <div className="w-12 h-6 rounded-full bg-green-600 border-2 border-green-800"></div>
              <div className="w-12 h-6 rounded-full bg-yellow-500 border-2 border-yellow-700"></div>
            </div>
          </div>
        </div>

        {/* Pokedex branding */}
        <div className="text-center mt-6">
          <h1 className="text-4xl font-bold text-[#DC0A2D] tracking-wider" style={{ fontFamily: "var(--font-pixel)" }}>
            POKÉDEX
          </h1>
          <p className="text-gray-600 mt-2">Digital Encyclopedia</p>
        </div>
      </motion.div>
    </div>
  );
}
