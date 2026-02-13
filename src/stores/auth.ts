import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { safeStorage } from '@/utils/storage';

interface User {
  id: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  details?: any;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(safeStorage.getItem('token'));

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === 'ADMIN');
  const isStudent = computed(() => user.value?.role === 'STUDENT');

  function setToken(newToken: string) {
    token.value = newToken;
    safeStorage.setItem('token', newToken);
  }

  function setUser(newUser: User) {
    user.value = newUser;
  }

  function logout() {
    token.value = null;
    user.value = null;
    safeStorage.removeItem('token');
    // We can't use router here easily if not setup inside component, 
    // but usually we call logout from component.
    // Or return a promise.
    window.location.href = '/login';
  }

  async function login(credentials: any) {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        return { success: true };
      }
      return { success: false, error: data.error, details: data.details };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  }

  async function register(studentData: any) {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });
      const data = await response.json();
      return data;
    } catch (error) {
        return { success: false, error: 'Registration failed' };
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    isStudent,
    login,
    logout,
    register,
    setUser
  };
});