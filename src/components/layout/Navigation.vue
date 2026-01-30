<template>
  <nav class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <router-link to="/" class="flex-shrink-0 flex items-center space-x-3 group">
          <img 
            :src="vcaLogo" 
            alt="Venkat Cricket Academy Logo" 
            class="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <div class="flex flex-col">
            <span class="font-display font-bold text-lg tracking-wider leading-tight text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">VENKAT</span>
            <span class="font-display font-bold text-xs tracking-wider text-primary-500">CRICKET ACADEMY</span>
          </div>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <router-link to="/" class="nav-link" active-class="active">Home</router-link>
            <router-link v-if="authStore.isAdmin" to="/reports" class="nav-link" active-class="active">Reports</router-link>
            <router-link to="/student/dashboard" class="nav-link" active-class="active">Student</router-link>
            <router-link to="/admin/dashboard" class="nav-link" active-class="active">Admin</router-link>
          </div>
        </div>

        <!-- Search & Actions -->
        <div class="hidden md:flex items-center space-x-4">
          <div class="relative group">
            <input 
              type="text" 
              placeholder="Search..." 
              class="bg-slate-100 dark:bg-slate-800 text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 w-48 focus:w-64 transition-all duration-300 text-slate-900 dark:text-slate-200 placeholder-slate-500" 
            />
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400 absolute left-3 top-2.5 group-focus-within:text-primary-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <Button 
            variant="primary" 
            to="/login" 
            class="rounded-full !px-6 !py-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all" 
            aria-label="Login"
          >
            Login
          </Button>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button @click="isOpen = !isOpen" class="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white focus:outline-none p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform -translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-2 opacity-0"
    >
      <div v-show="isOpen" class="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-xl">
        <div class="px-4 pt-2 pb-6 space-y-2">
          <router-link to="/" class="mobile-nav-link" active-class="active" @click="isOpen = false">Home</router-link>
          <router-link to="/student/dashboard" class="mobile-nav-link" active-class="active" @click="isOpen = false">Student</router-link>
          
          <div class="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <input type="text" placeholder="Search..." class="w-full bg-slate-100 dark:bg-slate-800 text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4" />
            <Button 
              variant="primary" 
              to="/login" 
              class="w-full justify-center" 
              @click="isOpen = false"
              aria-label="Login"
            >
                Login
            </Button>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import Button from '../ui/Button.vue';
import vcaLogo from '@/assets/vca-logo.png';

const isOpen = ref(false);
const authStore = useAuthStore();
</script>

<style scoped lang="postcss">
.nav-link {
  @apply text-slate-600 dark:text-slate-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative;
}

.nav-link:hover {
  @apply text-primary-600 dark:text-primary-400;
}

.nav-link::after {
  content: '';
  @apply absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 opacity-0;
  left: 50%;
  transform: translateX(-50%);
}

.nav-link:hover::after,
.nav-link.active::after {
  @apply w-full opacity-100;
}

.nav-link.active {
  @apply text-primary-600 dark:text-primary-400 font-semibold;
}

.mobile-nav-link {
  @apply block px-4 py-3 rounded-lg text-base font-medium text-slate-600 dark:text-slate-300 transition-colors;
}

.mobile-nav-link:hover {
  @apply bg-slate-50 dark:bg-slate-800 text-primary-600 dark:text-primary-400;
}

.mobile-nav-link.active {
  @apply bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400;
}
</style>