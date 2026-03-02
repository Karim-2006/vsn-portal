<template>
  <div class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black text-vcawarm-900 dark:text-white tracking-tight">Dashboard Overview</h1>
        <p class="text-vcawarm-500 dark:text-vcawarm-400 mt-2 font-medium">
          Welcome back! Here's a snapshot of your portal's performance today.
        </p>
      </div>
      <div class="flex items-center space-x-4">
        <div class="hidden sm:flex flex-col items-end">
          <span class="text-[10px] font-black uppercase tracking-widest text-vcawarm-400">System Status</span>
          <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center mt-0.5">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            All systems operational
          </span>
        </div>
        <Button 
          variant="secondary" 
          size="md" 
          :loading="isLoading" 
          @click="refreshData"
          class="shadow-sm hover:shadow-md transition-all"
        >
          <template #icon-left>
            <RefreshCw class="w-4 h-4" />
          </template>
          Refresh Data
        </Button>
      </div>
    </div>

    <!-- Error State -->
    <transition name="fade">
      <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-2xl p-5 flex items-start space-x-4 shadow-sm">
        <div class="p-2 bg-red-100 dark:bg-red-900/40 rounded-xl">
          <AlertCircle class="w-6 h-6 text-red-600 dark:text-red-400" />
        </div>
        <div class="flex-1">
          <h3 class="text-sm font-black text-red-800 dark:text-red-300 uppercase tracking-wider">Sync Error</h3>
          <p class="text-sm text-red-700 dark:text-red-400 mt-1 font-medium">{{ error }}</p>
          <button 
            @click="refreshData" 
            class="mt-3 text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-500 underline uppercase tracking-widest"
          >
            Attempt Re-sync
          </button>
        </div>
      </div>
    </transition>
    
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <StatsCard 
        label="Total Students" 
        :value="stats.students" 
        :icon="Users" 
        :loading="isLoading" 
        color="amber"
        trend="+12%"
        trendDirection="up"
      />
      <StatsCard 
        label="Imported Forms" 
        :value="stats.forms" 
        :icon="FileText" 
        :loading="isLoading" 
        color="orange"
        trend="+5.4%"
        trendDirection="up"
      />
      <StatsCard 
        label="Public Reports" 
        :value="stats.public" 
        :icon="Globe" 
        :loading="isLoading" 
        color="indigo"
        trend="Live"
        trendDirection="up"
      />
    </div>

    <!-- Recent Activity & Charts -->
    <div class="grid grid-cols-1 xl:grid-cols-5 gap-8">
      <Card title="Recent Activity" class="xl:col-span-2 flex flex-col h-full">
        <template #actions>
          <span class="text-[10px] font-black text-vcawarm-400 uppercase tracking-widest bg-vcawarm-50 dark:bg-vcawarm-800 px-2 py-1 rounded-md">Live Feed</span>
        </template>
        <div v-if="isLoading" class="space-y-6 flex-1">
           <!-- Skeletons -->
           <div v-for="i in 5" :key="i" class="flex items-start space-x-4">
             <div class="h-10 w-10 rounded-xl bg-vcawarm-100 dark:bg-vcawarm-800 animate-pulse"></div>
             <div class="flex-1 space-y-3">
               <div class="h-4 bg-vcawarm-100 dark:bg-vcawarm-800 rounded-lg w-3/4 animate-pulse"></div>
               <div class="h-3 bg-vcawarm-100 dark:bg-vcawarm-800 rounded-lg w-1/4 animate-pulse"></div>
             </div>
           </div>
        </div>
        <div v-else-if="recentActivity.length === 0" class="flex-1 flex flex-col items-center justify-center py-12 text-vcawarm-400">
           <Activity class="h-12 w-12 mb-4 opacity-20" />
           <p class="font-bold tracking-tight">No recent activity</p>
        </div>
        <div v-else class="space-y-6 flex-1">
           <div v-for="activity in recentActivity" :key="activity.id" class="flex items-start space-x-4 group/item">
             <div class="h-10 w-10 rounded-xl bg-vcawarm-50 dark:bg-vcawarm-800 flex items-center justify-center shrink-0 border border-vcawarm-100 dark:border-vcawarm-700 group-hover/item:border-brand-yellow transition-colors duration-300">
               <span class="text-xs font-black text-vcawarm-600 dark:text-vcawarm-300">{{ getInitials(activity.user) }}</span>
             </div>
             <div class="flex-1 border-b border-vcawarm-100 dark:border-vcawarm-800 pb-4 group-last/item:border-0">
               <p class="text-sm text-vcawarm-800 dark:text-vcawarm-200 leading-snug">
                 <span class="font-black text-vcawarm-900 dark:text-white">{{ activity.user }}</span> 
                 <span class="text-vcawarm-500 mx-1">{{ activity.action }}</span> 
                 <span class="font-bold text-brand-orange">{{ activity.entity }}</span>
               </p>
               <p class="text-[11px] font-bold text-vcawarm-400 mt-1 flex items-center uppercase tracking-wider">
                 <Clock class="h-3 w-3 mr-1" />
                 {{ formatTimeAgo(activity.time) }}
               </p>
             </div>
           </div>
        </div>
        <template #footer>
          <Button variant="ghost" size="sm" class="w-full text-vcawarm-500 hover:text-brand-orange font-bold uppercase tracking-widest text-xs" to="/admin/reports">
            View System Audit Logs
          </Button>
        </template>
      </Card>
      
      <Card title="Registration Analytics" class="xl:col-span-3">
        <template #actions>
          <select class="bg-vcawarm-50 dark:bg-vcawarm-800 border-none rounded-lg text-[10px] font-black uppercase tracking-widest text-vcawarm-500 focus:ring-1 focus:ring-brand-yellow cursor-pointer">
            <option>Last 6 Months</option>
            <option>Last 12 Months</option>
          </select>
        </template>
        <div class="h-[400px] w-full mt-4">
          <Chart v-if="chartData" type="bar" :data="chartData" :options="chartOptions" />
          <div v-else-if="isLoading" class="animate-pulse w-full h-full bg-vcawarm-50 dark:bg-vcawarm-800 rounded-2xl"></div>
          <div v-else class="flex flex-col items-center justify-center h-full text-vcawarm-400">
             <BarChart3 class="h-16 w-16 mb-4 opacity-20" />
             <p class="font-bold tracking-tight text-lg">Analytics Unavailable</p>
             <p class="text-sm">Data will appear once more students register.</p>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { 
  Users, 
  FileText, 
  Globe, 
  RefreshCw, 
  AlertCircle,
  Clock,
  Activity,
  BarChart3
} from 'lucide-vue-next';
import { formatDistanceToNow } from 'date-fns';
import Button from '@/components/ui/Button.vue';
import Card from '@/components/ui/Card.vue';
import StatsCard from '@/components/ui/StatsCard.vue';
import Chart from '@/components/ui/Chart.vue';
import { useApi } from '@/composables/useApi';

