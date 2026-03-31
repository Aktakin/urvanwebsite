import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AdminState {
  isAdmin: boolean;
  isLoading: boolean;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  adminLogout: () => void;
}

// Admin credentials (in production, this would be in a secure backend)
const ADMIN_EMAIL = 'admin@urvancyber.com';
const ADMIN_PASSWORD = 'admin123'; // Change this to your preferred password

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      isAdmin: false,
      isLoading: false,

      adminLogin: async (email: string, password: string): Promise<boolean> => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({ isAdmin: true, isLoading: false });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },

      adminLogout: () => {
        set({ isAdmin: false });
      },
    }),
    {
      name: 'urvan-admin',
    }
  )
);
