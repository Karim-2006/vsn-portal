<template>
  <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-800">
    <div v-if="$slots.image" class="relative h-48 overflow-hidden group">
      <slot name="image"></slot>
      <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <!-- Optional overlay content -->
      </div>
    </div>
    <div class="p-6">
      <div v-if="$slots.header" class="mb-4">
        <slot name="header"></slot>
      </div>
      <div class="text-slate-600 dark:text-slate-300 leading-relaxed">
        <slot></slot>
      </div>
      <div v-if="$slots.footer" class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Simple card component
</script>