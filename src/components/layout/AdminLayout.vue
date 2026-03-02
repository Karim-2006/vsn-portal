<template>
  <div class="min-h-screen bg-vcawarm-50 dark:bg-vcawarm-950 font-sans text-vcawarm-900 dark:text-vcawarm-50 overflow-x-hidden">
    <!-- Sidebar -->
    <AdminSidebar 
      :is-mobile-open="isMobileOpen"
      :is-desktop-collapsed="isDesktopCollapsed"
      @close-mobile="isMobileOpen = false"
      @toggle-collapse="isDesktopCollapsed = !isDesktopCollapsed"
    />

    <!-- Main Content Area -->
    <div 
      class="flex flex-col min-h-screen transition-all duration-300 ease-in-out"
      :class="[
        isDesktopCollapsed ? 'lg:ml-20' : 'lg:ml-64'
      ]"
    >
      <!-- Header -->
      <AdminHeader 
        :is-sidebar-collapsed="isDesktopCollapsed"
        @toggle-mobile-sidebar="isMobileOpen = !isMobileOpen"
      />

      <!-- Main Content -->
      <main class="flex-1 py-6 px-4 sm:px-6 lg:px-8 w-full max-w-[1440px] mx-auto transition-all duration-500">
        <router-view v-slot="{ Component }">
          <transition 
            name="page"
            mode="out-in"
          >
            <component :is="Component" />
          </transition>
        </router-view>
      </main>

      <!-- Footer -->
      <footer class="py-6 px-4 sm:px-6 lg:px-8 border-t border-vcawarm-200 dark:border-vcawarm-800 text-center text-sm text-vcawarm-500">
        &copy; {{ new Date().getFullYear() }} Admin Dashboard. Built for performance and accessibility.
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AdminHeader from './AdminHeader.vue';
import AdminSidebar from './AdminSidebar.vue';

const isMobileOpen = ref(false);
const isDesktopCollapsed = ref(false);
</script>
