import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * State Management for Statics Store
 * @dynamic
 * @hook {function}
 */
const useTowerDetailsStore = create(
  persist(
    (set) => ({
      towerDetails: null,
      activeAlarms: null,
      addTowerDetails: (data: any) => set(() => ({ towerDetails: data })),
      addActiveAlarms: (data: any) => set(() => ({ activeAlarms: data })),
      clearTowerDetails: () => set(() => ({ towerDetails: null })),
    }),
    {
      name: "tower-details",
    }
  )
);

export default useTowerDetailsStore;
