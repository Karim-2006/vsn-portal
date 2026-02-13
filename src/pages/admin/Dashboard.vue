<template>
  <div class="space-y-8 animate-in fade-in duration-500">
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Dashboard Overview</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>
      <div class="flex items-center space-x-3">
        <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
          Last updated: {{ new Date().toLocaleDateString() }}
        </span>
        <button 
          @click="refreshData" 
          :disabled="isLoading"
          class="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
          title="Refresh Dashboard"
        >
          <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': isLoading }" />
        </button>
      </div>
    </div>

    <!-- Error State -->
    <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start space-x-3">
      <AlertCircle class="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
      <div class="flex-1">
        <h3 class="text-sm font-medium text-red-800 dark:text-red-300">Failed to load dashboard data</h3>
        <p class="text-sm text-red-700 dark:text-red-400 mt-1">{{ error }}</p>
        <button 
          @click="refreshData" 
          class="mt-2 text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-500 underline"
        >
          Try again
        </button>
      </div>
    </div>
    
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Stats Card 1: Students -->
        <div class="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-primary-200 dark:hover:border-primary-900 transition-all duration-300 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
              <Users class="w-24 h-24 text-blue-600 dark:text-blue-400 transform rotate-12 translate-x-4 -translate-y-4" />
            </div>
            
            <div class="relative z-10">
              <div class="flex items-center justify-between mb-4">
                  <div class="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Users class="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span class="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full flex items-center">
                      <TrendingUp class="w-3 h-3 mr-1" /> +2.5%
                  </span>
              </div>
              <h3 class="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                <span v-if="isLoading" class="inline-block w-16 h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></span>
                <span v-else>{{ stats.students }}</span>
              </h3>
              <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Total Students</p>
            </div>
        </div>

        <!-- Stats Card 2: Imported Forms -->
        <div class="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
              <FileText class="w-24 h-24 text-indigo-600 dark:text-indigo-400 transform rotate-12 translate-x-4 -translate-y-4" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-4">
                  <div class="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <FileText class="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
              </div>
              <h3 class="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                <span v-if="isLoading" class="inline-block w-16 h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></span>
                <span v-else>{{ stats.forms }}</span>
              </h3>
              <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Imported Forms</p>
            </div>
        </div>

        <!-- Stats Card 3: Public Reports -->
        <div class="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-900 transition-all duration-300 relative overflow-hidden">
             <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
              <Globe class="w-24 h-24 text-emerald-600 dark:text-emerald-400 transform rotate-12 translate-x-4 -translate-y-4" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-4">
                  <div class="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Globe class="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
              </div>
              <h3 class="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                <span v-if="isLoading" class="inline-block w-16 h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></span>
                <span v-else>{{ stats.public }}</span>
              </h3>
              <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Public Reports</p>
            </div>
        </div>
    </div>

    <!-- Live Matches Section -->
    <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 transition-all duration-300">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-lg font-semibold text-slate-900 dark:text-white flex items-center">
              <span class="relative flex h-3 w-3 mr-3">
                <span v-if="liveMatches.length > 0" class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-3 w-3" :class="liveMatches.length > 0 ? 'bg-red-500' : 'bg-slate-400'"></span>
              </span>
              Live Matches
              <span v-if="liveMatches.length > 0" class="ml-2 px-2 py-0.5 text-xs font-medium bg-red-100 text-red-700 rounded-full border border-red-200">
                {{ liveMatches.length }} Live
              </span>
          </h3>
          <router-link to="/admin/matches" class="text-sm text-primary-600 hover:text-primary-700 font-medium hover:underline">
            View All Matches
          </router-link>
        </div>

        <!-- Loading State for Matches -->
        <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div v-for="i in 2" :key="i" class="h-32 bg-slate-100 dark:bg-slate-700/50 rounded-lg animate-pulse border border-slate-200 dark:border-slate-700"></div>
        </div>

        <!-- Empty State -->
        <div v-else-if="liveMatches.length === 0" class="text-center py-10 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-dashed border-slate-300 dark:border-slate-700">
           <Trophy class="w-10 h-10 text-slate-300 mx-auto mb-3" />
           <p class="text-slate-500 dark:text-slate-400 font-medium">No live matches currently</p>
           <p class="text-xs text-slate-400 mt-1">Check upcoming fixtures in the matches section</p>
        </div>

        <!-- Live Matches Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="match in liveMatches" :key="match.id" class="group border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-white dark:bg-slate-900 hover:border-primary-500 dark:hover:border-primary-500 transition-colors duration-200 shadow-sm">
                <div class="flex justify-between items-start">
                    <div>
                        <div class="flex items-center gap-2 mb-1">
                           <span class="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded border border-red-100 dark:border-red-900/30 uppercase tracking-wider">LIVE</span>
                           <span class="text-xs text-slate-500">{{ match.match_type }}</span>
                        </div>
                        <p class="font-bold text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors">
                          {{ match.home_team_name }} <span class="text-slate-400 font-normal mx-1">vs</span> {{ match.away_team_name }}
                        </p>
                        <p class="text-xs text-slate-500 mt-1 flex items-center">
                           <MapPin class="w-3 h-3 mr-1" />
                           {{ match.venue }}
                        </p>
                    </div>
                    <router-link :to="{ name: 'match-scoring', params: { id: match.id }}" class="text-xs font-medium bg-red-600 text-white px-3 py-1.5 rounded-md hover:bg-red-700 shadow-sm shadow-red-200 dark:shadow-none transition-all">
                        Score
                    </router-link>
                </div>
                
                <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-end">
                     <div class="text-sm">
                        <span class="font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                            {{ match.innings && match.innings.length > 0 ? 
                                `Inning ${match.innings[match.innings.length-1].inning_number}: ${match.innings[match.innings.length-1].total_runs}/${match.innings[match.innings.length-1].wickets}` 
                                : '0/0' 
                            }}
                        </span>
                     </div>
                     <router-link :to="{ name: 'admin-match-detail', params: { id: match.id }}" class="text-xs text-slate-500 hover:text-primary-600 flex items-center transition-colors">
                         Details <ChevronRight class="w-3 h-3 ml-0.5" />
                     </router-link>
                </div>
            </div>
        </div>
    </div>

    <!-- Quick Actions Section -->
    <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
        <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <router-link to="/admin/matches" class="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-primary-200 dark:hover:border-primary-700 hover:shadow-md transition-all duration-200 group">
                <div class="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 group-hover:border-primary-200 dark:group-hover:border-primary-800 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors mr-3">
                   <Trophy class="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                </div>
                <span class="font-medium text-slate-700 dark:text-slate-200 group-hover:text-primary-700 dark:group-hover:text-primary-300">Manage Matches</span>
            </router-link>
            
            <router-link to="/admin/import" class="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-200 dark:hover:border-indigo-700 hover:shadow-md transition-all duration-200 group">
                <div class="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 group-hover:border-indigo-200 dark:group-hover:border-indigo-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 transition-colors mr-3">
                   <Upload class="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                </div>
                <span class="font-medium text-slate-700 dark:text-slate-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">Import Data</span>
            </router-link>
            
            <router-link to="/admin/reports" class="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-md transition-all duration-200 group">
                <div class="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 group-hover:border-emerald-200 dark:group-hover:border-emerald-800 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 transition-colors mr-3">
                   <FileText class="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                </div>
                <span class="font-medium text-slate-700 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300">View Reports</span>
            </router-link>

             <router-link to="/admin/announcements" class="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-amber-200 dark:hover:border-amber-700 hover:shadow-md transition-all duration-200 group">
                <div class="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 group-hover:border-amber-200 dark:group-hover:border-amber-800 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 transition-colors mr-3">
                   <Megaphone class="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400" />
                </div>
                <span class="font-medium text-slate-700 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-300">Announcements</span>
            </router-link>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import { 
    Users, 
    FileText, 
    Globe, 
    TrendingUp,
    Upload,
    Trophy,
    RefreshCw,
    AlertCircle,
    MapPin,
    ChevronRight,
    Megaphone
} from 'lucide-vue-next';

