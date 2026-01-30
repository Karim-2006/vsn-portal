<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
    <AdminSidebar :is-open="sidebarOpen" @close="sidebarOpen = false" />
    
    <div class="flex-1 flex flex-col min-w-0 transition-all duration-300">
      <AdminHeader @toggle-sidebar="sidebarOpen = !sidebarOpen" />
      
      <main class="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AdminSidebar from './AdminSidebar.vue';
import AdminHeader from './AdminHeader.vue';

const sidebarOpen = ref(false);
</script>
