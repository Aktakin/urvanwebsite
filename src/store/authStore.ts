import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  enrollCourse: (courseId: string) => void;
  completelesson: (lessonId: string) => void;
}

// Simulated user database (in real app, this would be backend)
const getUsers = (): Record<string, { user: User; password: string }> => {
  if (typeof window === 'undefined') return {};
  const stored = localStorage.getItem('urvan-users');
  return stored ? JSON.parse(stored) : {};
};

const saveUsers = (users: Record<string, { user: User; password: string }>) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('urvan-users', JSON.stringify(users));
  }
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      signIn: async (email: string, password: string): Promise<boolean> => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const users = getUsers();
        const userData = users[email];
        
        if (userData && userData.password === password) {
          set({ 
            user: userData.user, 
            isAuthenticated: true, 
            isLoading: false 
          });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },

      signUp: async (name: string, email: string, password: string): Promise<boolean> => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const users = getUsers();
        
        if (users[email]) {
          set({ isLoading: false });
          return false; // User already exists
        }
        
        const newUser: User = {
          id: crypto.randomUUID(),
          email,
          name,
          enrolledCourses: [],
          completedLessons: [],
          createdAt: new Date().toISOString(),
        };
        
        users[email] = { user: newUser, password };
        saveUsers(users);
        
        set({ 
          user: newUser, 
          isAuthenticated: true, 
          isLoading: false 
        });
        return true;
      },

      signOut: () => {
        set({ user: null, isAuthenticated: false });
      },

      enrollCourse: (courseId: string) => {
        const { user } = get();
        if (!user) return;
        
        if (!user.enrolledCourses.includes(courseId)) {
          const updatedUser = {
            ...user,
            enrolledCourses: [...user.enrolledCourses, courseId],
          };
          
          // Update in localStorage
          const users = getUsers();
          if (users[user.email]) {
            users[user.email].user = updatedUser;
            saveUsers(users);
          }
          
          set({ user: updatedUser });
        }
      },

      completelesson: (lessonId: string) => {
        const { user } = get();
        if (!user) return;
        
        if (!user.completedLessons.includes(lessonId)) {
          const updatedUser = {
            ...user,
            completedLessons: [...user.completedLessons, lessonId],
          };
          
          // Update in localStorage
          const users = getUsers();
          if (users[user.email]) {
            users[user.email].user = updatedUser;
            saveUsers(users);
          }
          
          set({ user: updatedUser });
        }
      },
    }),
    {
      name: 'urvan-auth',
    }
  )
);




