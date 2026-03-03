<template>
  <div v-if="match" class="space-y-6">
    <div class="bg-white dark:bg-vcawarm-950 shadow-2xl px-4 py-5 sm:rounded-2xl sm:p-8 border border-vcawarm-100 dark:border-vcawarm-800">
      <div class="md:grid md:grid-cols-3 md:gap-8">
        <div class="md:col-span-1 border-b md:border-b-0 md:border-r border-vcawarm-100 dark:border-vcawarm-800 pb-6 md:pb-0 md:pr-8">
          <h3 class="text-xl font-black leading-6 text-vcawarm-900 dark:text-white uppercase tracking-wider">Scoring Hub</h3>
          <p class="mt-2 text-sm font-medium text-vcawarm-500 dark:text-vcawarm-400">
            Live ball-by-ball recording for <span class="text-indigo-600 dark:text-indigo-400 font-bold">{{ match.home_team_name }}</span> vs <span class="text-brand-orange font-bold">{{ match.away_team_name }}</span>.
          </p>
          <div class="mt-8 bg-vcawarm-50 dark:bg-vcawarm-900/50 rounded-2xl p-6 border border-vcawarm-100 dark:border-vcawarm-800 shadow-inner">
              <div class="text-4xl font-black text-indigo-600 dark:text-indigo-400 tabular-nums">{{ currentInning?.total_runs || 0 }}<span class="text-vcawarm-300 dark:text-vcawarm-700 mx-1">/</span>{{ currentInning?.wickets || 0 }}</div>
              <div class="mt-2 text-sm font-black text-vcawarm-900 dark:text-vcawarm-50 uppercase tracking-widest">Inning {{ inningNumber }}</div>
              <div class="text-xs font-bold text-vcawarm-500 dark:text-vcawarm-400 mt-1 uppercase">Over {{ form.over_number }}.{{ form.ball_number - 1 }}</div>
          </div>
        </div>
        <div class="mt-8 md:mt-0 md:col-span-2">
          <form @submit.prevent="submitBall">
            <div class="grid grid-cols-6 gap-6">
              
              <!-- Bowler & Batsman -->
              <div class="col-span-6 sm:col-span-3">
                <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Bowler Name</label>
                <select v-model="form.bowler_name" required class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all">
                    <option value="" disabled>Select Bowler</option>
                    <option v-for="player in players" :key="player.id" :value="player.full_name">
                        {{ player.full_name }}
                    </option>
                </select>
              </div>

              <div class="col-span-6 sm:col-span-3">
                <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Striker Name</label>
                <select v-model="form.batsman_name" required class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all">
                    <option value="" disabled>Select Striker</option>
                    <option v-for="player in players" :key="player.id" :value="player.full_name">
                        {{ player.full_name }}
                    </option>
                </select>
              </div>
              
              <div class="col-span-6 sm:col-span-3">
                <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Non-Striker Name</label>
                <select v-model="form.non_striker_name" required class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all">
                    <option value="" disabled>Select Non-Striker</option>
                    <option v-for="player in players" :key="player.id" :value="player.full_name">
                        {{ player.full_name }}
                    </option>
                </select>
              </div>

              <!-- State -->
              <div class="col-span-6 sm:col-span-3 flex space-x-4">
                 <div class="flex-1">
                    <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Over</label>
                    <input v-model.number="form.over_number" type="number" min="0" required class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" />
                 </div>
                 <div class="flex-1">
                    <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Ball</label>
                    <input v-model.number="form.ball_number" type="number" min="1" max="10" required class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" />
                 </div>
              </div>

              <!-- Runs -->
              <div class="col-span-6">
                <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Runs Scored (off bat)</label>
                <div class="mt-2 flex flex-wrap gap-2">
                    <button type="button" v-for="run in [0, 1, 2, 3, 4, 5, 6]" :key="run"
                        @click="form.runs_scored = run"
                        :disabled="isRunsDisabled"
                        :class="[
                          form.runs_scored === run ? 'bg-indigo-600 text-white shadow-lg scale-105' : 'bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 border-vcawarm-300 dark:border-vcawarm-700 hover:bg-vcawarm-50 dark:hover:bg-vcawarm-800',
                          isRunsDisabled ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:scale-105 active:scale-95'
                        ]"
                        class="inline-flex items-center px-5 py-2.5 border text-sm font-bold rounded-xl shadow-sm focus:outline-none transition-all duration-200">
                        {{ run }}
                    </button>
                </div>
              </div>

              <!-- Extras -->
              <div class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Extras Type</label>
                 <select v-model="form.extra_type" @change="handleExtraChange" class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all">
                    <option value="">None</option>
                    <option value="WIDE">Wide</option>
                    <option value="NO_BALL">No Ball</option>
                    <option value="BYE">Bye</option>
                    <option value="LEG_BYE">Leg Bye</option>
                 </select>
              </div>
              <div class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Extra Runs</label>
                 <input v-model.number="form.extras" type="number" min="0" class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" />
                 <p v-if="form.extra_type === 'WIDE' || form.extra_type === 'NO_BALL'" class="mt-1 text-xs text-vcawarm-500 dark:text-vcawarm-400 italic">Includes penalty run (1) + any others</p>
              </div>

              <!-- Wicket -->
              <div class="col-span-6">
                  <div class="flex items-start">
                    <div class="flex items-center h-5">
                      <input v-model="form.is_wicket" type="checkbox" class="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-vcawarm-300 rounded-lg transition-all" />
                    </div>
                    <div class="ml-3 text-sm">
                      <label class="font-bold text-vcawarm-900 dark:text-vcawarm-50">Wicket Fall?</label>
                    </div>
                  </div>
              </div>
              
              <div v-if="form.is_wicket" class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Wicket Type</label>
                 <select v-model="form.wicket_type" class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all">
                    <option value="BOWLED">Bowled</option>
                    <option value="CAUGHT">Caught</option>
                    <option value="LBW">LBW</option>
                    <option value="RUN_OUT">Run Out</option>
                    <option value="STUMPED">Stumped</option>
                 </select>
              </div>

              <div v-if="form.is_wicket" class="col-span-6 sm:col-span-3">
                 <label class="block text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50">Dismissed Player</label>
                 <select v-model="form.dismissed_player_name" required class="mt-1 block w-full shadow-sm sm:text-sm border-vcawarm-300 dark:border-vcawarm-700 rounded-xl p-2.5 border bg-white dark:bg-vcawarm-900 text-vcawarm-900 dark:text-vcawarm-50 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all">
                    <option value="" disabled>Select Player</option>
                    <option :value="form.batsman_name">{{ form.batsman_name }} (Striker)</option>
                    <option :value="form.non_striker_name">{{ form.non_striker_name }} (Non-Striker)</option>
                 </select>
              </div>

            </div>
            
            <div class="mt-8 flex justify-end">
               <button type="submit" class="inline-flex justify-center py-3 px-8 border border-transparent shadow-xl text-sm font-black rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform hover:scale-105 active:scale-95 transition-all">
                 RECORD BALL
               </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    
    <!-- Recent Balls Log -->
    <div class="bg-white dark:bg-vcawarm-950 shadow-2xl overflow-hidden sm:rounded-2xl border border-vcawarm-100 dark:border-vcawarm-800">
        <div class="px-6 py-5 border-b border-vcawarm-100 dark:border-vcawarm-800 bg-vcawarm-50/50 dark:bg-vcawarm-900/50">
            <h3 class="text-sm font-black text-vcawarm-900 dark:text-white uppercase tracking-wider">Live Ball Log</h3>
        </div>
        <ul class="divide-y divide-vcawarm-100 dark:divide-vcawarm-800">
            <li v-for="ball in recentBalls" :key="ball.id" class="px-6 py-4 hover:bg-vcawarm-50 dark:hover:bg-vcawarm-900/80 transition-colors group">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <div class="h-10 w-10 rounded-xl bg-vcawarm-100 dark:bg-vcawarm-800 flex items-center justify-center text-xs font-black text-vcawarm-900 dark:text-vcawarm-50 shadow-sm border border-vcawarm-200 dark:border-vcawarm-700">
                            {{ ball.over_number }}.{{ ball.ball_number }}
                        </div>
                        <div>
                            <p class="text-sm font-bold text-vcawarm-900 dark:text-vcawarm-50 leading-tight">
                                {{ ball.bowler_name }} <span class="text-vcawarm-400 font-medium">to</span> {{ ball.batsman_name }}
                            </p>
                            <p v-if="ball.commentary" class="text-xs text-vcawarm-500 dark:text-vcawarm-400 italic mt-0.5">{{ ball.commentary }}</p>
                        </div>
                    </div>
                    <div class="ml-2 flex-shrink-0 flex items-center space-x-3">
                        <span v-if="ball.is_wicket" class="px-2.5 py-1 text-[10px] font-black rounded-lg bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 uppercase tracking-widest border border-red-200 dark:border-red-900/50 shadow-sm">
                            WICKET ({{ ball.wicket_type }})
                        </span>
                        <span :class="[
                            ball.runs_scored >= 4 ? 'bg-indigo-600 text-white' : 
                            ball.runs_scored === 0 ? 'bg-vcawarm-100 dark:bg-vcawarm-800 text-vcawarm-600' : 
                            'bg-brand-orange text-white',
                            'px-3 py-1.5 text-xs font-black rounded-xl shadow-sm border border-black/5 min-w-[32px] text-center'
                        ]">
                            {{ ball.runs_scored }}
                        </span>
                        <span v-if="ball.extras > 0" class="px-2 py-1 text-[10px] font-bold rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50">
                            +{{ ball.extras }} {{ ball.extra_type }}
                        </span>
                    </div>
                </div>
            </li>
            <li v-if="recentBalls.length === 0" class="px-6 py-12 text-center text-vcawarm-500 dark:text-vcawarm-400">
                <p class="text-sm font-bold uppercase tracking-widest italic">No balls recorded yet for this inning.</p>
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

const players = computed(() => {
    if (!match.value?.squads) return [];
    return match.value.squads.map((s: any) => ({
        id: s.player.id,
        full_name: `${s.player.first_name} ${s.player.last_name}`
    }));
});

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
