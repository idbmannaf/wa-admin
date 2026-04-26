import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * State Management for Table Filters
 * @dynamic
 * @hook {function}
 */
const useTableFilters = create(
  persist(
    (set) => ({
      checkedList: [],
      addCheckedList: (data: any) => set(() => ({ checkedList: data })),
      clearCheckedList: () => set(() => ({ checkedList: [] })),
    }),
    { name: "table-filters" }
  )
);

export default useTableFilters;
