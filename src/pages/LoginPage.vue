<template>
  <div class="flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
    <div class="w-full max-w-md space-y-8 glass p-10 rounded-2xl shadow-xl">
      <div class="sm:mx-auto sm:w-full sm:max-w-sm mb-6 text-center">
        <h2 class="text-3xl font-display font-bold tracking-tight text-slate-900 dark:text-white">Sign in to your account</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Welcome back! Please enter your details.
        </p>
      </div>

      <form class="space-y-6" @submit.prevent="handleLogin" novalidate>
        <FormInput
          id="email"
          label="Email address"
          type="email"
          v-model="form.email"
          :error="errors.email"
          placeholder="you@example.com"
          autocomplete="email"
          required
          @blur="validateField('email', form)"
        />

        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <label for="password" class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-300">Password</label>
            <div class="text-sm">
              <a href="#" class="font-semibold text-primary-600 hover:text-primary-500">Forgot password?</a>
            </div>
          </div>
          <FormInput
            id="password"
            type="password"
            v-model="form.password"
            :error="errors.password"
            placeholder="••••••••"
            autocomplete="current-password"
            required
            @blur="validateField('password', form)"
          />
        </div>

        <div>
          <button 
            type="submit" 
            :disabled="isSubmitting"
            class="flex w-full justify-center rounded-lg bg-primary-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isSubmitting">Signing in...</span>
            <span v-else>Sign in</span>
          </button>
        </div>
      </form>
      
      <p v-if="generalError" class="mt-4 text-center text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg" role="alert">{{ generalError }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import FormInput from '@/components/ui/FormInput.vue';
import { useFormValidation } from '@/composables/useFormValidation';
import { loginSchema } from '@/schemas/auth';

const form = reactive({
  email: '',
  password: ''
});

const generalError = ref('');
const authStore = useAuthStore();
const router = useRouter();

const { errors, validate, validateField, setErrors, isSubmitting } = useFormValidation(loginSchema);

const handleLogin = async () => {
  generalError.value = '';
  
  if (!validate(form)) {
    return;
  }
  
  isSubmitting.value = true;
  
  try {
    const result = await authStore.login({ email: form.email, password: form.password });
    
    if (result.success) {
      if (authStore.isAdmin) router.push('/admin/dashboard');
      else if (authStore.isStudent) router.push('/student/dashboard');
      else router.push('/');
    } else {
      if (result.details) {
        setErrors(result.details);
      }
      // If we have a general error (like "Invalid credentials"), show it
      if (!result.details || result.error) {
         generalError.value = result.error || 'Login failed';
      }
    }
  } finally {
    isSubmitting.value = false;
  }
};
</script>
