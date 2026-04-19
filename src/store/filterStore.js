import { create } from 'zustand';

export const useFilterStore = create((set) => ({
  activeFilter: 'All',
  setFilter: (filter) => set({ activeFilter: filter })
}));
