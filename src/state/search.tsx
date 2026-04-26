import { create } from "zustand";

export const useSearch = create(
    (set) => ({
      search: "",
      addSearch: (search: string) => {
        set(() => {
          return { search };
        });
      },
      removeSearch: () => {
        set(() => ({ search: "" }));
      },
      clearAll: () =>
        set({
          search: "",
        }),
    })
);
