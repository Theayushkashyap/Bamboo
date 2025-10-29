import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, GeoPoint, UserRole } from '@shared/types';
import { mockUsers } from '@/lib/mock-data';

interface SessionState {
  currentUser: User;
  userRole: UserRole;
  userLocation: GeoPoint | null;
  setCurrentUser: (user: User) => void;
  setUserRole: (role: UserRole) => void;
  setUserLocation: (location: GeoPoint | null) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      currentUser: mockUsers[0],
      userRole: 'BUYER',
      userLocation: { lat: 12.9716, lng: 77.5946 },
      setCurrentUser: (user) => set({ currentUser: user, userRole: user.role }),
      setUserRole: (role) => set({ userRole: role }),
      setUserLocation: (location) => set({ userLocation: location }),
    }),
    {
      name: 'bamboo-session-storage',
    }
  )
);
