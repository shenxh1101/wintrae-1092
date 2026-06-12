import { create } from 'zustand';
import type { Activity, ActivityCategory } from '../types';
import { activities } from '../data/activities';

interface ActivityState {
  activities: Activity[];
  selectedCategory: ActivityCategory;
  searchQuery: string;
  selectedDate: Date | null;
  sortBy: 'time' | 'hot';
  
  setSelectedCategory: (category: ActivityCategory) => void;
  setSearchQuery: (query: string) => void;
  setSelectedDate: (date: Date | null) => void;
  setSortBy: (sort: 'time' | 'hot') => void;
  getActivityById: (id: string) => Activity | undefined;
  getActivitiesByClub: (clubId: string) => Activity[];
  getFilteredActivities: () => Activity[];
  toggleFavorite: (activityId: string) => void;
  incrementRegistered: (activityId: string) => void;
}

export const useActivityStore = create<ActivityState>((set, get) => ({
  activities,
  selectedCategory: 'all',
  searchQuery: '',
  selectedDate: null,
  sortBy: 'time',

  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSortBy: (sort) => set({ sortBy: sort }),

  getActivityById: (id) => get().activities.find((a) => a.id === id),

  getActivitiesByClub: (clubId) => get().activities.filter((a) => a.clubId === clubId),

  getFilteredActivities: () => {
    const { activities, selectedCategory, searchQuery, selectedDate, sortBy } = get();
    
    let filtered = [...activities];
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((a) => a.category === selectedCategory);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          a.clubName.toLowerCase().includes(query) ||
          a.description.toLowerCase().includes(query)
      );
    }
    
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      filtered = filtered.filter((a) => a.startTime.startsWith(dateStr));
    }
    
    if (sortBy === 'time') {
      filtered.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
    } else {
      filtered.sort((a, b) => b.registeredCount - a.registeredCount);
    }
    
    return filtered;
  },

  toggleFavorite: (activityId) => {
    set((state) => ({
      activities: state.activities.map((a) =>
        a.id === activityId ? { ...a, isFavorite: !a.isFavorite } : a
      ),
    }));
  },

  incrementRegistered: (activityId) => {
    set((state) => ({
      activities: state.activities.map((a) =>
        a.id === activityId
          ? {
              ...a,
              registeredCount: a.registeredCount + (a.registeredCount < a.capacity ? 1 : 0),
              waitlistCount: a.registeredCount >= a.capacity ? a.waitlistCount + 1 : a.waitlistCount,
              isRegistered: true,
            }
          : a
      ),
    }));
  },
}));
