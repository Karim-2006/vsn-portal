
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="md:flex md:items-center md:justify-between mb-6">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          Match Center
        </h2>
      </div>
    </div>

    <!-- Match Filters -->
    <div class="bg-white px-4 py-3 border-b border-gray-200 sm:px-6 mb-6 rounded-lg shadow">
      <div class="flex space-x-4">
        <button 
          v-for="filter in filters" 
          :key="filter.value"
          @click="currentFilter = filter.value"
          :class="[
            currentFilter === filter.value 
              ? 'bg-indigo-100 text-indigo-700' 
              : 'text-gray-500 hover:text-gray-700',
            'px-3 py-2 font-medium text-sm rounded-md transition-colors'
          ]"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <!-- Match List -->
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      <p class="mt-2 text-gray-500">Loading matches...</p>
    </div>

    <div v-else-if="filteredMatches.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <p class="text-gray-500">No matches found for this category.</p>
    </div>

    <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="match in filteredMatches" :key="match.id" class="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
        <div class="px-4 py-5 sm:p-6">
          <div class="flex justify-between items-start mb-4">
            <span :class="[
              getStatusColor(match.status),
              'px-2 inline-flex text-xs leading-5 font-semibold rounded-full'
            ]">
              {{ match.status }}
            </span>
            <span class="text-sm text-gray-500">{{ formatDate(match.date) }}</span>
          </div>

          <div class="text-center space-y-4">
            <div class="flex justify-between items-center">
              <div class="text-lg font-bold text-gray-900 w-1/3 text-right">{{ match.home_team_name }}</div>
              <div class="text-gray-400 font-medium px-2">vs</div>
              <div class="text-lg font-bold text-gray-900 w-1/3 text-left">{{ match.away_team_name }}</div>
            </div>

            <!-- Scores if available -->
            <div v-if="match.innings && match.innings.length > 0" class="mt-2 text-sm">
                <div v-for="inning in match.innings" :key="inning.id" class="text-gray-600">
                    {{ inning.team_side }}: {{ inning.total_runs }}/{{ inning.wickets }} ({{ inning.overs }} ov)
                </div>
            </div>
            
            <div class="text-sm text-gray-500 mt-2">
              {{ match.venue }} • {{ match.match_type }}
            </div>

            <div v-if="match.status === 'COMPLETED'" class="mt-2 text-sm font-medium text-green-600">
                {{ match.winner ? `${match.winner} won` : 'Match Drawn' }} {{ match.margin ? `by ${match.margin}` : '' }}
            </div>
          </div>
        </div>
        <div class="bg-gray-50 px-4 py-4 sm:px-6">
          <router-link :to="`/matches/${match.id}`" class="text-sm font-medium text-indigo-600 hover:text-indigo-500 flex justify-center items-center">
            View Scorecard <span aria-hidden="true" class="ml-1">&rarr;</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useApi } from '@/composables/useApi';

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
    case 'LIVE': return 'bg-red-100 text-red-800 animate-pulse';
    case 'COMPLETED': return 'bg-green-100 text-green-800';
    case 'SCHEDULED': return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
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
