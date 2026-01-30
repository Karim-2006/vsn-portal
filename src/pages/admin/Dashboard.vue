<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Dashboard Overview</h1>
      <div class="text-sm text-slate-500">Last updated: {{ new Date().toLocaleDateString() }}</div>
    </div>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Stats Card 1 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Total Students</p>
                    <p class="mt-2 text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{{ stats.students }}</p>
                </div>
                <div class="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <Users class="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-500 font-medium flex items-center">
                    <TrendingUp class="w-4 h-4 mr-1" />
                    +2.5%
                </span>
                <span class="text-slate-400 ml-2">from last month</span>
            </div>
        </div>

        <!-- Stats Card 2 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Imported Forms</p>
                    <p class="mt-2 text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{{ stats.forms }}</p>
                </div>
                <div class="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg">
                    <FileText class="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-slate-500 dark:text-slate-400">Total forms uploaded</span>
            </div>
        </div>

        <!-- Stats Card 3 -->
        <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Public Reports</p>
                    <p class="mt-2 text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{{ stats.public }}</p>
                </div>
                <div class="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                    <Globe class="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-slate-500 dark:text-slate-400">Visible on public site</span>
            </div>
        </div>
    </div>

    <!-- Quick Actions Section -->
    <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
        <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <router-link to="/admin/import" class="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                <Upload class="w-5 h-5 text-slate-500 group-hover:text-primary-600 mr-3" />
                <span class="font-medium text-slate-700 dark:text-slate-200">Import Data</span>
            </router-link>
            <router-link to="/admin/reports" class="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                <FileText class="w-5 h-5 text-slate-500 group-hover:text-primary-600 mr-3" />
                <span class="font-medium text-slate-700 dark:text-slate-200">View Reports</span>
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
    Upload
} from 'lucide-vue-next';

const api = useApi();
const stats = ref({
    students: 0,
    forms: 0,
    public: 0
});

onMounted(async () => {
    try {
        const formsRes = await api.get('/forms');
        if (formsRes.success) {
            stats.value.forms = formsRes.data.length;
            stats.value.public = formsRes.data.filter((f: any) => f.isVisible).length;
        }
        
        // Mocking students for now or fetching if endpoint exists
        // const studentsRes = await api.get('/students');
        // if (studentsRes.success) {
        //     stats.value.students = studentsRes.data.length;
        // }
    } catch (e) {
        console.error(e);
    }
});
</script>
