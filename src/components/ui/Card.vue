<template>
  <div class="bg-white dark:bg-vcawarm-900 rounded-2xl shadow-sm border border-vcawarm-200/60 dark:border-vcawarm-800 overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-brand-orange/5 hover:-translate-y-1 group/card">
    <!-- Image Slot -->
    <div v-if="$slots.image" class="relative h-56 overflow-hidden">
      <slot name="image"></slot>
      <div class="absolute inset-0 bg-gradient-to-t from-vcawarm-900/60 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 flex items-end p-6">
        <slot name="image-overlay"></slot>
      </div>
    </div>

    <!-- Header -->
    <div v-if="$slots.header || title" class="px-6 py-5 border-b border-vcawarm-100 dark:border-vcawarm-800 flex items-center justify-between bg-vcawarm-50/30 dark:bg-vcawarm-900/30">
      <slot name="header">
        <h3 class="text-lg font-bold text-vcawarm-900 dark:text-white tracking-tight">{{ title }}</h3>
        <div v-if="$slots.actions" class="flex items-center space-x-2">
          <slot name="actions"></slot>
        </div>
      </slot>
    </div>
    
    <!-- Content -->
    <div class="p-6 text-vcawarm-600 dark:text-vcawarm-300" :class="contentClass">
      <slot></slot>
    </div>
    
    <!-- Footer -->
    <div v-if="$slots.footer" class="px-6 py-4 bg-vcawarm-50/50 dark:bg-vcawarm-800/30 border-t border-vcawarm-100 dark:border-vcawarm-800 flex items-center justify-between">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: ''
  },
  contentClass: {
    type: String,
    default: ''
  }
});
</script>
