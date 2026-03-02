
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="md:flex md:items-center md:justify-between mb-6">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          Tournament Stats
        </h2>
      </div>
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <!-- Batting Stats -->
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="px-4 py-5 sm:px-6 border-b border-gray-200 bg-gray-50">
          <h3 class="text-lg leading-6 font-medium text-gray-900">Top Run Scorers</h3>
        </div>
        <div v-if="loading.batting" class="p-6 text-center">
          <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
        </div>
        <ul v-else class="divide-y divide-gray-200">
          <li v-for="(player, index) in topBatsmen" :key="index" class="px-4 py-4 sm:px-6 hover:bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <span class="text-gray-500 font-medium w-6">{{ index + 1 }}</span>
                <p class="text-sm font-medium text-indigo-600 truncate ml-2">{{ player.name }}</p>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-gray-900">{{ player.runs }}</p>
                <p class="text-xs text-gray-500">Runs</p>
              </div>
            </div>
            <div class="mt-1 flex justify-end">
                <p class="text-xs text-gray-400">SR: {{ player.strike_rate }}</p>
            </div>
          </li>
          <li v-if="topBatsmen.length === 0" class="px-4 py-4 text-center text-gray-500 text-sm">
            No data available
          </li>
        </ul>
      </div>

      <!-- Bowling Stats -->
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="px-4 py-5 sm:px-6 border-b border-gray-200 bg-gray-50">
          <h3 class="text-lg leading-6 font-medium text-gray-900">Top Wicket Takers</h3>
        </div>
        <div v-if="loading.bowling" class="p-6 text-center">
          <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
        </div>
        <ul v-else class="divide-y divide-gray-200">
          <li v-for="(player, index) in topBowlers" :key="index" class="px-4 py-4 sm:px-6 hover:bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <span class="text-gray-500 font-medium w-6">{{ index + 1 }}</span>
                <p class="text-sm font-medium text-indigo-600 truncate ml-2">{{ player.name }}</p>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-gray-900">{{ player.wickets }}</p>
                <p class="text-xs text-gray-500">Wickets</p>
              </div>
            </div>
          </li>
          <li v-if="topBowlers.length === 0" class="px-4 py-4 text-center text-gray-500 text-sm">
            No data available
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';

const api = useApi();
const topBatsmen = ref<any[]>([]);
const topBowlers = ref<any[]>([]);
const loading = ref({ batting: true, bowling: true });

const fetchStats = async () => {
  // Fetch Batting Stats
  try {
    const res = await api.get('/public/stats/batting?limit=10');
    if (res.success) {
      topBatsmen.value = res.data;
    }
  } catch (e) {
    console.error('Error fetching batting stats', e);
  } finally {
    loading.value.batting = false;
  }

  // Fetch Bowling Stats
  try {
    const res = await api.get('/public/stats/bowling?limit=10');
    if (res.success) {
      topBowlers.value = res.data;
    }
  } catch (e) {
    console.error('Error fetching bowling stats', e);
  } finally {
    loading.value.bowling = false;
  }
};

onMounted(() => {
  fetchStats();
});
</script>
