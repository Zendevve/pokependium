'use client';

import { useMemo } from 'react';
import { Shield, ShieldAlert, ShieldOff, Zap, ZapOff } from 'lucide-react';
import { TypeBadge } from '@/components/ui/type-badge';
import { calculateTypeEffectiveness } from '@/lib/utils/type-effectiveness';

interface TypeEffectivenessProps {
  types: string[];
}

export function TypeEffectiveness({ types }: TypeEffectivenessProps) {
  const effectiveness = useMemo(
    () => calculateTypeEffectiveness(types),
    [types]
  );

  const hasWeaknesses = effectiveness.weak.length > 0 || effectiveness.doubleWeak.length > 0;
  const hasResistances = effectiveness.resistant.length > 0 || effectiveness.doubleResistant.length > 0;
  const hasImmunities = effectiveness.immune.length > 0;

  if (!hasWeaknesses && !hasResistances && !hasImmunities) {
    return (
      <div className="text-center py-4 text-gray-500">
        <p>No special type interactions</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Double Weaknesses (4x) */}
      {effectiveness.doubleWeak.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-red-600 text-lg">Double Weak (4×)</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {effectiveness.doubleWeak.map((type) => (
              <div key={type} className="relative">
                <TypeBadge type={type} className="text-base" />
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  4×
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weaknesses (2x) */}
      {effectiveness.weak.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-600" />
            <h4 className="font-bold text-orange-600 text-lg">Weak (2×)</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {effectiveness.weak.map((type) => (
              <div key={type} className="relative">
                <TypeBadge type={type} className="text-base" />
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  2×
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resistances (0.5x) */}
      {effectiveness.resistant.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            <h4 className="font-bold text-green-600 text-lg">Resistant (½×)</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {effectiveness.resistant.map((type) => (
              <div key={type} className="relative">
                <TypeBadge type={type} className="text-base" />
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  ½
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Double Resistances (0.25x) */}
      {effectiveness.doubleResistant.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <h4 className="font-bold text-blue-600 text-lg">Double Resistant (¼×)</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {effectiveness.doubleResistant.map((type) => (
              <div key={type} className="relative">
                <TypeBadge type={type} className="text-base" />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  ¼
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Immunities (0x) */}
      {effectiveness.immune.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ShieldOff className="w-5 h-5 text-purple-600" />
            <h4 className="font-bold text-purple-600 text-lg">Immune (0×)</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {effectiveness.immune.map((type) => (
              <div key={type} className="relative">
                <TypeBadge type={type} className="text-base opacity-75" />
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  0×
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="text-blue-600 mt-1">
            <ZapOff className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-blue-800 font-medium">
              <strong>Battle Tip:</strong> This Pokémon takes{' '}
              {effectiveness.doubleWeak.length > 0 ? (
                <span className="text-red-600 font-bold">4× damage</span>
              ) : effectiveness.weak.length > 0 ? (
                <span className="text-orange-600 font-bold">2× damage</span>
              ) : (
                'normal damage'
              )}{' '}
              from certain types. Use resistances to your advantage!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
