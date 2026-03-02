
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <!-- Back Button -->
    <div class="mb-6">
      <router-link to="/matches" class="inline-flex items-center text-sm font-bold text-vcawarm-500 hover:text-brand-orange transition-colors group">
        <ArrowLeft class="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
        Back to Match Center
      </router-link>
    </div>

    <div v-if="loading" class="flex flex-col items-center justify-center py-20">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 rounded-full border-4 border-vcawarm-200 dark:border-vcawarm-800"></div>
        <div class="absolute inset-0 rounded-full border-4 border-brand-orange border-t-transparent animate-spin"></div>
      </div>
    </div>

    <div v-else-if="match" class="space-y-8">
      <!-- Match Header - Immersive Design -->
      <div class="bg-white dark:bg-vcawarm-900 shadow-xl rounded-3xl overflow-hidden border border-vcawarm-200 dark:border-vcawarm-800">
        <div class="bg-gradient-to-br from-vcawarm-900 to-vcawarm-950 px-6 py-10 sm:px-10 text-white relative overflow-hidden">
          <!-- Decorative Background Elements -->
          <div class="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>
          <div class="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-brand-yellow/5 rounded-full blur-2xl"></div>
          
          <div class="relative z-10">
            <div class="flex flex-col items-center text-center space-y-8">
              <!-- Match Status & Meta -->
              <div class="flex flex-col items-center space-y-3">
                <span :class="[
                  match.status === 'LIVE' ? 'bg-red-500 text-white animate-pulse' : 'bg-white/10 text-white backdrop-blur-md',
                  'px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] border border-white/10'
                ]">
                  {{ match.status }}
                </span>
                <p class="text-vcawarm-300 text-sm font-medium flex items-center justify-center">
                  <MapPin class="w-4 h-4 mr-2 opacity-70" />
                  {{ match.venue }} • {{ formatDate(match.date) }}
                </p>
              </div>

              <!-- Team Comparison -->
              <div class="flex flex-col sm:flex-row items-center justify-center w-full max-w-4xl gap-8 sm:gap-12 lg:gap-20">
                <!-- Home Team -->
                <div class="flex flex-col items-center space-y-4 flex-1">
                  <div class="w-20 h-20 sm:w-28 sm:h-28 rounded-[2.5rem] bg-white/5 backdrop-blur-md flex items-center justify-center text-4xl sm:text-5xl font-black text-brand-yellow border border-white/10 shadow-2xl">
                    {{ match.home_team_name.substring(0, 2).toUpperCase() }}
                  </div>
                  <h1 class="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-tight">
                    {{ match.home_team_name }}
                  </h1>
                </div>

                <!-- VS Badge -->
                <div class="flex flex-col items-center justify-center">
                  <div class="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center text-sm font-black text-white shadow-lg shadow-brand-orange/30 ring-4 ring-white/5">
                    VS
                  </div>
                </div>

                <!-- Away Team -->
                <div class="flex flex-col items-center space-y-4 flex-1">
                  <div class="w-20 h-20 sm:w-28 sm:h-28 rounded-[2.5rem] bg-white/5 backdrop-blur-md flex items-center justify-center text-4xl sm:text-5xl font-black text-brand-yellow border border-white/10 shadow-2xl">
                    {{ match.away_team_name.substring(0, 2).toUpperCase() }}
                  </div>
                  <h1 class="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-tight">
                    {{ match.away_team_name }}
                  </h1>
                </div>
              </div>

              <!-- Match Result/Live Status -->
              <div v-if="match.status === 'COMPLETED' || match.status === 'LIVE'" class="mt-8">
                <div class="inline-flex flex-col items-center bg-white/5 backdrop-blur-xl px-8 py-4 rounded-2xl border border-white/10 shadow-inner">
                  <p class="text-brand-yellow text-sm font-black uppercase tracking-widest mb-1">
                    {{ match.status === 'LIVE' ? 'Live Score' : 'Final Result' }}
                  </p>
                  <p class="text-2xl sm:text-3xl font-black text-white">
                    {{ getMatchResult() }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Scorecards (2/3 width on desktop) -->
        <div class="lg:col-span-2 space-y-6">
          <div v-if="match.innings && match.innings.length > 0" class="space-y-6">
            <div v-for="inning in match.innings" :key="inning.id" class="bg-white dark:bg-vcawarm-900 shadow-sm rounded-2xl overflow-hidden border border-vcawarm-200 dark:border-vcawarm-800">
              <div class="px-6 py-5 bg-vcawarm-50 dark:bg-vcawarm-800/50 border-b border-vcawarm-200 dark:border-vcawarm-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div class="flex items-center">
                  <div class="w-2 h-8 bg-brand-orange rounded-full mr-4"></div>
                  <h3 class="text-lg font-black text-vcawarm-900 dark:text-white uppercase tracking-tight">
                    {{ inning.team_side === 'HOME' ? match.home_team_name : match.away_team_name }} Innings
                  </h3>
                </div>
                <div class="flex items-center space-x-4">
                  <div class="text-right">
                    <p class="text-2xl font-black text-brand-orange">
                      {{ inning.total_runs }}/{{ inning.wickets }}
                    </p>
                    <p class="text-xs font-bold text-vcawarm-500 dark:text-vcawarm-400 uppercase tracking-widest">
                      {{ inning.overs }} Overs
                    </p>
                  </div>
                </div>
              </div>
              
              <div class="p-6">
                 <!-- Recent Overs -->
                 <div v-if="inning.overs_data && inning.overs_data.length > 0">
                    <div class="flex items-center mb-4">
                      <Clock class="w-4 h-4 text-vcawarm-400 mr-2" />
                      <h4 class="text-xs font-black text-vcawarm-500 dark:text-vcawarm-400 uppercase tracking-widest">Recent Performance</h4>
                    </div>
                    <div class="flex space-x-3 overflow-x-auto pb-4 no-scrollbar">
                        <div v-for="over in inning.overs_data.slice().reverse().slice(0, 6)" :key="over.id" class="flex-shrink-0 bg-vcawarm-50 dark:bg-vcawarm-800 rounded-2xl p-3 text-center min-w-[4.5rem] border border-vcawarm-100 dark:border-vcawarm-700 shadow-sm">
                            <div class="text-[10px] font-black text-vcawarm-400 uppercase tracking-tighter mb-1">Over {{ over.over_number }}</div>
                            <div class="text-xl font-black text-vcawarm-900 dark:text-white">
                                {{ over.balls.reduce((acc: number, ball: any) => acc + ball.runs_scored + ball.extras, 0) }}
                            </div>
                            <div class="text-[9px] font-bold text-vcawarm-500 uppercase mt-1">Runs</div>
                        </div>
                    </div>
                 </div>
                 <div v-else class="flex flex-col items-center justify-center py-8 text-vcawarm-400">
                    <Trophy class="w-8 h-8 mb-2 opacity-20" />
                    <p class="text-sm font-medium italic">No performance data available yet.</p>
                 </div>
              </div>
            </div>
          </div>
          <div v-else class="bg-white dark:bg-vcawarm-900 shadow-sm rounded-2xl p-12 text-center border border-vcawarm-200 dark:border-vcawarm-800">
            <div class="w-16 h-16 bg-vcawarm-50 dark:bg-vcawarm-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar class="w-8 h-8 text-vcawarm-300" />
            </div>
            <h3 class="text-xl font-black text-vcawarm-900 dark:text-white mb-2">Match Starting Soon</h3>
            <p class="text-vcawarm-500 dark:text-vcawarm-400 max-w-xs mx-auto">Full scorecard and live updates will be available once the match begins.</p>
          </div>
        </div>

        <!-- Squads (1/3 width on desktop) -->
        <div class="space-y-6">
          <div v-for="team in [{name: match.home_team_name, squad: homeSquad, side: 'HOME'}, {name: match.away_team_name, squad: awaySquad, side: 'AWAY'}]" :key="team.side" class="bg-white dark:bg-vcawarm-900 shadow-sm rounded-2xl overflow-hidden border border-vcawarm-200 dark:border-vcawarm-800">
            <div class="px-6 py-4 bg-vcawarm-50 dark:bg-vcawarm-800/50 border-b border-vcawarm-200 dark:border-vcawarm-800">
               <h3 class="font-black text-vcawarm-900 dark:text-white uppercase tracking-tight text-sm flex items-center">
                 <Users class="w-4 h-4 mr-2 text-brand-orange" />
                 {{ team.name }} Squad
               </h3>
            </div>
            <ul class="divide-y divide-vcawarm-100 dark:divide-vcawarm-800">
               <li v-for="player in team.squad" :key="player.id" class="px-6 py-3 text-sm flex items-center justify-between group hover:bg-vcawarm-50 dark:hover:bg-vcawarm-800/30 transition-colors">
                  <div class="flex items-center">
                    <div class="w-8 h-8 rounded-lg bg-vcawarm-100 dark:bg-vcawarm-800 flex items-center justify-center text-[10px] font-black text-vcawarm-500 mr-3 group-hover:bg-brand-orange group-hover:text-white transition-all">
                      {{ player.player.first_name[0] }}{{ player.player.last_name[0] }}
                    </div>
                    <span class="font-bold text-vcawarm-700 dark:text-vcawarm-300 group-hover:text-vcawarm-900 dark:group-hover:text-white transition-colors">
                      {{ player.player.first_name }} {{ player.player.last_name }}
                    </span>
                  </div>
                  <div class="flex space-x-1">
                    <span v-if="player.is_captain" class="text-[9px] font-black bg-brand-yellow/20 text-brand-yellow px-2 py-0.5 rounded-full uppercase border border-brand-yellow/30">Capt</span>
                    <span v-if="player.is_wicket_keeper" class="text-[9px] font-black bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase border border-green-200">WK</span>
                  </div>
               </li>
               <li v-if="team.squad.length === 0" class="px-6 py-8 text-center">
                  <p class="text-xs font-medium text-vcawarm-400 italic">Squad list not yet announced.</p>
               </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Trophy, 
  Users,
  Calendar
} from 'lucide-vue-next';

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
    if (!match.value) return '';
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
    }
  } catch (e) {
    console.error('Error fetching match', e);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchMatch();
  pollInterval = setInterval(() => {
    if (match.value?.status === 'LIVE') {
      fetchMatch();
    }
  }, 30000);
});

onUnmounted(() => {
  if (pollInterval) {
    clearInterval(pollInterval);
    pollInterval = null;
  }
});

// Handle route changes for deep-linking between matches
import { watch } from 'vue';
watch(() => route.params.id, (newId) => {
  if (newId) {
    loading.value = true;
    fetchMatch();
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
