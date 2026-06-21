import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

export interface UserData {
  name: string;
  email: string;
  dob: string;
  phone: string;
}

interface AuthState {
  token: string | null;
  userData: UserData | null;
  isLoading: boolean;
  setTokenAndData: (token: string, userData: UserData) => Promise<void>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  userData: null,
  isLoading: true,
  setTokenAndData: async (token, userData) => {
    await SecureStore.setItemAsync('userToken', token);
    await SecureStore.setItemAsync('userData', JSON.stringify(userData));
    set({ token, userData });
  },
  checkAuth: async () => {
    try {
      const token = await SecureStore.getItemAsync('userToken');
      const dataStr = await SecureStore.getItemAsync('userData');
      if (token && dataStr) {
        set({ token, userData: JSON.parse(dataStr), isLoading: false });
      } else {
        set({ token: null, userData: null, isLoading: false });
      }
    } catch (e) {
      set({ token: null, userData: null, isLoading: false });
    }
  },
  logout: async () => {
    await SecureStore.deleteItemAsync('userToken');
    await SecureStore.deleteItemAsync('userData');
    set({ token: null, userData: null });
  },
}));
