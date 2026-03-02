
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-8 space-y-4 md:space-y-0">
      <div class="flex-1 min-w-0">
        <h2 class="text-3xl font-extrabold tracking-tight text-vcawarm-900 dark:text-white sm:text-4xl">
          Match <span class="text-brand-orange">Center</span>
        </h2>
        <p class="mt-2 text-lg text-vcawarm-500 dark:text-vcawarm-400">
          Stay updated with live scores, upcoming fixtures, and match results.
        </p>
      </div>
    </div>

    <!-- Match Filters - Responsive Scrollable -->
    <div class="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
      <div class="flex space-x-2 min-w-max">
        <button 
          v-for="filter in filters" 
          :key="filter.value"
          @click="currentFilter = filter.value"
          :class="[
            currentFilter === filter.value 
              ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20' 
              : 'bg-white dark:bg-vcawarm-900 text-vcawarm-600 dark:text-vcawarm-400 hover:bg-vcawarm-50 dark:hover:bg-vcawarm-800 border border-vcawarm-200 dark:border-vcawarm-800',
            'px-5 py-2.5 font-semibold text-sm rounded-xl transition-all duration-300'
          ]"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <!-- Match List -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-20">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 rounded-full border-4 border-vcawarm-200 dark:border-vcawarm-800"></div>
        <div class="absolute inset-0 rounded-full border-4 border-brand-orange border-t-transparent animate-spin"></div>
      </div>
      <p class="mt-4 text-vcawarm-500 dark:text-vcawarm-400 font-medium">Loading match data...</p>
    </div>

    <div v-else-if="filteredMatches.length === 0" class="flex flex-col items-center justify-center py-16 bg-white dark:bg-vcawarm-900 rounded-2xl shadow-sm border border-vcawarm-200 dark:border-vcawarm-800">
      <div class="p-4 bg-vcawarm-50 dark:bg-vcawarm-800 rounded-full mb-4">
        <Trophy class="w-8 h-8 text-vcawarm-300 dark:text-vcawarm-600" />
      </div>
      <p class="text-vcawarm-500 dark:text-vcawarm-400 font-medium text-lg">No matches found in this category.</p>
    </div>

    <div v-else class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="match in filteredMatches" :key="match.id" class="group bg-white dark:bg-vcawarm-900 overflow-hidden shadow-sm hover:shadow-xl border border-vcawarm-200 dark:border-vcawarm-800 rounded-2xl transition-all duration-300 hover:-translate-y-1">
        <div class="p-5 sm:p-6">
          <!-- Card Header: Status & Date -->
          <div class="flex justify-between items-center mb-6">
            <span :class="[
              getStatusColor(match.status),
              'px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider'
            ]">
              {{ match.status }}
              <span v-if="match.status === 'LIVE'" class="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            </span>
            <span class="text-xs font-medium text-vcawarm-500 dark:text-vcawarm-400 flex items-center">
              <Calendar class="w-3.5 h-3.5 mr-1.5 opacity-70" />
              {{ formatDate(match.date) }}
            </span>
          </div>

          <!-- Teams & Score Area -->
          <div class="space-y-6">
            <div class="flex items-center justify-between">
              <!-- Home Team -->
              <div class="flex flex-col items-center flex-1 text-center space-y-2">
                <div class="w-14 h-14 rounded-2xl bg-vcawarm-50 dark:bg-vcawarm-800 flex items-center justify-center text-vcawarm-400 font-bold text-xl border border-vcawarm-100 dark:border-vcawarm-700">
                  {{ match.home_team_name.substring(0, 2).toUpperCase() }}
                </div>
                <div class="text-sm font-bold text-vcawarm-900 dark:text-white line-clamp-2 leading-tight h-8 flex items-center justify-center">
                  {{ match.home_team_name }}
                </div>
              </div>

              <!-- VS Badge -->
              <div class="px-4 flex flex-col items-center">
                <div class="w-8 h-8 rounded-full bg-vcawarm-100 dark:bg-vcawarm-800 flex items-center justify-center text-[10px] font-black text-vcawarm-400 uppercase tracking-widest border border-vcawarm-200 dark:border-vcawarm-700">
                  VS
                </div>
              </div>

              <!-- Away Team -->
              <div class="flex flex-col items-center flex-1 text-center space-y-2">
                <div class="w-14 h-14 rounded-2xl bg-vcawarm-50 dark:bg-vcawarm-800 flex items-center justify-center text-vcawarm-400 font-bold text-xl border border-vcawarm-100 dark:border-vcawarm-700">
                  {{ match.away_team_name.substring(0, 2).toUpperCase() }}
                </div>
                <div class="text-sm font-bold text-vcawarm-900 dark:text-white line-clamp-2 leading-tight h-8 flex items-center justify-center">
                  {{ match.away_team_name }}
                </div>
              </div>
            </div>

            <!-- Detailed Scores -->
            <div v-if="match.innings && match.innings.length > 0" class="bg-vcawarm-50 dark:bg-vcawarm-800/50 rounded-xl p-3 space-y-2">
              <div v-for="inning in match.innings" :key="inning.id" class="flex justify-between items-center text-sm">
                <span class="text-vcawarm-500 dark:text-vcawarm-400 font-medium truncate max-w-[120px]">
                  {{ inning.team_side === 'HOME' ? match.home_team_name : match.away_team_name }}
                </span>
                <span class="font-bold text-vcawarm-900 dark:text-white whitespace-nowrap">
                  {{ inning.total_runs }}/{{ inning.wickets }} 
                  <span class="text-[10px] font-medium text-vcawarm-400 ml-1">({{ inning.overs }} ov)</span>
                </span>
              </div>
            </div>
            
            <!-- Match Meta Info -->
            <div class="flex items-center justify-center space-x-3 text-xs text-vcawarm-500 dark:text-vcawarm-400 font-medium">
              <span class="flex items-center">
                <MapPin class="w-3.5 h-3.5 mr-1 opacity-70" />
                {{ match.venue }}
              </span>
              <span class="w-1 h-1 rounded-full bg-vcawarm-300 dark:bg-vcawarm-700"></span>
              <span>{{ match.match_type }}</span>
            </div>

            <!-- Result Message -->
            <div v-if="match.status === 'COMPLETED'" class="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-2.5 rounded-xl text-xs font-bold text-center border border-green-100 dark:border-green-900/30">
                {{ match.winner ? `${match.winner} won` : 'Match Drawn' }} {{ match.margin ? `by ${match.margin}` : '' }}
            </div>
          </div>
        </div>
        
        <!-- Action Button -->
        <div class="p-4 bg-vcawarm-50/50 dark:bg-vcawarm-800/30 border-t border-vcawarm-100 dark:border-vcawarm-800">
          <router-link 
            :to="`/matches/${match.id}`" 
            class="w-full flex items-center justify-center px-4 py-2.5 rounded-xl bg-white dark:bg-vcawarm-900 text-sm font-bold text-brand-orange hover:bg-brand-orange hover:text-white border border-brand-orange transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand-orange/10"
          >
            View Scorecard
            <ArrowRight class="ml-2 w-4 h-4" />
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useApi } from '@/composables/useApi';
import { 
  Trophy, 
  Calendar, 
  MapPin, 
  ArrowRight,
  Clock
} from 'lucide-vue-next';

