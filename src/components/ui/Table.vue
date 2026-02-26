<template>
  <div class="overflow-x-auto rounded-2xl border border-vcawarm-200/60 dark:border-vcawarm-800 shadow-sm bg-white dark:bg-vcawarm-900">
    <table class="min-w-full divide-y divide-vcawarm-200 dark:divide-vcawarm-800">
      <thead class="bg-vcawarm-50/50 dark:bg-vcawarm-800/50">
        <tr>
          <th 
            v-for="col in columns" 
            :key="col.key" 
            class="px-6 py-4 text-left text-[11px] font-black text-vcawarm-500 dark:text-vcawarm-400 uppercase tracking-widest"
            :class="col.class"
          >
            {{ col.label }}
          </th>
          <th v-if="$slots.actions" class="px-6 py-4 text-right text-[11px] font-black text-vcawarm-500 dark:text-vcawarm-400 uppercase tracking-widest">
            Actions
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-vcawarm-100 dark:divide-vcawarm-800">
        <tr v-for="(item, index) in data" :key="index" class="hover:bg-vcawarm-50/50 dark:hover:bg-vcawarm-800/30 transition-colors duration-200 group/row">
          <td 
            v-for="col in columns" 
            :key="col.key" 
            class="px-6 py-4 whitespace-nowrap text-sm text-vcawarm-700 dark:text-vcawarm-200 font-medium"
            :class="col.cellClass"
          >
            <slot :name="col.key" :item="item" :value="item[col.key]">
              {{ item[col.key] }}
            </slot>
          </td>
          <td v-if="$slots.actions" class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
            <div class="flex items-center justify-end space-x-2 opacity-0 group-hover/row:opacity-100 transition-opacity duration-200">
              <slot name="actions" :item="item"></slot>
            </div>
          </td>
        </tr>
        <tr v-if="data.length === 0">
          <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="px-6 py-16 text-center text-vcawarm-500 dark:text-vcawarm-400">
            <div class="flex flex-col items-center justify-center space-y-3">
              <div class="p-4 bg-vcawarm-100 dark:bg-vcawarm-800 rounded-full">
                <Database class="h-8 w-8 text-vcawarm-400" />
              </div>
              <slot name="empty">
                <p class="font-bold tracking-tight">No data available</p>
                <p class="text-xs">Try adjusting your filters or adding new records.</p>
              </slot>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { Database } from 'lucide-vue-next';

interface Column {
  key: string;
  label: string;
  class?: string;
  cellClass?: string;
}

defineProps<{
  columns: Column[];
  data: any[];
}>();
</script>
