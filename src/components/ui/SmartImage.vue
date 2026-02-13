<template>
  <img
    v-if="currentSrc"
    :src="currentSrc"
    :alt="alt"
    :class="imgClass"
    :loading="loadingAttr"
    @load="onLoad"
    @error="onError"
  />
  <div v-else :class="placeholderClass">
    <slot name="placeholder">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
      </svg>
    </slot>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';

const props = defineProps<{
  src: string | null;
  alt?: string;
  imgClass?: string;
  placeholderClass?: string;
  loading?: 'lazy' | 'eager';
}>();

const emit = defineEmits<{
  (e: 'load'): void;
  (e: 'error', payload: { src: string | null; attemptedSrc: string; stage: 'initial' | 'retry' }): void;
}>();

const currentSrc = ref<string | null>(props.src);
const hasRetried = ref(false);

const loadingAttr = computed<'lazy' | 'eager'>(() => props.loading ?? 'lazy');

watch(
  () => props.src,
  (newVal) => {
    currentSrc.value = newVal;
    hasRetried.value = false;
  }
);

const onLoad = () => {
  emit('load');
};

const onError = () => {
  if (!currentSrc.value) return;

  if (!hasRetried.value) {
    hasRetried.value = true;
    const retrySrc = `${currentSrc.value}${currentSrc.value.includes('?') ? '&' : '?'}v=${Date.now()}`;
    emit('error', { src: props.src, attemptedSrc: retrySrc, stage: 'initial' });
    currentSrc.value = retrySrc;
    return;
  }

  emit('error', { src: props.src, attemptedSrc: currentSrc.value, stage: 'retry' });
  currentSrc.value = null;
};
</script>
