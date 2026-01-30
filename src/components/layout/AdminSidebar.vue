<template>
  <div>
    <!-- Mobile overlay -->
    <transition
      enter-active-class="transition-opacity ease-linear duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity ease-linear duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="isOpen" 
        class="fixed inset-0 z-40 bg-slate-900/80 backdrop-blur-sm lg:hidden"
        @click="$emit('close')"
      ></div>
    </transition>

    <!-- Sidebar -->
    <div 
      :class="[
        'fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen shadow-xl',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
    >
      <!-- Logo / Brand -->
      <div class="flex items-center justify-between h-16 bg-slate-950 px-6">
        <span class="text-xl font-bold tracking-wider text-primary-400">VCA ADMIN</span>
        <button 
          v-if="isOpen" 
          @click="$emit('close')"
          class="lg:hidden text-slate-400 hover:text-white"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- User Profile Summary (Optional) -->
      <div class="px-6 py-4 border-b border-slate-800">
        <div class="flex items-center">
            <div class="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold">
                AD
            </div>
            <div class="ml-3">
                <p class="text-sm font-medium text-white">Administrator</p>
                <p class="text-xs text-slate-400">admin@vca.com</p>
            </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="mt-6 px-4 space-y-2">
        <router-link 
          v-for="item in navigation" 
          :key="item.name" 
          :to="item.href" 
          active-class="bg-primary-600 text-white shadow-md"
          class="group flex items-center px-4 py-3 text-sm font-medium rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200"
          @click="$emit('close')"
        >
          <component 
            :is="item.icon" 
            class="mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200" 
            :class="[ $route.path === item.href ? 'text-white' : 'text-slate-400 group-hover:text-white' ]"
          />
          {{ item.name }}
        </router-link>
      </nav>

      <!-- Bottom Actions -->
      <div class="absolute bottom-0 w-full p-4 border-t border-slate-800">
        <button 
            @click="logout"
            class="flex items-center w-full px-4 py-2 text-sm font-medium text-red-400 rounded-lg hover:bg-slate-800 hover:text-red-300 transition-colors"
        >
            <svg class="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { 
  LayoutDashboard, 
  Upload, 
  FileText, 
  Users,
  Settings
} from 'lucide-vue-next';

defineProps<{
  isOpen: boolean
}>();

defineEmits(['close']);

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Import Data', href: '/admin/import', icon: Upload },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
];

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>
