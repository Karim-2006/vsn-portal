<template>
  <div class="flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
    <div class="w-full max-w-md space-y-8 glass p-10 rounded-2xl shadow-xl">
      <div class="sm:mx-auto sm:w-full sm:max-w-sm mb-6 text-center">
        <h2 class="text-3xl font-display font-bold tracking-tight text-slate-900 dark:text-white">Sign in to your account</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Welcome back! Please enter your details.
        </p>
      </div>

      <form class="space-y-6" @submit.prevent="handleLogin">
        <div>
          <label for="email" class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-300">Email address</label>
          <div class="mt-2 relative">
            <input 
              id="email" 
              name="email" 
              type="email" 
              autocomplete="email" 
              required 
              v-model="email" 
              class="block w-full rounded-lg border-0 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 px-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm transition-all duration-200"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between">
            <label for="password" class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-300">Password</label>
            <div class="text-sm">
              <a href="#" class="font-semibold text-primary-600 hover:text-primary-500">Forgot password?</a>
            </div>
          </div>
          <div class="mt-2 relative">
            <input 
              id="password" 
              name="password" 
              type="password" 
              autocomplete="current-password" 
              required 
              v-model="password" 
              class="block w-full rounded-lg border-0 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 px-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm transition-all duration-200"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div>
          <button 
            type="submit" 
            class="flex w-full justify-center rounded-lg bg-primary-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Sign in
          </button>
        </div>
      </form>
      
      <p v-if="error" class="mt-4 text-center text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const error = ref('');
const authStore = useAuthStore();
const router = useRouter();

const handleLogin = async () => {
  error.value = '';
  const result = await authStore.login({ email: email.value, password: password.value });
  if (result.success) {
    if (authStore.isAdmin) router.push('/admin/dashboard');
    else if (authStore.isStudent) router.push('/student/dashboard');
    else router.push('/');
  } else {
    error.value = result.error || 'Login failed';
  }
};
</script>