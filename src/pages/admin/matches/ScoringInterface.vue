<template>
  <div v-if="match" class="space-y-6">
    <div class="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
      <div class="md:grid md:grid-cols-3 md:gap-6">
        <div class="md:col-span-1">
          <h3 class="text-lg font-medium leading-6 text-gray-900">Scoring Interface</h3>
          <p class="mt-1 text-sm text-gray-500">
            Record ball-by-ball details for {{ match.home_team_name }} vs {{ match.away_team_name }}.
          </p>
          <div class="mt-4">
              <div class="text-3xl font-bold text-indigo-600">{{ currentInning?.total_runs || 0 }} / {{ currentInning?.wickets || 0 }}</div>
              <div class="text-gray-500 font-medium">Inning {{ inningNumber }} • Over {{ form.over_number }}.{{ form.ball_number - 1 }}</div>
          </div>
        </div>
        <div class="mt-5 md:mt-0 md:col-span-2">
          <form @submit.prevent="submitBall">
            <div class="grid grid-cols-6 gap-6">
              
              <!-- Bowler & Batsman -->
              <div class="col-span-6 sm:col-span-3">
                <label class="block text-sm font-medium text-gray-700">Bowler Name</label>
                <input v-model="form.bowler_name" type="text" required class="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border" />
              </div>

              <div class="col-span-6 sm:col-span-3">
                <label class="block text-sm font-medium text-gray-700">Striker Name</label>
                <input v-model="form.batsman_name" type="text" required class="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border" />
              </div>
              
              <div class="col-span-6 sm:col-span-3">
                <label class="block text-sm font-medium text-gray-700">Non-Striker Name</label>
                <input v-model="form.non_striker_name" type="text" required class="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border" />
              </div>

              <!-- State -->
              <div class="col-span-6 sm:col-span-3 flex space-x-4">
                 <div>
                    <label class="block text-sm font-medium text-gray-700">Over</label>
                    <input v-model.number="form.over_number" type="number" min="0" required class="mt-1 block w-20 shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border" />
                 </div>
                 <div>
                    <label class="block text-sm font-medium text-gray-700">Ball</label>
                    <input v-model.number="form.ball_number" type="number" min="1" max="10" required class="mt-1 block w-20 shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border" />
                 </div>
              </div>

              <!-- Runs -->
              <div class="col-span-6">
                <label class="block text-sm font-medium text-gray-700">Runs Scored (off bat)</label>
                <div class="mt-2 flex flex-wrap gap-2">
                    <button type="button" v-for="run in [0, 1, 2, 3, 4, 5, 6]" :key="run"
                        @click="form.runs_scored = run"
                        :disabled="isRunsDisabled"
                        :class="[
                          form.runs_scored === run ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-gray-300',
                          isRunsDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'
                        ]"
                        class="inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md shadow-sm focus:outline-none transition-colors">
                        {{ run }}
                    </button>
                </div>
              </div>

              <!-- Extras -->
              <div class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-medium text-gray-700">Extras Type</label>
                 <select v-model="form.extra_type" @change="handleExtraChange" class="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none sm:text-sm">
                    <option value="">None</option>
                    <option value="WIDE">Wide</option>
                    <option value="NO_BALL">No Ball</option>
                    <option value="BYE">Bye</option>
                    <option value="LEG_BYE">Leg Bye</option>
                 </select>
              </div>
              <div class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-medium text-gray-700">Extra Runs</label>
                 <input v-model.number="form.extras" type="number" min="0" class="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border" />
                 <p v-if="form.extra_type === 'WIDE' || form.extra_type === 'NO_BALL'" class="mt-1 text-xs text-gray-500">Includes penalty run (1) + any others</p>
              </div>

              <!-- Wicket -->
              <div class="col-span-6">
                  <div class="flex items-start">
                    <div class="flex items-center h-5">
                      <input v-model="form.is_wicket" type="checkbox" class="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                    </div>
                    <div class="ml-3 text-sm">
                      <label class="font-medium text-gray-700">Wicket Fall?</label>
                    </div>
                  </div>
              </div>
              
              <div v-if="form.is_wicket" class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-medium text-gray-700">Wicket Type</label>
                 <select v-model="form.wicket_type" class="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none sm:text-sm">
                    <option value="BOWLED">Bowled</option>
                    <option value="CAUGHT">Caught</option>
                    <option value="LBW">LBW</option>
                    <option value="RUN_OUT">Run Out</option>
                    <option value="STUMPED">Stumped</option>
                 </select>
              </div>

            </div>
            
            <div class="mt-6 flex justify-end">
               <button type="submit" class="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
                 Record Ball
               </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    
    <!-- Recent Balls Log -->
    <div class="bg-white shadow overflow-hidden sm:rounded-md">
        <div class="px-4 py-5 sm:px-6">
            <h3 class="text-lg leading-6 font-medium text-gray-900">Recent Balls</h3>
        </div>
        <ul class="divide-y divide-gray-200">
            <li v-for="ball in recentBalls" :key="ball.id" class="px-4 py-4 sm:px-6">
                <div class="flex items-center justify-between">
                    <p class="text-sm font-medium text-indigo-600">
                        {{ ball.over_number }}.{{ ball.ball_number }} - {{ ball.bowler_name }} to {{ ball.batsman_name }}
                    </p>
                    <div class="ml-2 flex-shrink-0 flex">
                        <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {{ getBallSummary(ball) }}
                        </p>
                    </div>
                </div>
            </li>
            <li v-if="recentBalls.length === 0" class="px-4 py-4 text-center text-gray-500">
                No balls recorded yet.
            </li>
        </ul>
    </div>

  </div>
  <div v-else class="text-center py-12">
      <p>Loading match details...</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';

