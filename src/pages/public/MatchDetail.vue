
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>

    <div v-else-if="match" class="space-y-6">
      <!-- Match Header -->
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="bg-indigo-700 px-4 py-5 sm:px-6 text-white">
          <div class="flex justify-between items-start">
            <div>
              <h1 class="text-2xl font-bold">{{ match.home_team_name }} vs {{ match.away_team_name }}</h1>
              <p class="text-indigo-100 mt-1">{{ formatDate(match.date) }} • {{ match.venue }}</p>
            </div>
            <span :class="[
              match.status === 'LIVE' ? 'bg-red-500 text-white animate-pulse' : 'bg-white text-indigo-700',
              'px-3 py-1 rounded-full text-sm font-bold'
            ]">
              {{ match.status }}
            </span>
          </div>
          <div v-if="match.status === 'COMPLETED' || match.status === 'LIVE'" class="mt-4 text-center">
            <p class="text-xl font-semibold">{{ getMatchResult() }}</p>
          </div>
        </div>
      </div>

      <!-- Scorecards -->
      <div v-if="match.innings && match.innings.length > 0" class="space-y-6">
        <div v-for="inning in match.innings" :key="inning.id" class="bg-white shadow rounded-lg overflow-hidden">
          <div class="px-4 py-4 sm:px-6 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
            <h3 class="text-lg font-medium text-gray-900">
              {{ inning.team_side === 'HOME' ? match.home_team_name : match.away_team_name }} Innings
            </h3>
            <p class="text-lg font-bold text-indigo-600">
              {{ inning.total_runs }}/{{ inning.wickets }} <span class="text-sm font-normal text-gray-500">({{ inning.overs }} ov)</span>
            </p>
          </div>
          
          <!-- Batting Card (Simplified for now, iterating over balls would be complex to build full scorecard here without aggregation) -->
          <!-- Ideally backend should provide aggregated scorecard. For now, we show recent overs or just summary -->
          <div class="p-4">
             <div v-if="inning.overs_data && inning.overs_data.length > 0">
                <h4 class="text-sm font-medium text-gray-500 mb-2">Recent Overs</h4>
                <div class="flex space-x-2 overflow-x-auto pb-2">
                    <div v-for="over in inning.overs_data.slice().reverse().slice(0, 5)" :key="over.id" class="flex-shrink-0 bg-gray-100 rounded p-2 text-center min-w-[3rem]">
                        <div class="text-xs text-gray-500">Ov {{ over.over_number }}</div>
                        <div class="font-bold text-indigo-700">
                            {{ over.balls.reduce((acc: number, ball: any) => acc + ball.runs_scored + ball.extras, 0) }}
                        </div>
                    </div>
                </div>
             </div>
             <p v-else class="text-gray-500 text-sm italic">No overs recorded yet.</p>
          </div>
        </div>
      </div>
      <div v-else class="bg-white shadow rounded-lg p-6 text-center text-gray-500">
        Match has not started yet.
      </div>
      
      <!-- Squads -->
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <div class="px-4 py-3 bg-gray-50 border-b border-gray-200">
             <h3 class="font-medium text-gray-900">{{ match.home_team_name }} Squad</h3>
          </div>
          <ul class="divide-y divide-gray-200">
             <li v-for="player in homeSquad" :key="player.id" class="px-4 py-3 text-sm">
                {{ player.player.first_name }} {{ player.player.last_name }}
                <span v-if="player.is_captain" class="ml-1 text-xs bg-yellow-100 text-yellow-800 px-1 rounded">C</span>
                <span v-if="player.is_wicket_keeper" class="ml-1 text-xs bg-green-100 text-green-800 px-1 rounded">WK</span>
             </li>
             <li v-if="homeSquad.length === 0" class="px-4 py-3 text-sm text-gray-500 italic">No players selected</li>
          </ul>
        </div>
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <div class="px-4 py-3 bg-gray-50 border-b border-gray-200">
             <h3 class="font-medium text-gray-900">{{ match.away_team_name }} Squad</h3>
          </div>
          <ul class="divide-y divide-gray-200">
             <li v-for="player in awaySquad" :key="player.id" class="px-4 py-3 text-sm">
                {{ player.player.first_name }} {{ player.player.last_name }}
                <span v-if="player.is_captain" class="ml-1 text-xs bg-yellow-100 text-yellow-800 px-1 rounded">C</span>
                <span v-if="player.is_wicket_keeper" class="ml-1 text-xs bg-green-100 text-green-800 px-1 rounded">WK</span>
             </li>
             <li v-if="awaySquad.length === 0" class="px-4 py-3 text-sm text-gray-500 italic">No players selected</li>
          </ul>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';

const route = useRoute();
const api = useApi();
const match = ref<any>(null);
const loading = ref(true);

const homeSquad = computed(() => match.value?.squads?.filter((s: any) => s.team_side === 'HOME') || []);
const awaySquad = computed(() => match.value?.squads?.filter((s: any) => s.team_side === 'AWAY') || []);

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getMatchResult = () => {
    if (match.value.winner) {
        return `${match.value.winner} won ${match.value.margin ? `by ${match.value.margin}` : ''}`;
    }
    return 'Match in progress';
};

let pollInterval: ReturnType<typeof setInterval> | null = null;

const fetchMatch = async () => {
  try {
    const res = await api.get(`/public/matches/${route.params.id}`);
    if (res.success) {
      match.value = res.data;
      if (match.value?.status === 'LIVE' && !pollInterval) {
        pollInterval = setInterval(fetchMatch, 30000);
      }
      if (match.value?.status !== 'LIVE' && pollInterval) {
        clearInterval(pollInterval);
        pollInterval = null;
      }
    }
  } catch (e) {
    console.error('Error fetching match', e);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchMatch);

onUnmounted(() => {
  if (pollInterval) {
    clearInterval(pollInterval);
    pollInterval = null;
  }
});
</script>
