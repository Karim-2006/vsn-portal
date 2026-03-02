<template>
  <component
    :is="componentType"
    :to="to"
    :href="href"
    :class="[
      'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
      variantClasses[variant],
      sizeClasses[size],
      rounded ? 'rounded-full' : 'rounded-lg',
      { 'w-full': fullWidth }
    ]"
    :disabled="isButton ? (disabled || loading) : undefined"
    v-bind="$attrs"
    @click="handleClick"
  >
    <svg 
      v-if="loading" 
      class="animate-spin -ml-1 mr-2 h-4 w-4" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    
    <slot name="icon-left" v-if="$slots['icon-left'] && !loading">
      <component :is="iconLeft" v-if="iconLeft" class="mr-2 h-4 w-4" />
    </slot>
    
    <slot></slot>
    
    <slot name="icon-right" v-if="$slots['icon-right']">
      <component :is="iconRight" v-if="iconRight" class="ml-2 h-4 w-4" />
    </slot>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value: string) => ['primary', 'secondary', 'danger', 'outline', 'ghost', 'link'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value: string) => ['sm', 'md', 'lg'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  to: {
    type: [String, Object],
    default: null
  },
  href: {
    type: String,
    default: null
  },
  fullWidth: {
    type: Boolean,
    default: false
  },
  rounded: {
    type: Boolean,
    default: false
  },
  iconLeft: {
    type: [Object, Function],
    default: null
  },
  iconRight: {
    type: [Object, Function],
    default: null
  }
});

const emit = defineEmits(['click']);

const componentType = computed(() => {
  if (props.to) return RouterLink;
  if (props.href) return 'a';
  return 'button';
});

const isButton = computed(() => componentType.value === 'button');

const handleClick = (event: Event) => {
  if (props.disabled || props.loading) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  emit('click', event);
};

const variantClasses: Record<string, string> = {
  primary: 'bg-brand-orange text-white hover:bg-brand-accent shadow-md shadow-brand-orange/20 ring-offset-2 focus:ring-2 focus:ring-brand-orange/50 active:scale-95',
  secondary: 'bg-vcawarm-100 text-vcawarm-700 hover:bg-vcawarm-200 dark:bg-vcawarm-800 dark:text-vcawarm-200 dark:hover:bg-vcawarm-700 active:scale-95',
  accent: 'bg-brand-yellow text-vcawarm-900 hover:bg-brand-accent shadow-md shadow-brand-yellow/20 active:scale-95',
  ghost: 'bg-transparent text-vcawarm-600 hover:bg-vcawarm-100 dark:text-vcawarm-400 dark:hover:bg-vcawarm-800 active:scale-95',
  outline: 'bg-transparent border-2 border-vcawarm-200 text-vcawarm-700 hover:border-brand-yellow hover:text-brand-orange dark:border-vcawarm-700 dark:text-vcawarm-300 transition-all duration-300',
  danger: 'bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/20 active:scale-95',
  link: 'bg-transparent text-brand-orange hover:text-brand-accent underline-offset-4 hover:underline shadow-none focus:ring-0 px-0'
};

const sizeClasses: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg font-semibold',
  md: 'px-5 py-2.5 text-sm rounded-xl font-bold',
  lg: 'px-8 py-3.5 text-base rounded-2xl font-extrabold'
};
</script>
