<template>
  <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-30 sticky top-0 shadow-sm backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90 transition-all duration-300">
    <div class="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Left: Mobile Toggle & Breadcrumbs -->
      <div class="flex items-center flex-1">
        <button 
          type="button" 
          class="lg:hidden p-2 -ml-2 mr-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 transition-colors"
          @click="$emit('toggleMobileSidebar')"
        >
          <span class="sr-only">Open sidebar</span>
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <!-- Breadcrumbs / Page Title -->
        <div class="flex flex-col justify-center">
          <h2 class="text-lg font-semibold text-slate-800 dark:text-white leading-tight">
            {{ pageTitle }}
          </h2>
          <div class="hidden sm:flex text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            <span>Admin</span>
            <span class="mx-1">/</span>
            <span class="capitalize">{{ pageTitle.toLowerCase() }}</span>
          </div>
        </div>
      </div>

      <!-- Right: Actions & Profile -->
      <div class="flex items-center space-x-2 sm:space-x-4">
        <!-- Search (Desktop) -->
        <div class="hidden md:block relative mr-2">
           <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search class="h-4 w-4 text-slate-400" />
           </div>
           <input 
             type="text" 
             placeholder="Search..." 
             class="block w-full pl-10 pr-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all duration-200"
           />
        </div>

        <!-- Notifications -->
        <button class="relative p-2 rounded-full text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500">
          <span class="sr-only">View notifications</span>
          <Bell class="h-5 w-5" />
          <span class="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse"></span>
        </button>
        
        <!-- Profile Dropdown -->
        <div class="relative ml-3" ref="profileDropdownRef">
           <button 
             @click="isProfileOpen = !isProfileOpen"
             class="flex items-center max-w-xs rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-200"
             :class="isProfileOpen ? 'ring-2 ring-primary-500 ring-offset-2' : ''"
           >
             <span class="sr-only">Open user menu</span>
             <div class="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 overflow-hidden border border-slate-200 dark:border-slate-600">
               <img v-if="userAvatar" :src="userAvatar" alt="User" class="h-full w-full object-cover" />
               <span v-else>AD</span>
             </div>
             <div class="hidden md:block ml-3 text-left">
                <p class="text-sm font-medium text-slate-700 dark:text-slate-200">Administrator</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">admin@vca.com</p>
             </div>
             <ChevronDown class="hidden md:block ml-2 h-4 w-4 text-slate-400 transition-transform duration-200" :class="isProfileOpen ? 'transform rotate-180' : ''" />
           </button>

           <!-- Dropdown Menu -->
           <transition
             enter-active-class="transition ease-out duration-100"
             enter-from-class="transform opacity-0 scale-95"
             enter-to-class="transform opacity-100 scale-100"
             leave-active-class="transition ease-in duration-75"
             leave-from-class="transform opacity-100 scale-100"
             leave-to-class="transform opacity-0 scale-95"
           >
             <div 
               v-if="isProfileOpen" 
               class="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50 divide-y divide-slate-100 dark:divide-slate-700"
             >
               <div class="px-4 py-2 border-b border-slate-100 dark:border-slate-700 md:hidden">
                  <p class="text-sm font-medium text-slate-900 dark:text-white">Administrator</p>
                  <p class="text-xs text-slate-500 dark:text-slate-400 truncate">admin@vca.com</p>
               </div>
               
               <div class="py-1">
                 <a href="#" class="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Your Profile</a>
                 <a href="#" class="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Settings</a>
               </div>
               
               <div class="py-1">
                 <button 
                   @click="logout" 
                   class="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                 >
                   Sign out
                 </button>
               </div>
             </div>
           </transition>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter, useRoute } from 'vue-router';
import { Bell, Search, ChevronDown } from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();

defineEmits(['toggleMobileSidebar']);

const isProfileOpen = ref(false);
const profileDropdownRef = ref<HTMLElement | null>(null);

const userAvatar = computed(() => {
  // Placeholder for user avatar logic
  return null; 
});

const pageTitle = computed(() => {
  return (route.name as string) || 'Dashboard';
});

const logout = () => {
  isProfileOpen.value = false;
  authStore.logout();
  router.push('/login');
};

// Close dropdown when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  if (profileDropdownRef.value && !profileDropdownRef.value.contains(event.target as Node)) {
    isProfileOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>
