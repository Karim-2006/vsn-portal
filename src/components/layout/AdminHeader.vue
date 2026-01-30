<template>
  <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-20 sticky top-0">
    <div class="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div class="flex items-center">
        <button 
          type="button" 
          class="lg:hidden p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 mr-2"
          @click="$emit('toggleSidebar')"
        >
          <span class="sr-only">Open sidebar</span>
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h2 class="text-lg font-semibold text-slate-800 dark:text-white lg:hidden">Admin Portal</h2>
      </div>

      <div class="flex items-center space-x-4">
        <!-- Optional: Add notification bell or other actions here -->
        
        <div class="flex items-center border-l border-slate-200 dark:border-slate-700 pl-4 ml-4">
           <span class="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-300 mr-4">Welcome, Admin</span>
           <button 
             @click="logout" 
             class="text-sm px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded-md font-medium transition-colors"
           >
             Logout
           </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

defineEmits(['toggleSidebar']);

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>
