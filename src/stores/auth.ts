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
  const isInitializing = ref(true);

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
      
      let data: any;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        return { success: false, error: text || 'Server error' };
      }

      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        return { success: true };
      }
      return { success: false, error: data.error, details: data.details };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error or server unavailable' };
    }
  }

  async function register(studentData: any) {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });

      let data: any;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        return { success: false, error: text || 'Server error' };
      }
      return data;
    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, error: 'Registration failed' };
    }
  }

  async function initialize() {
    if (token.value && !user.value) {
      try {
        const response = await fetch('/api/auth/me', {
          headers: { 'Authorization': `Bearer ${token.value}` },
        });
        
        if (response.ok) {
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const data = await response.json();
            if (data.success) {
              setUser(data.user);
            } else {
              logout();
            }
          } else {
            // Not JSON, something is wrong with server
            user.value = null;
          }
        } else if (response.status === 401) {
          logout();
        } else {
          // Other error (500, etc.), don't logout but don't set user
          user.value = null;
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
        user.value = null;
      }
    }
    isInitializing.value = false;
  }

  return {
    user,
    token,
    isInitializing,
    isAuthenticated,
    isAdmin,
    isStudent,
    login,
    logout,
    register,
    setUser,
    initialize
  };
});