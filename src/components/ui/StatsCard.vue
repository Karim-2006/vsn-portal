  <template>
  <div class="bg-white dark:bg-vcawarm-900 p-7 rounded-2xl shadow-sm border border-vcawarm-200/60 dark:border-vcawarm-800 hover:shadow-xl hover:shadow-brand-orange/5 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden group">
    <!-- Decorative background elements -->
    <div class="absolute -top-10 -right-10 w-40 h-40 bg-brand-yellow/5 rounded-full blur-3xl group-hover:bg-brand-orange/10 transition-colors duration-500"></div>
    
    <div class="relative z-10">
      <div class="flex items-center justify-between mb-6">
        <div class="p-3.5 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-sm" :class="iconBgClass">
          <component :is="icon" class="w-6.5 h-6.5" :class="iconColorClass" />
        </div>
        <span v-if="trend" class="text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-sm" :class="trendIsPositive ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30' : 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30'">
          <component :is="trendIsPositive ? TrendingUp : TrendingDown" class="w-3.5 h-3.5 mr-1.5" /> 
          {{ trend }}
        </span>
      </div>
      
      <div class="space-y-1">
        <h3 class="text-4xl font-black text-vcawarm-900 dark:text-white tracking-tighter">
          <span v-if="loading" class="inline-block w-20 h-10 bg-vcawarm-100 dark:bg-vcawarm-800 rounded-lg animate-pulse"></span>
          <span v-else class="bg-clip-text text-transparent bg-gradient-to-br from-vcawarm-900 to-vcawarm-700 dark:from-white dark:to-vcawarm-400">{{ value }}</span>
        </h3>
        <p class="text-sm font-bold text-vcawarm-500 dark:text-vcawarm-400 uppercase tracking-widest">{{ label }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TrendingUp, TrendingDown } from 'lucide-vue-next';

const props = defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: [Object, Function], required: true },
  loading: { type: Boolean, default: false },
  trend: { type: String, default: null },
  trendDirection: { type: String, default: 'up' }, // 'up' or 'down'
  color: { 
    type: String, 
    default: 'amber',
    validator: (value: string) => ['blue', 'indigo', 'emerald', 'amber', 'orange', 'rose', 'purple'].includes(value)
  }
});

const trendIsPositive = computed(() => props.trendDirection === 'up');

const iconColorClass = computed(() => {
  const colors: Record<string, string> = {
    blue: 'text-blue-600 dark:text-blue-400',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    amber: 'text-brand-yellow dark:text-brand-yellow',
    orange: 'text-brand-orange dark:text-brand-orange',
    rose: 'text-rose-600 dark:text-rose-400',
    purple: 'text-purple-600 dark:text-purple-400',
  };
  return colors[props.color] || colors.amber;
});

const iconBgClass = computed(() => {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 dark:bg-blue-900/30',
    indigo: 'bg-indigo-50 dark:bg-indigo-900/30',
    emerald: 'bg-emerald-50 dark:bg-emerald-900/30',
    amber: 'bg-brand-yellow/10 dark:bg-brand-yellow/20',
    orange: 'bg-brand-orange/10 dark:bg-brand-orange/20',
    rose: 'bg-rose-50 dark:bg-rose-900/30',
    purple: 'bg-purple-50 dark:bg-purple-900/30',
  };
  return colors[props.color] || colors.amber;
});
</script>