const route = useRoute();
const api = useApi();
const match = ref<any>(null);
const inningNumber = ref(1);

const form = ref({
  inning_number: 1,
  over_number: 0,
  ball_number: 1,
  bowler_name: '',
  batsman_name: '',
  non_striker_name: '',
  runs_scored: 0,
  extras: 0,
  extra_type: '',
  is_wicket: false,
  wicket_type: 'BOWLED',
  dismissed_player_name: ''
});

const isRunsDisabled = computed(() => {
    return form.value.extra_type === 'WIDE'; // Cannot score runs off bat on a wide
});

const handleExtraChange = () => {
    if (form.value.extra_type === 'WIDE') {
        form.value.runs_scored = 0;
        form.value.extras = 1; // Default to 1
    } else if (form.value.extra_type === 'NO_BALL') {
        form.value.extras = 1; // Default to 1 (plus whatever hit off bat which counts as runs_scored or leg byes? usually runs_scored)
    } else if (['BYE', 'LEG_BYE'].includes(form.value.extra_type)) {
        form.value.runs_scored = 0;
        form.value.extras = 1; // Usually at least 1
    } else {
        form.value.extras = 0;
    }
};

const currentInning = computed(() => {
    return match.value?.innings?.find((i: any) => i.inning_number === inningNumber.value);
});

const recentBalls = computed(() => {
    if (!currentInning.value?.overs_data) return [];
    const balls = [];
    for (const over of currentInning.value.overs_data) {
        for (const ball of over.balls) {
            balls.push({ ...ball, over_number: over.over_number });
        }
    }
    // Sort descending
    return balls.sort((a, b) => {
        if (a.over_number !== b.over_number) return b.over_number - a.over_number;
        return b.ball_number - a.ball_number;
    }).slice(0, 10);
});

const fetchMatch = async () => {
    const res = await api.get(`/matches/${route.params.id}`);
    if (res.success) {
        match.value = res.data;
        // Auto-fill from last ball if possible
        if (recentBalls.value.length > 0) {
            const lastBall = recentBalls.value[0];
            form.value.over_number = lastBall.over_number;
            form.value.ball_number = lastBall.ball_number + 1;
            if (form.value.ball_number > 6) {
                form.value.over_number++;
                form.value.ball_number = 1;
            }
            form.value.bowler_name = lastBall.bowler_name;
            form.value.batsman_name = lastBall.batsman_name;
            form.value.non_striker_name = lastBall.non_striker_name;
        }
    }
};

const submitBall = async () => {
    const payload = { ...form.value };
    // Validation cleanup — omit empty strings so backend receives undefined
    if (!payload.extra_type || payload.extra_type === '') {
        delete (payload as any).extra_type;
    }
    if (!payload.is_wicket) delete (payload as any).wicket_type;
    
    // Auto calculate extras if type selected but runs 0
    if (payload.extra_type && payload.extras === 0) {
        payload.extras = 1; // Default for wide/no-ball
    }

    const res = await api.post(`/matches/${route.params.id}/ball`, payload);
    if (res.success) {
        // Reset per-ball fields
        form.value.runs_scored = 0;
        form.value.extras = 0;
        form.value.extra_type = '';
        form.value.is_wicket = false;
        
        // Advance ball
        form.value.ball_number++;
        if (form.value.ball_number > 6) {
             form.value.over_number++;
             form.value.ball_number = 1;
             form.value.bowler_name = ''; // Prompt for new bowler
        }
        
        await fetchMatch(); // Refresh stats
    } else {
        alert('Failed to record ball: ' + res.error);
    }
};

const getBallSummary = (ball: any) => {
    let text = `${ball.runs_scored}`;
    if (ball.extras > 0) text += ` + ${ball.extras} ${ball.extra_type}`;
    if (ball.is_wicket) text += ` W (${ball.wicket_type})`;
    return text;
};

onMounted(fetchMatch);
</script>
