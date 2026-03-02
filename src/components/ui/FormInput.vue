<template>
  <div :class="containerClass">
    <label 
      v-if="label" 
      :for="id" 
      class="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-300 mb-1"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <div class="relative">
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur')"
        :disabled="disabled"
        :required="required"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : undefined"
        class="block w-full rounded-lg border-0 py-2 text-slate-900 shadow-sm ring-1 ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 px-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm transition-all duration-200"
        :class="[
          error 
            ? 'ring-red-300 focus:ring-red-500 text-red-900 placeholder:text-red-300' 
            : 'ring-slate-300 focus:ring-primary-600 text-slate-900 dark:text-white',
          disabled ? 'opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-900' : ''
        ]"
      />
      <div v-if="error" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
        <svg class="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd" />
        </svg>
      </div>
    </div>
    <p 
      v-if="error" 
      :id="`${id}-error`" 
      class="mt-2 text-sm text-red-600 dark:text-red-400 animate-pulse"
    >
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  id: string;
  label?: string;
  modelValue: string | number;
  error?: string;
  type?: string;
  placeholder?: string;
  autocomplete?: string;
  required?: boolean;
  disabled?: boolean;
  containerClass?: string;
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  autocomplete: 'off',
  required: false,
  disabled: false,
  containerClass: ''
});

defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
  (e: 'blur'): void;
}>();
</script>
