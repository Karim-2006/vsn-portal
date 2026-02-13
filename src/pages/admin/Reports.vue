
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-gray-900">Tournament Reports & Analytics</h1>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-indigo-500 rounded-md p-3">
              <!-- Heroicon name: outline/calendar -->
              <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Matches</dt>
                <dd class="text-lg font-medium text-gray-900">{{ summary.totalMatches }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-green-500 rounded-md p-3">
              <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Completed</dt>
                <dd class="text-lg font-medium text-gray-900">{{ summary.completedMatches }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-yellow-500 rounded-md p-3">
               <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
               </svg>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Runs</dt>
                <dd class="text-lg font-medium text-gray-900">{{ summary.totalRuns }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-red-500 rounded-md p-3">
               <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
               </svg>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Wickets</dt>
                <dd class="text-lg font-medium text-gray-900">{{ summary.totalWickets }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Standings -->
        <div class="bg-white shadow rounded-lg">
            <div class="px-4 py-5 border-b border-gray-200 sm:px-6">
                <h3 class="text-lg leading-6 font-medium text-gray-900">Team Standings</h3>
            </div>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">P</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">W</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">L</th>
                            <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Pts</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        <tr v-for="(team, idx) in standings" :key="idx">
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ team.team }}</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{{ team.played }}</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-semibold">{{ team.won }}</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-center text-red-600">{{ team.lost }}</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-900">{{ team.points }}</td>
                        </tr>
                        <tr v-if="standings.length === 0">
                            <td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">No completed matches yet</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Top Performers -->
        <div class="space-y-6">
            <!-- Top Batsmen -->
            <div class="bg-white shadow rounded-lg">
                <div class="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
                    <h3 class="text-lg leading-6 font-medium text-gray-900">Top Run Scorers</h3>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        Orange Cap
                    </span>
                </div>
                <div class="px-4 py-4 sm:px-6">
                    <ul class="space-y-3">
                        <li v-for="(player, idx) in topBatsmen" :key="idx" class="flex justify-between items-center">
                            <div class="flex items-center">
                                <span class="h-6 w-6 rounded-full bg-gray-200 text-xs flex items-center justify-center mr-3 font-medium">{{ idx + 1 }}</span>
                                <span class="text-sm font-medium text-gray-900">{{ player.name }}</span>
                            </div>
                            <div class="text-sm text-gray-900 font-semibold">{{ player.value }} <span class="text-xs text-gray-500 font-normal">runs</span></div>
                        </li>
                        <li v-if="topBatsmen.length === 0" class="text-sm text-gray-500 text-center py-2">No runs scored yet</li>
                    </ul>
                </div>
            </div>

            <!-- Top Bowlers -->
            <div class="bg-white shadow rounded-lg">
                <div class="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
                    <h3 class="text-lg leading-6 font-medium text-gray-900">Top Wicket Takers</h3>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        Purple Cap
                    </span>
                </div>
                <div class="px-4 py-4 sm:px-6">
                     <ul class="space-y-3">
                        <li v-for="(player, idx) in topBowlers" :key="idx" class="flex justify-between items-center">
                            <div class="flex items-center">
                                <span class="h-6 w-6 rounded-full bg-gray-200 text-xs flex items-center justify-center mr-3 font-medium">{{ idx + 1 }}</span>
                                <span class="text-sm font-medium text-gray-900">{{ player.name }}</span>
                            </div>
                            <div class="text-sm text-gray-900 font-semibold">{{ player.value }} <span class="text-xs text-gray-500 font-normal">wkts</span></div>
                        </li>
                         <li v-if="topBowlers.length === 0" class="text-sm text-gray-500 text-center py-2">No wickets taken yet</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';

const api = useApi();

const summary = ref({
    totalMatches: 0,
    completedMatches: 0,
    totalRuns: 0,
    totalWickets: 0
});

const standings = ref<any[]>([]);
const topBatsmen = ref<any[]>([]);
const topBowlers = ref<any[]>([]);

const fetchData = async () => {
    try {
        const [sumRes, stdRes, batRes, bowlRes] = await Promise.all([
            api.get('/analytics/summary'),
            api.get('/analytics/standings'),
            api.get('/analytics/performers?type=batting&limit=5'),
            api.get('/analytics/performers?type=bowling&limit=5')
        ]);

        if (sumRes.success) summary.value = sumRes.data;
        if (stdRes.success) standings.value = stdRes.data;
        if (batRes.success) topBatsmen.value = batRes.data;
        if (bowlRes.success) topBowlers.value = bowlRes.data;

    } catch (error) {
        console.error('Failed to fetch analytics', error);
    }
};

onMounted(() => {
    fetchData();
});
</script>
