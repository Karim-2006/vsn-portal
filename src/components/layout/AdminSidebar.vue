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
      class="fixed inset-y-0 left-0 z-50 bg-vcawarm-900 text-vcawarm-300 shadow-2xl transition-all duration-300 ease-in-out border-r border-vcawarm-800 flex flex-col"
      :class="[
        isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0',
        isDesktopCollapsed ? 'lg:w-20' : 'lg:w-64'
      ]"
    >
      <!-- Logo / Brand -->
      <div class="flex items-center h-20 px-6 bg-vcawarm-950/50 border-b border-vcawarm-800 shrink-0" :class="isDesktopCollapsed ? 'justify-center' : 'justify-between'">
        <div class="flex items-center overflow-hidden whitespace-nowrap min-w-0">
          <div class="bg-brand-yellow p-1.5 rounded-lg flex-shrink-0">
            <span class="h-6 w-6 flex items-center justify-center font-bold text-vcawarm-900">A</span>
          </div>
          <transition name="fade">
            <span v-if="!isDesktopCollapsed" class="ml-3 text-xl font-bold tracking-tight text-white truncate">
              PORTAL <span class="text-brand-yellow">ADMIN</span>
            </span>
          </transition>
        </div>
        
        <!-- Mobile Close Button -->
        <button 
          v-if="isMobileOpen" 
          @click="$emit('closeMobile')"
          class="lg:hidden text-vcawarm-400 hover:text-white p-2 rounded-lg hover:bg-vcawarm-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow"
        >
          <X class="h-6 w-6" />
        </button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        <router-link 
          v-for="item in navigation" 
          :key="item.name" 
          :to="item.href" 
          class="group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 relative mb-1"
          :class="[
            $route.path.startsWith(item.href) 
              ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20' 
              : 'text-vcawarm-400 hover:bg-vcawarm-800 hover:text-white',
            isDesktopCollapsed ? 'justify-center px-2' : ''
          ]"
          @click="$emit('closeMobile')"
        >
          <component 
            :is="item.icon" 
            class="h-5 w-5 flex-shrink-0 transition-colors duration-200" 
            :class="[ 
              $route.path.startsWith(item.href) ? 'text-white' : 'text-vcawarm-400 group-hover:text-white',
              isDesktopCollapsed ? '' : 'mr-4'
            ]"
          />
          
          <transition name="fade">
            <span v-if="!isDesktopCollapsed" class="whitespace-nowrap">{{ item.name }}</span>
          </transition>
          
          <!-- Tooltip for collapsed mode -->
          <div 
            v-if="isDesktopCollapsed" 
            class="absolute left-full ml-4 px-3 py-1.5 bg-vcawarm-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-2xl border border-vcawarm-700"
          >
            {{ item.name }}
          </div>
        </router-link>
      </nav>

      <!-- Bottom Actions -->
      <div class="p-4 border-t border-vcawarm-800 shrink-0 bg-vcawarm-900/50">
         <!-- Collapse Toggle (Desktop only) -->
         <button 
            @click="$emit('toggleCollapse')"
            class="hidden lg:flex w-full items-center px-4 py-2.5 text-sm font-medium text-vcawarm-400 rounded-xl hover:bg-vcawarm-800 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow"
            :class="isDesktopCollapsed ? 'justify-center' : ''"
            :title="isDesktopCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'"
         >
            <component :is="isDesktopCollapsed ? ChevronRight : ChevronLeft" class="h-5 w-5" :class="isDesktopCollapsed ? '' : 'mr-4'" />
            <transition name="fade">
              <span v-if="!isDesktopCollapsed">Collapse Menu</span>
            </transition>
         </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  LayoutDashboard, 
  Upload, 
  FileText,
  Trophy,
  CalendarCheck,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  Users,
  X
} from 'lucide-vue-next';

defineProps<{
  isMobileOpen: boolean;
  isDesktopCollapsed: boolean;
}>();

defineEmits(['closeMobile', 'toggleCollapse']);

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Students', href: '/admin/students', icon: Users },
  { name: 'Matches', href: '/admin/matches', icon: Trophy },
  { name: 'Attendance', href: '/admin/attendance', icon: CalendarCheck },
  { name: 'Announcements', href: '/admin/announcements', icon: Megaphone },
  { name: 'Import Data', href: '/admin/import', icon: Upload },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  display: none;
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent; 
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.2); 
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.4); 
}
</style>
