<template>
  <div :class="['animate-pulse bg-gray-200 dark:bg-slate-700 rounded', className]"></div>
</template>

<script setup lang="ts">
defineProps<{
  className?: string
}>();
</script>