const api = useApi();
const isLoading = ref(true);
const error = ref<string | null>(null);

const stats = ref({
    students: 0,
    forms: 0,
    public: 0
});

const liveMatches = ref<any[]>([]);

const refreshData = async () => {
  isLoading.value = true;
  error.value = null;
  
  try {
      // Execute calls in parallel
      const [formsRes, studentsRes, matchesRes] = await Promise.all([
          api.get('/forms'),
          api.get('/students'),
          api.get('/matches')
      ]);

      if (formsRes.success) {
          stats.value.forms = formsRes.data.length;
      } else {
        throw new Error(formsRes.error || 'Failed to fetch forms');
      }

      if (studentsRes.success) {
          stats.value.students = studentsRes.data.length;
      } else {
         throw new Error(studentsRes.error || 'Failed to fetch students');
      }

      if (matchesRes.success) {
          liveMatches.value = matchesRes.data.filter((m: any) => m.status === 'LIVE');
      } else {
         throw new Error(matchesRes.error || 'Failed to fetch matches');
      }

  } catch (e: any) {
      console.error('Failed to fetch dashboard stats', e);
      error.value = e.message || 'An unexpected error occurred while loading data.';
  } finally {
      isLoading.value = false;
  }
};

onMounted(() => {
    refreshData();
});
</script>
