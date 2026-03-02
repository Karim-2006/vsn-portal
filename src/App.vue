<template>
  <MainLayout v-if="!isAdminRoute">
    <router-view />
  </MainLayout>
  <router-view v-else />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import MainLayout from './components/layout/MainLayout.vue';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const isAdminRoute = computed(() => route.path.startsWith('/admin'));

onMounted(async () => {
  // Initialization is now handled by the router guard to prevent race conditions
});
</script>