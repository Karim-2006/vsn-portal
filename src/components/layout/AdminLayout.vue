<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 flex font-sans text-slate-900 dark:text-slate-100">
    <!-- Sidebar -->
    <AdminSidebar 
      :is-mobile-open="mobileSidebarOpen" 
      :is-desktop-collapsed="desktopSidebarCollapsed"
      @close-mobile="mobileSidebarOpen = false"
      @toggle-collapse="desktopSidebarCollapsed = !desktopSidebarCollapsed"
    />
    
    <!-- Main Content Wrapper -->
    <div 
      class="flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out"
      :class="[desktopSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64']"
    >
      <!-- Header -->
      <AdminHeader 
        @toggle-mobile-sidebar="mobileSidebarOpen = !mobileSidebarOpen" 
      />
      
      <!-- Main Content -->
      <main class="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <!-- Fade transition for route changes -->
        <router-view v-slot="{ Component }">
          <transition 
            enter-active-class="transition ease-out duration-200"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
            mode="out-in"
          >
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AdminSidebar from './AdminSidebar.vue';
import AdminHeader from './AdminHeader.vue';

const mobileSidebarOpen = ref(false);
const desktopSidebarCollapsed = ref(false);
</script>
