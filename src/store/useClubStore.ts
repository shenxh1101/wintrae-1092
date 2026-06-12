import { create } from 'zustand';
import type { Club } from '../types';
import { clubs } from '../data/clubs';

interface ClubState {
  clubs: Club[];
  
  getClubById: (id: string) => Club | undefined;
  toggleFollow: (clubId: string) => void;
}

export const useClubStore = create<ClubState>((set, get) => ({
  clubs,

  getClubById: (id) => get().clubs.find((c) => c.id === id),

  toggleFollow: (clubId) => {
    set((state) => ({
      clubs: state.clubs.map((c) =>
        c.id === clubId ? { ...c, isFollowed: !c.isFollowed, memberCount: c.isFollowed ? c.memberCount - 1 : c.memberCount + 1 } : c
      ),
    }));
  },
}));
