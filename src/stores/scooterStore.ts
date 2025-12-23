import { create } from 'zustand';

type Store = {
  minBattery: number;
  activeRentalId: string | null;
  setMinBattery: (v: number) => void;
  setActiveRentalId: (id: string | null) => void;
};

export const useScooterStore = create<Store>((set) => ({
  minBattery: 0,
  activeRentalId: null,
  setMinBattery: (v) => set({ minBattery: v }),
  setActiveRentalId: (id) => set({ activeRentalId: id }),
}));
