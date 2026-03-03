<template>
  <header class="bg-white/80 dark:bg-vcawarm-950/80 border-b border-vcawarm-200 dark:border-vcawarm-800 z-30 sticky top-0 shadow-sm backdrop-blur-md transition-all duration-300">
    <div class="px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <!-- Left: Mobile Toggle & Breadcrumbs -->
      <div class="flex items-center flex-1">
        <button 
          type="button" 
          class="lg:hidden p-2.5 -ml-2 mr-4 rounded-xl text-vcawarm-500 hover:text-brand-orange hover:bg-vcawarm-100 dark:hover:bg-vcawarm-800 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-all duration-200"
          @click="$emit('toggleMobileSidebar')"
        >
          <span class="sr-only">Open sidebar</span>
          <Menu class="h-6 w-6" />
        </button>

        <!-- Breadcrumbs / Page Title -->
        <div class="flex flex-col justify-center">
          <h2 class="text-xl font-bold text-vcawarm-900 dark:text-white leading-tight tracking-tight">
            {{ formattedPageTitle }}
          </h2>
          <nav class="hidden sm:flex items-center space-x-2 text-xs font-medium text-vcawarm-500 dark:text-vcawarm-400 mt-1">
            <span class="hover:text-brand-orange cursor-pointer transition-colors">Admin</span>
            <ChevronRight class="h-3 w-3 text-vcawarm-300" />
            <span class="text-vcawarm-400">{{ formattedPageTitle }}</span>
          </nav>
        </div>
      </div>

      <!-- Right: Actions & Profile -->
      <div class="flex items-center space-x-3 sm:space-x-5">
        <!-- Search (Desktop) -->
        <div class="hidden md:block relative group">
           <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-brand-orange text-vcawarm-400">
              <Search class="h-4 w-4" />
           </div>
           <input 
             type="text" 
             placeholder="Search dashboard..." 
             class="block pl-10 pr-4 py-2 border border-vcawarm-200 dark:border-vcawarm-700 rounded-xl leading-5 bg-vcawarm-50 dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-100 placeholder-vcawarm-400 focus:outline-none focus:bg-white dark:focus:bg-vcawarm-800 focus:ring-2 focus:ring-brand-yellow/30 focus:border-brand-yellow sm:text-sm transition-all duration-300 w-64 lg:w-80"
           />
        </div>

        <!-- Notifications -->
        <div class="relative" ref="notificationDropdownRef">
          <button 
            @click="isNotificationsOpen = !isNotificationsOpen"
            class="p-2.5 rounded-xl text-vcawarm-500 hover:text-brand-orange hover:bg-vcawarm-100 dark:hover:bg-vcawarm-800 transition-all duration-300 relative group"
            :class="isNotificationsOpen ? 'bg-vcawarm-100 dark:bg-vcawarm-800 text-brand-orange' : ''"
          >
            <Bell class="h-6 w-6 transition-transform group-hover:scale-110" />
            <span class="absolute top-2 right-2.5 block h-2.5 w-2.5 rounded-full bg-brand-orange ring-2 ring-white dark:ring-vcawarm-900 shadow-sm animate-pulse"></span>
          </button>

          <!-- Notification Dropdown -->
          <transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="transform opacity-0 scale-95 translate-y-2"
            enter-to-class="transform opacity-100 scale-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="transform opacity-100 scale-100 translate-y-0"
            leave-to-class="transform opacity-0 scale-95 translate-y-2"
          >
            <div 
              v-if="isNotificationsOpen" 
              class="origin-top-right absolute right-0 mt-3 w-80 rounded-2xl shadow-2xl bg-white dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 focus:outline-none z-50 overflow-hidden"
            >
              <div class="px-5 py-4 border-b border-vcawarm-100 dark:border-vcawarm-800 flex items-center justify-between bg-vcawarm-50/50 dark:bg-vcawarm-800/50">
                <h3 class="text-sm font-black text-vcawarm-900 dark:text-white uppercase tracking-wider">Notifications</h3>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-orange text-white">3 NEW</span>
              </div>
              <div class="max-h-[400px] overflow-y-auto custom-scrollbar">
                <div v-for="notif in notifications" :key="notif.id" class="px-5 py-4 hover:bg-vcawarm-50 dark:hover:bg-vcawarm-800 border-b border-vcawarm-50 dark:border-vcawarm-800/50 transition-colors cursor-pointer group">
                  <div class="flex items-start">
                    <div class="p-2 rounded-xl bg-vcawarm-100 dark:bg-vcawarm-800 group-hover:bg-white dark:group-hover:bg-vcawarm-700 transition-colors">
                      <component :is="notif.icon" class="h-5 w-5" :class="notif.color" />
                    </div>
                    <div class="ml-4 flex-1">
                      <p class="text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50 leading-snug">{{ notif.title }}</p>
                      <p class="text-xs font-medium text-vcawarm-500 dark:text-vcawarm-400 mt-1">{{ notif.time }}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="p-3 text-center border-t border-vcawarm-100 dark:border-vcawarm-800">
                <button class="text-xs font-black text-brand-orange hover:text-brand-yellow transition-colors uppercase tracking-widest">View All Notifications</button>
              </div>
            </div>
          </transition>
        </div>

        <!-- Profile Dropdown -->
        <div class="relative ml-2" ref="profileDropdownRef">
           <button 
             @click="isProfileOpen = !isProfileOpen"
             class="flex items-center p-1.5 rounded-xl hover:bg-vcawarm-100 dark:hover:bg-vcawarm-800 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-all duration-300"
             :class="isProfileOpen ? 'bg-vcawarm-100 dark:bg-vcawarm-800 shadow-inner' : ''"
           >
             <span class="sr-only">Open user menu</span>
             <div class="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-yellow to-brand-orange p-0.5 shadow-md">
               <div class="h-full w-full rounded-[10px] bg-white dark:bg-vcawarm-900 flex items-center justify-center text-xs font-bold text-brand-orange overflow-hidden">
                 <img v-if="userAvatar" :src="userAvatar" alt="User" class="h-full w-full object-cover" />
                 <span v-else>AD</span>
               </div>
             </div>
             <div class="hidden md:block ml-3 text-left">
                <p class="text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50 leading-none">{{ userFullName }}</p>
                <p class="text-[11px] font-medium text-vcawarm-500 dark:text-vcawarm-400 mt-1">{{ userEmail }}</p>
             </div>
             <ChevronDown class="hidden md:block ml-3 h-4 w-4 text-vcawarm-400 transition-transform duration-300" :class="isProfileOpen ? 'rotate-180 text-brand-orange' : ''" />
           </button>

           <!-- Dropdown Menu -->
           <transition
             enter-active-class="transition ease-out duration-200"
             enter-from-class="transform opacity-0 scale-95 translate-y-2"
             enter-to-class="transform opacity-100 scale-100 translate-y-0"
             leave-active-class="transition ease-in duration-150"
             leave-from-class="transform opacity-100 scale-100 translate-y-0"
             leave-to-class="transform opacity-0 scale-95 translate-y-2"
           >
             <div 
               v-if="isProfileOpen" 
               class="origin-top-right absolute right-0 mt-3 w-56 rounded-2xl shadow-2xl py-2 bg-white dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 focus:outline-none z-50 overflow-hidden"
             >
               <div class="px-5 py-4 border-b border-vcawarm-100 dark:border-vcawarm-800 md:hidden">
                  <p class="text-sm font-bold text-vcawarm-900 dark:text-white">{{ userFullName }}</p>
                  <p class="text-xs text-vcawarm-500 dark:text-vcawarm-400 truncate mt-0.5">{{ userEmail }}</p>
               </div>
               
               <div class="py-1.5 px-2">
                 <a href="#" class="flex items-center px-3 py-2 text-sm text-vcawarm-700 dark:text-vcawarm-300 hover:bg-vcawarm-50 dark:hover:bg-vcawarm-800 rounded-lg transition-colors group">
                    <User class="h-4 w-4 mr-3 text-vcawarm-400 group-hover:text-brand-orange" />
                    Your Profile
                 </a>
                 <a href="#" class="flex items-center px-3 py-2 text-sm text-vcawarm-700 dark:text-vcawarm-300 hover:bg-vcawarm-50 dark:hover:bg-vcawarm-800 rounded-lg transition-colors group">
                    <Settings class="h-4 w-4 mr-3 text-vcawarm-400 group-hover:text-brand-orange" />
                    Settings
                 </a>
               </div>
               
               <div class="py-1.5 px-2 border-t border-vcawarm-100 dark:border-vcawarm-800 bg-vcawarm-50/50 dark:bg-vcawarm-800/20">
                 <button 
                   @click="logout" 
                   class="flex items-center w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-semibold group"
                 >
                   <LogOut class="h-4 w-4 mr-3 text-red-400 group-hover:text-red-600" />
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
import { 
  Bell, 
  Search, 
  Menu, 
  LogOut, 
  User, 
  Settings,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Megaphone
} from 'lucide-vue-next';

