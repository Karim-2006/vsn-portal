<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="show" 
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        @click="handleBackdropClick"
        role="dialog"
        aria-modal="true"
        :aria-label="alt || 'Image Preview'"
      >
        <!-- Close Button -->
        <button 
          class="absolute top-4 right-4 text-white/70 hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded-full p-2 transition-colors z-10"
          @click="$emit('close')"
          aria-label="Close preview"
          ref="closeButton"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Image Container -->
        <div 
            class="relative max-w-full max-h-full overflow-hidden flex items-center justify-center w-full h-full" 
            @click.stop
        >
          
          <!-- Loading Spinner -->
          <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center">
             <div class="animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-white"></div>
          </div>

          <!-- Error State -->
          <div v-if="hasError" class="bg-white dark:bg-slate-800 p-8 rounded-lg text-center shadow-xl max-w-sm mx-auto relative z-10">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
               </svg>
               <p class="text-slate-900 dark:text-white font-medium text-lg">Failed to load image</p>
               <p class="text-slate-500 text-sm mt-2">The image could not be loaded or does not exist.</p>
          </div>

          <!-- The Image -->
          <img 
              v-show="!isLoading && !hasError"
              :src="src" 
              :alt="alt" 
              class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              @load="onLoad"
              @error="onError"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, ref, onMounted, onUnmounted, nextTick } from 'vue';

const props = defineProps<{
  show: boolean;
  src: string;
  alt?: string;
}>();

const emit = defineEmits(['close']);
const closeButton = ref<HTMLButtonElement | null>(null);

const isLoading = ref(true);
const hasError = ref(false);

watch(
  () => props.src,
  (newVal) => {
    if (!newVal) {
      isLoading.value = false;
      hasError.value = true;
      return;
    }
    isLoading.value = true;
    hasError.value = false;
  }
);

watch(() => props.show, async (newVal) => {
    if (newVal) {
        isLoading.value = true;
        hasError.value = false;
        document.body.style.overflow = 'hidden'; // Prevent scrolling
        await nextTick();
        closeButton.value?.focus();
    } else {
        document.body.style.overflow = '';
    }
});

const onLoad = () => {
    isLoading.value = false;
};

const onError = (event: Event) => {
    const img = event.target as HTMLImageElement;
    console.warn('ImageModal failed to load image', {
        src: props.src,
        alt: props.alt,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight
    });
    isLoading.value = false;
    hasError.value = true;
};

const handleBackdropClick = () => {
    emit('close');
};

const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && props.show) {
        emit('close');
    }
};

onMounted(() => {
    window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown);
    document.body.style.overflow = '';
});
</script>
