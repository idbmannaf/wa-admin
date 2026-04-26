import { create } from "zustand";

/**
 * State Management for Menu
 * @dynamic
 * @hook {function}
 */
const useMenuStore = create((set) => ({
  isCollapsed: false,
  handleCollapsed: (data: any) => set(() => ({ isCollapsed: data })),
  clearCollapsed: () => set(() => ({ isCollapsed: false })),
}));

export default useMenuStore;
