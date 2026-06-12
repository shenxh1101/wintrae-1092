import { create } from 'zustand';
import type { User, Registration, PointRecord } from '../types';
import { currentUser, registrations, pointRecords } from '../data/users';

interface UserState {
  currentUser: User;
  registrations: Registration[];
  pointRecords: PointRecord[];
  favoriteActivityIds: string[];
  followingClubIds: string[];
  
  registerActivity: (activityId: string, formData: Record<string, any>) => void;
  cancelRegistration: (registrationId: string) => void;
  toggleFavorite: (activityId: string) => boolean;
  toggleFollow: (clubId: string) => boolean;
  isActivityFavorite: (activityId: string) => boolean;
  isClubFollowed: (clubId: string) => boolean;
}

export const useUserStore = create<UserState>((set, get) => ({
  currentUser,
  registrations,
  pointRecords,
  favoriteActivityIds: ['a1', 'a3', 'a6'],
  followingClubIds: ['c1', 'c3', 'c6'],

  registerActivity: (activityId: string, formData: Record<string, any>) => {
    const { currentUser, registrations } = get();
    const newRegistration: Registration = {
      id: `r_${Date.now()}`,
      activityId,
      activityTitle: '新活动',
      activityCover: '',
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      userStudentId: currentUser.studentId,
      userDepartment: currentUser.department,
      status: 'approved',
      formData,
      createdAt: new Date().toISOString(),
    };
    set({ registrations: [...registrations, newRegistration] });
  },

  cancelRegistration: (registrationId: string) => {
    set((state) => ({
      registrations: state.registrations.map((r) =>
        r.id === registrationId ? { ...r, status: 'cancelled' as const } : r
      ),
    }));
  },

  toggleFavorite: (activityId: string) => {
    const { favoriteActivityIds } = get();
    const isFavorite = favoriteActivityIds.includes(activityId);
    if (isFavorite) {
      set({ favoriteActivityIds: favoriteActivityIds.filter((id) => id !== activityId) });
      return false;
    } else {
      set({ favoriteActivityIds: [...favoriteActivityIds, activityId] });
      return true;
    }
  },

  toggleFollow: (clubId: string) => {
    const { followingClubIds } = get();
    const isFollowed = followingClubIds.includes(clubId);
    if (isFollowed) {
      set({ followingClubIds: followingClubIds.filter((id) => id !== clubId) });
      return false;
    } else {
      set({ followingClubIds: [...followingClubIds, clubId] });
      return true;
    }
  },

  isActivityFavorite: (activityId: string) => {
    return get().favoriteActivityIds.includes(activityId);
  },

  isClubFollowed: (clubId: string) => {
    return get().followingClubIds.includes(clubId);
  },
}));
