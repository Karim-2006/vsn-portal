<template>
  <div>
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div 
          v-if="show" 
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <!-- Backdrop -->
          <div 
              class="fixed inset-0 bg-vcawarm-900/60 backdrop-blur-sm transition-opacity" 
              @click="$emit('close')"
          ></div>

          <!-- Panel -->
          <div 
            class="relative bg-white dark:bg-vcawarm-900 rounded-3xl shadow-2xl transform transition-all overflow-hidden flex flex-col"
            :class="[
              sizeClasses[size] || sizeClasses.md
            ]"
          >
            <!-- Header -->
            <div class="px-6 py-5 border-b border-vcawarm-100 dark:border-vcawarm-800 flex items-center justify-between bg-vcawarm-50/30 dark:bg-vcawarm-900/30">
              <slot name="title">
                <h3 class="text-xl font-black text-vcawarm-900 dark:text-white tracking-tight">{{ title }}</h3>
              </slot>
              <button 
                  type="button" 
                  class="p-2 rounded-xl text-vcawarm-400 hover:text-vcawarm-600 hover:bg-vcawarm-100 dark:hover:bg-vcawarm-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                  @click="$emit('close')"
              >
                <span class="sr-only">Close</span>
                <X class="h-5 w-5" />
              </button>
            </div>
            
            <!-- Content -->
            <div class="flex-1 overflow-y-auto custom-scrollbar">
               <slot name="content">
                 <slot></slot>
               </slot>
            </div>

            <!-- Footer -->
            <div v-if="$slots.footer" class="px-6 py-4 bg-vcawarm-50/50 dark:bg-vcawarm-800/30 border-t border-vcawarm-100 dark:border-vcawarm-800">
              <slot name="footer"></slot>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { X } from 'lucide-vue-next';

const props = withDefaults(defineProps<{
  show: boolean;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}>(), {
  title: '',
  size: 'md'
});

defineEmits(['close']);

const sizeClasses = {
  sm: 'sm:max-w-sm w-full',
  md: 'sm:max-w-md w-full',
  lg: 'sm:max-w-lg w-full',
  xl: 'sm:max-w-2xl w-full',
  '2xl': 'sm:max-w-4xl w-full',
  full: 'sm:max-w-[95vw] w-full h-[90vh]'
};

watch(() => props.show, (newVal) => {
    if (newVal) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});
</script>

<style scoped>
/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent; 
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.2); 
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.4); 
}
</style>
