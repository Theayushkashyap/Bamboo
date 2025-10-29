import { create } from 'zustand';
import type { User, GeoPoint } from '@shared/types';
import { mockUsers } from '@/lib/mock-data';

interface SessionState {
  currentUser: User;
  userLocation: GeoPoint | null;
  setCurrentUser: (user: User) => void;
  setUserLocation: (location: GeoPoint | null) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  currentUser: mockUsers[0],
  userLocation: { lat: 12.9716, lng: 77.5946 },
  setCurrentUser: (user) => set({ currentUser: user }),
  setUserLocation: (location) => set({ userLocation: location }),
}));
