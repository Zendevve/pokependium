'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, Zap } from 'lucide-react';
import {
  getFullEvolutionChain,
  getPokemonByName,
  getIdFromUrl,
} from '@/lib/api/pokeapi';
import { formatPokemonName, capitalize } from '@/lib/utils';
import type { ChainLink, EvolutionDetail } from '@/types/pokemon';

interface EvolutionChainProps {
  pokemonId: number;
  onPokemonClick?: (id: number) => void;
}

interface EvolutionStage {
  id: number;
  name: string;
  image: string;
  evolvesTo: EvolutionStage[];
  evolutionDetails: EvolutionDetail[];
}

export function EvolutionChain({ pokemonId, onPokemonClick }: EvolutionChainProps) {
  const { data: evolutionChain, isLoading, error } = useQuery({
    queryKey: ['evolution-chain', pokemonId],
    queryFn: () => getFullEvolutionChain(pokemonId),
  });

  // Fetch Pokemon data for each stage in the chain
  const { data: evolutionData } = useQuery({
    queryKey: ['evolution-data', evolutionChain?.id],
    queryFn: async () => {
      if (!evolutionChain) return null;
      
      const parseChain = async (chain: ChainLink): Promise<EvolutionStage> => {
        const id = getIdFromUrl(chain.species.url);
        const pokemon = await getPokemonByName(chain.species.name);
        
        const evolvesTo = await Promise.all(
          chain.evolves_to.map((evolve) => parseChain(evolve))
        );
        
        return {
          id,
          name: chain.species.name,
          image: pokemon.sprites.other['official-artwork'].front_default || 
                 pokemon.sprites.front_default || '',
          evolvesTo,
          evolutionDetails: chain.evolution_details,
        };
      };
      
      return parseChain(evolutionChain.chain);
    },
    enabled: !!evolutionChain,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-8 h-8 animate-spin text-[#DC0A2D]" />
      </div>
    );
  }

  if (error || !evolutionData) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Evolution data unavailable</p>
      </div>
    );
  }

  // Check if Pokemon doesn't evolve
  if (evolutionData.evolvesTo.length === 0 && !hasPreEvolution(evolutionData, pokemonId)) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 font-medium">
          This Pokémon does not evolve
        </p>
      </div>
    );
  }

  return (
    <div className="py-4">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Evolution Chain</h3>
      <div className="overflow-x-auto pb-4">
        <EvolutionStageDisplay
          stage={evolutionData}
          currentPokemonId={pokemonId}
          onPokemonClick={onPokemonClick}
        />
      </div>
    </div>
  );
}

function hasPreEvolution(stage: EvolutionStage, pokemonId: number): boolean {
  if (stage.id !== pokemonId && stage.evolvesTo.length > 0) {
    return true;
  }
  for (const evolution of stage.evolvesTo) {
    if (hasPreEvolution(evolution, pokemonId)) {
      return true;
    }
  }
  return false;
}

interface EvolutionStageDisplayProps {
  stage: EvolutionStage;
  currentPokemonId: number;
  onPokemonClick?: (id: number) => void;
  isFirst?: boolean;
}

function EvolutionStageDisplay({
  stage,
  currentPokemonId,
  onPokemonClick,
  isFirst = true,
}: EvolutionStageDisplayProps) {
  const isCurrent = stage.id === currentPokemonId;

  return (
    <div className="flex items-center gap-4">
      {/* Pokemon Card */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className={`relative ${
          isCurrent ? 'ring-4 ring-[#DC0A2D]' : ''
        } rounded-xl overflow-hidden cursor-pointer bg-white shadow-lg`}
        onClick={() => onPokemonClick?.(stage.id)}
      >
        <div className="relative w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 p-4 flex items-center justify-center">
          {stage.image ? (
            <Image
              src={stage.image}
              alt={stage.name}
              width={120}
              height={120}
              className="object-contain drop-shadow-lg"
            />
          ) : (
            <div className="text-gray-400 text-2xl">?</div>
          )}
        </div>
        <div className="px-3 py-2 bg-white text-center">
          <p className="text-sm font-bold text-gray-800">
            {formatPokemonName(stage.name)}
          </p>
          <p className="text-xs text-gray-500">#{stage.id.toString().padStart(3, '0')}</p>
        </div>
        {isCurrent && (
          <div className="absolute top-2 right-2 bg-[#DC0A2D] text-white text-xs px-2 py-1 rounded-full font-bold">
            Current
          </div>
        )}
      </motion.div>

      {/* Evolution Arrow and Details */}
      {stage.evolvesTo.length > 0 && (
        <div className="flex items-center gap-4">
          {stage.evolvesTo.map((evolution, index) => (
            <div key={`${evolution.id}-${index}`} className="flex items-center gap-4">
              {/* Evolution Method */}
              <div className="flex flex-col items-center gap-2 min-w-[120px]">
                <ArrowRight className="w-6 h-6 text-[#DC0A2D]" />
                <div className="text-center">
                  <EvolutionMethod details={evolution.evolutionDetails[0]} />
                </div>
              </div>

              {/* Next Evolution Stage */}
              <EvolutionStageDisplay
                stage={evolution}
                currentPokemonId={currentPokemonId}
                onPokemonClick={onPokemonClick}
                isFirst={false}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EvolutionMethod({ details }: { details?: EvolutionDetail }) {
  if (!details) {
    return <span className="text-xs text-gray-500">Unknown</span>;
  }

  const getMethodText = () => {
    // Level up
    if (details.min_level) {
      return (
        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm font-semibold">
          Level {details.min_level}
        </div>
      );
    }

    // Item evolution (stones, etc.)
    if (details.item) {
      const itemName = details.item.name.replace('-', ' ');
      return (
        <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg text-sm font-semibold flex items-center gap-1">
          <Zap className="w-3 h-3" />
          {capitalize(itemName)}
        </div>
      );
    }

    // Trade evolution
    if (details.trigger.name === 'trade') {
      if (details.held_item) {
        return (
          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm font-semibold">
            Trade with {capitalize(details.held_item.name.replace('-', ' '))}
          </div>
        );
      }
      return (
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm font-semibold">
          Trade
        </div>
      );
    }

    // Friendship/Happiness
    if (details.min_happiness) {
      return (
        <div className="bg-pink-100 text-pink-800 px-3 py-1 rounded-lg text-sm font-semibold">
          Friendship
        </div>
      );
    }

    // Time of day
    if (details.time_of_day) {
      return (
        <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg text-sm font-semibold">
          {capitalize(details.time_of_day)}
        </div>
      );
    }

    // Location based
    if (details.location) {
      return (
        <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-lg text-sm font-semibold">
          {capitalize(details.location.name.replace('-', ' '))}
        </div>
      );
    }

    // Known move
    if (details.known_move) {
      return (
        <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-lg text-sm font-semibold">
          Learn {capitalize(details.known_move.name.replace('-', ' '))}
        </div>
      );
    }

    // Default
    return (
      <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-lg text-sm font-semibold">
        {capitalize(details.trigger.name)}
      </div>
    );
  };

  return <div className="flex flex-col items-center gap-1">{getMethodText()}</div>;
}
