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
        v-if="isMobileOpen" 
        class="fixed inset-0 z-40 bg-slate-900/80 backdrop-blur-sm lg:hidden"
        @click="$emit('closeMobile')"
      ></div>
    </transition>

    <!-- Sidebar Container -->
    <div 
      :class="[
        'fixed inset-y-0 left-0 z-50 bg-slate-900 text-white shadow-xl transition-all duration-300 ease-in-out border-r border-slate-800',
        isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0',
        isDesktopCollapsed ? 'lg:w-20' : 'lg:w-64'
      ]"
    >
      <div class="flex flex-col h-full">
        <!-- Logo / Brand -->
        <div class="flex items-center h-16 px-4 bg-slate-950/50 border-b border-slate-800" :class="isDesktopCollapsed ? 'justify-center' : 'justify-between'">
          <div class="flex items-center overflow-hidden whitespace-nowrap">
            <div class="h-8 w-8 rounded bg-primary-600 flex items-center justify-center flex-shrink-0">
               <span class="font-bold text-lg">V</span>
            </div>
            <transition name="fade">
              <span v-if="!isDesktopCollapsed" class="ml-3 text-xl font-bold tracking-wider text-white">
                VCA ADMIN
              </span>
            </transition>
          </div>
          
          <!-- Mobile Close Button -->
          <button 
            v-if="isMobileOpen" 
            @click="$emit('closeMobile')"
            class="lg:hidden text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- User Profile Summary (Desktop Collapsible) -->
        <div class="border-b border-slate-800 overflow-hidden transition-all duration-300">
           <div 
             class="flex items-center transition-all duration-300"
             :class="isDesktopCollapsed ? 'p-2 justify-center' : 'px-4 py-4'"
           >
              <div class="h-10 w-10 rounded-full bg-slate-700 ring-2 ring-slate-600 flex items-center justify-center text-sm font-bold flex-shrink-0 relative">
                  AD
                  <span class="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-slate-900"></span>
              </div>
              <transition name="fade">
                <div v-if="!isDesktopCollapsed" class="ml-3 min-w-0">
                    <p class="text-sm font-medium text-white truncate">Administrator</p>
                    <p class="text-xs text-slate-400 truncate">admin@vca.com</p>
                </div>
              </transition>
           </div>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 mt-4 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          <router-link 
            v-for="item in navigation" 
            :key="item.name" 
            :to="item.href" 
            active-class="bg-primary-600 text-white shadow-lg shadow-primary-900/20"
            class="group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200 relative"
            :class="isDesktopCollapsed ? 'justify-center' : ''"
            @click="$emit('closeMobile')"
            :title="isDesktopCollapsed ? item.name : ''"
          >
            <component 
              :is="item.icon" 
              class="h-5 w-5 flex-shrink-0 transition-colors duration-200" 
              :class="[ 
                $route.path === item.href ? 'text-white' : 'text-slate-400 group-hover:text-white',
                isDesktopCollapsed ? '' : 'mr-3'
              ]"
            />
            <transition name="fade">
              <span v-if="!isDesktopCollapsed" class="whitespace-nowrap">{{ item.name }}</span>
            </transition>
            
            <!-- Tooltip for collapsed mode -->
            <div v-if="isDesktopCollapsed" class="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-lg">
              {{ item.name }}
            </div>
          </router-link>
        </nav>

        <!-- Bottom Actions -->
        <div class="p-4 border-t border-slate-800 space-y-2">
           <!-- Collapse Toggle (Desktop only) -->
           <button 
              @click="$emit('toggleCollapse')"
              class="hidden lg:flex w-full items-center px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:bg-slate-800 hover:text-white transition-colors"
              :class="isDesktopCollapsed ? 'justify-center' : ''"
              :title="isDesktopCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'"
           >
              <component :is="isDesktopCollapsed ? ChevronRight : ChevronLeft" class="h-5 w-5" :class="isDesktopCollapsed ? '' : 'mr-3'" />
              <transition name="fade">
                <span v-if="!isDesktopCollapsed">Collapse</span>
              </transition>
           </button>

           <!-- Logout -->
           <button 
              @click="logout"
              class="flex items-center w-full px-3 py-2 text-sm font-medium text-red-400 rounded-lg hover:bg-red-900/20 hover:text-red-300 transition-colors"
              :class="isDesktopCollapsed ? 'justify-center' : ''"
              :title="isDesktopCollapsed ? 'Sign Out' : ''"
           >
              <LogOut class="h-5 w-5" :class="isDesktopCollapsed ? '' : 'mr-3'" />
              <transition name="fade">
                <span v-if="!isDesktopCollapsed">Sign Out</span>
              </transition>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { 
  LayoutDashboard, 
  Upload, 
  FileText,
  Trophy,
  CalendarCheck,
  Megaphone,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next';

defineProps<{
  isMobileOpen: boolean;
  isDesktopCollapsed: boolean;
}>();

defineEmits(['closeMobile', 'toggleCollapse']);

const router = useRouter();
const authStore = useAuthStore();

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Matches', href: '/admin/matches', icon: Trophy },
  { name: 'Attendance', href: '/admin/attendance', icon: CalendarCheck },
  { name: 'Announcements', href: '/admin/announcements', icon: Megaphone },
  { name: 'Import Data', href: '/admin/import', icon: Upload },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
];

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, width 0s linear 0.2s; /* delay width change */
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  width: 0;
  display: none;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(30, 41, 59, 0.5); 
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(71, 85, 105, 0.8); 
  border-radius: 4px;
}
</style>