defineProps<{
  isSidebarCollapsed: boolean;
}>();

defineEmits(['toggleMobileSidebar']);

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();

const isProfileOpen = ref(false);
const isNotificationsOpen = ref(false);
const profileDropdownRef = ref<HTMLElement | null>(null);
const notificationDropdownRef = ref<HTMLElement | null>(null);

const notifications = ref([
  { id: 1, title: 'New Student Registered', time: '5m ago', icon: User, color: 'text-blue-500' },
  { id: 2, title: 'Match Schedule Updated', time: '1h ago', icon: LayoutDashboard, color: 'text-brand-orange' },
  { id: 3, title: 'Urgent Announcement', time: '3h ago', icon: Megaphone, color: 'text-red-500' }
]);

const userAvatar = computed(() => {
  // Placeholder for user avatar logic
  return null; 
});

const userFullName = computed(() => {
    if (!authStore.user) return 'Loading...';
    if (authStore.user.details?.first_name) {
        return `${authStore.user.details.first_name} ${authStore.user.details.last_name || ''}`;
    }
    return 'Administrator';
});

const userEmail = computed(() => authStore.user?.email || 'admin@portal.com');

const pageTitle = computed(() => {
  return (route.name as string) || 'Dashboard';
});

const formattedPageTitle = computed(() => {
    const title = pageTitle.value;
    // Keep it as is if it's already mixed case or capitalized
    if (/[A-Z]/.test(title) && title !== title.toUpperCase()) {
        return title;
    }
    // Otherwise capitalize first letter of each word
    return title.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
});

const logout = () => {
  isProfileOpen.value = false;
  authStore.logout();
  router.push('/login');
};

// Close dropdowns when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  if (profileDropdownRef.value && !profileDropdownRef.value.contains(event.target as Node)) {
    isProfileOpen.value = false;
  }
  if (notificationDropdownRef.value && !notificationDropdownRef.value.contains(event.target as Node)) {
    isNotificationsOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>
