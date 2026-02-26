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
  // If we have a token but no user, try to fetch user profile
  if (authStore.token && !authStore.user) {
    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        authStore.setUser(data.user);
      } else {
        // Token invalid or expired
        authStore.logout();
      }
    } catch (e) {
      console.error('Failed to restore session', e);
    }
  }
});
</script>