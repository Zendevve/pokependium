import { create } from 'zustand';

interface CompareState {
  selectedPokemon: [number | null, number | null];
  addToCompare: (id: number) => void;
  removeFromCompare: (slot: 0 | 1) => void;
  clearCompare: () => void;
  swapPokemon: () => void;
  isInCompare: (id: number) => boolean;
  canAddToCompare: () => boolean;
}

export const useCompareStore = create<CompareState>((set, get) => ({
  selectedPokemon: [null, null],
  
  addToCompare: (id) => {
    const { selectedPokemon } = get();
    
    // Check if already in compare
    if (selectedPokemon[0] === id || selectedPokemon[1] === id) {
      return;
    }
    
    // Add to first empty slot
    if (selectedPokemon[0] === null) {
      set({ selectedPokemon: [id, selectedPokemon[1]] });
    } else if (selectedPokemon[1] === null) {
      set({ selectedPokemon: [selectedPokemon[0], id] });
    }
  },
  
  removeFromCompare: (slot) => {
    const { selectedPokemon } = get();
    const newSelected: [number | null, number | null] = [...selectedPokemon];
    newSelected[slot] = null;
    set({ selectedPokemon: newSelected });
  },
  
  clearCompare: () => {
    set({ selectedPokemon: [null, null] });
  },
  
  swapPokemon: () => {
    const { selectedPokemon } = get();
    set({ selectedPokemon: [selectedPokemon[1], selectedPokemon[0]] });
  },
  
  isInCompare: (id) => {
    const { selectedPokemon } = get();
    return selectedPokemon[0] === id || selectedPokemon[1] === id;
  },
  
  canAddToCompare: () => {
    const { selectedPokemon } = get();
    return selectedPokemon[0] === null || selectedPokemon[1] === null;
  },
}));