const api = useApi();
const isLoading = ref(false);
const error = ref<string | null>(null);

const stats = ref({
  students: 0,
  forms: 0,
  public: 0
});

const recentActivity = ref<any[]>([]);
const chartData = ref<any>(null);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 1
      }
    }
  }
};

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const formatTimeAgo = (dateString: string) => {
  try {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  } catch (e) {
    return 'Unknown time';
  }
};

const refreshData = async () => {
  isLoading.value = true;
  error.value = null;
  try {
    const [statsRes, activityRes, performanceRes] = await Promise.all([
      api.get('/dashboard/stats'),
      api.get('/dashboard/activity'),
      api.get('/dashboard/performance')
    ]);

    if (statsRes.success) {
      stats.value = statsRes.data;
    }
    
    if (activityRes.success) {
      recentActivity.value = activityRes.data;
    }
    
    if (performanceRes.success) {
      chartData.value = {
        labels: performanceRes.data.map((d: any) => d.month),
        datasets: [
          {
            label: 'New Students',
            data: performanceRes.data.map((d: any) => d.count),
            backgroundColor: '#3b82f6',
            borderRadius: 4
          }
        ]
      };
    }

  } catch (err) {
    error.value = 'Failed to fetch dashboard data. Please try again.';
    console.error(err);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  refreshData();
});
</script>