const api = useApi();
const matches = ref<any[]>([]);
const loading = ref(true);
const currentFilter = ref('ALL');

const filters = [
  { label: 'All Matches', value: 'ALL' },
  { label: 'Live', value: 'LIVE' },
  { label: 'Upcoming', value: 'SCHEDULED' },
  { label: 'Completed', value: 'COMPLETED' }
];

const filteredMatches = computed(() => {
  if (currentFilter.value === 'ALL') return matches.value;
  return matches.value.filter(m => m.status === currentFilter.value);
});

const getStatusColor = (status: string) => {
  switch (status) {
    case 'LIVE': return 'bg-red-500 text-white';
    case 'COMPLETED': return 'bg-vcawarm-100 text-vcawarm-700 dark:bg-vcawarm-800 dark:text-vcawarm-300';
    case 'SCHEDULED': return 'bg-brand-yellow text-vcawarm-900';
    default: return 'bg-vcawarm-100 text-vcawarm-700 dark:bg-vcawarm-800 dark:text-vcawarm-300';
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const fetchMatches = async () => {
  try {
    const response = await api.get('/public/matches');
    if (response.success) {
      matches.value = response.data;
    }
  } catch (error) {
    console.error('Error fetching matches:', error);
  } finally {
    loading.value = false;
  }
};

let pollInterval: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  fetchMatches();
  pollInterval = setInterval(fetchMatches, 30000);
});

onUnmounted(() => {
  if (pollInterval) {
    clearInterval(pollInterval);
    pollInterval = null;
  }
});
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
