import { create } from 'zustand';
import type {
  GeographicCoordinates,
  LocationSelection,
} from '@/features/geography/types';

interface LocationStore {
  selection: LocationSelection | null;
  setSelection: (selection: LocationSelection | null) => void;
  setCoordinates: (coordinates: GeographicCoordinates | undefined) => void;
  clear: () => void;
}

export const useLocationStore = create<LocationStore>((set) => ({
  selection: null,
  setSelection: (selection) => set({ selection }),
  setCoordinates: (coordinates) =>
    set((state) => ({
      selection: state.selection ? { ...state.selection, coordinates } : null,
    })),
  clear: () => set({ selection: null }),
}));
