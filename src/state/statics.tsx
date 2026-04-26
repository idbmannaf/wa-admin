import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * State Management for Statics Store
 * @dynamic
 * @hook {function}
 */
const useStaticsStore = create(
  persist(
    (set) => ({
      statics: null,
      totalRms: 0,
      addStatics: (data: any) =>
        set(() => ({ statics: data, totalRms: data?.totalTowers })),
      clearStatics: () => set(() => ({ statics: null })),
    }),
    { name: "statics" }
  )
);

export default useStaticsStore;
