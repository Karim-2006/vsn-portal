<template>
  <div class="relative overflow-hidden group transition-all duration-500" :class="heightClass">
    <!-- Parallax Background -->
    <div 
      class="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[20s] ease-linear group-hover:scale-110"
      :style="{ backgroundImage: `url('${image}')` }"
    >
      <div class="absolute inset-0 bg-gradient-to-r from-sports-primary/90 via-sports-primary/60 to-transparent"></div>
    </div>

    <!-- Content -->
    <div class="relative h-full container mx-auto px-4 flex flex-col justify-center z-10">
      <div class="max-w-3xl space-y-6 animate-slide-up">
        <span v-if="tag" class="inline-block px-4 py-1 bg-sports-accent text-white text-sm font-bold tracking-widest uppercase rounded-sm mb-2">
          {{ tag }}
        </span>
        <h1 class="font-display font-bold text-white leading-tight" :class="titleSizeClass">
          <span v-html="formattedTitle"></span>
        </h1>
        <p v-if="subtitle" class="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed border-l-4 border-sports-accent pl-6">
          {{ subtitle }}
        </p>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white to-transparent dark:from-slate-900 opacity-20"></div>
    
    <!-- Stats Overlay (Optional) -->
    <div v-if="showStats" class="hidden lg:flex absolute bottom-12 right-12 space-x-8 bg-white/5 backdrop-blur-md p-6 rounded-lg border border-white/10">
      <div class="text-center">
        <div class="text-3xl font-display font-bold text-white">24</div>
        <div class="text-xs text-gray-400 uppercase tracking-wider">Active Events</div>
      </div>
      <div class="w-px bg-white/20"></div>
      <div class="text-center">
        <div class="text-3xl font-display font-bold text-sports-accent">1.2k</div>
        <div class="text-xs text-gray-400 uppercase tracking-wider">Athletes</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: 'UNLEASH YOUR <br/> POTENTIAL'
  },
  subtitle: {
    type: String,
    default: 'Experience the thrill of competition. Join the elite community of athletes and push beyond your limits.'
  },
  tag: {
    type: String,
    default: 'Official Sports Portal'
  },
  logo: {
    type: String,
    default: null
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  },
  variant: {
    type: String,
    default: 'hero', // hero, page
    validator: (val: string) => ['hero', 'page'].includes(val)
  },
  showStats: {
    type: Boolean,
    default: true
  }
});

const heightClass = computed(() => {
  return props.variant === 'hero' ? 'h-[500px] md:h-[600px]' : 'h-[300px] md:h-[400px]';
});

const titleSizeClass = computed(() => {
  return props.variant === 'hero' ? 'text-5xl md:text-7xl' : 'text-4xl md:text-5xl';
});

const formattedTitle = computed(() => {
  // Replace the last word or specific highlight if needed, or just return title
  // For now, we'll implement a simple highlight logic if the user passes specific markup, 
  // but let's stick to the prop.
  // To keep the gradient effect on "POTENTIAL", we might need a more complex prop structure or slot.
  // For simplicity, let's assume the title prop contains HTML or we apply the gradient to the last word.
  if (props.title.includes('<span')) return props.title;
  
  const words = props.title.split(' ');
  if (words.length > 1) {
    const lastWord = words.pop();
    return `${words.join(' ')} <span class="text-transparent bg-clip-text bg-gradient-to-r from-sports-secondary to-blue-300">${lastWord}</span>`;
  }
  return props.title;
});
</script>

<style scoped>
/* Custom animation utility */
.animate-slide-up {
  animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>