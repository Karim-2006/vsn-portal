<template>
  <div class="space-y-6">
    <!-- Profile Section -->
    <Card class="bg-white dark:bg-slate-800 border-t-4 border-sports-accent">
        <template #header>
          <div class="flex justify-between items-center">
             <h3 class="text-lg leading-6 font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider">Student Profile</h3>
             <span class="text-sm text-sports-secondary font-medium">{{ student?.player_role }}</span>
          </div>
        </template>
        <dl class="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-6">
            <div>
                <dt class="text-sm font-medium text-gray-500 uppercase tracking-wide">Full Name</dt>
                <dd class="mt-1 text-base font-medium text-slate-900 dark:text-white">{{ student?.first_name }} {{ student?.last_name }}</dd>
            </div>
            <div>
                <dt class="text-sm font-medium text-gray-500 uppercase tracking-wide">Guardian</dt>
                <dd class="mt-1 text-base font-medium text-slate-900 dark:text-white">{{ student?.guardian_name }}</dd>
            </div>
             <div>
                <dt class="text-sm font-medium text-gray-500 uppercase tracking-wide">Contact</dt>
                <dd class="mt-1 text-base font-medium text-slate-900 dark:text-white">{{ student?.guardian_phone }}</dd>
            </div>
        </dl>
    </Card>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <!-- Attendance -->
        <Card>
            <template #header>
                <h3 class="text-lg font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider">Recent Attendance</h3>
            </template>
            <ul role="list" class="divide-y divide-gray-200 dark:divide-slate-700">
                <li v-for="record in attendance" :key="record.id" class="py-4 flex justify-between items-center">
                    <span class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ formatDate(record.attendance_date) }}</span>
                    <span :class="record.status === 'PRESENT' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'" class="px-2 py-1 text-xs font-bold rounded-full uppercase tracking-wide">{{ record.status }}</span>
                </li>
                <li v-if="attendance.length === 0" class="py-4 text-gray-500 text-sm italic">No attendance records found.</li>
            </ul>
        </Card>

        <!-- Performance -->
        <Card>
            <template #header>
                <h3 class="text-lg font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider">Recent Performance</h3>
            </template>
            <ul role="list" class="divide-y divide-gray-200 dark:divide-slate-700">
                <li v-for="perf in performance" :key="perf.id" class="py-4">
                    <div class="flex justify-between mb-2">
                        <span class="text-sm font-bold text-slate-900 dark:text-white">{{ formatDate(perf.performance_date) }} - {{ perf.match_type }}</span>
                        <span class="text-xs font-medium text-sports-accent bg-orange-100 px-2 py-1 rounded">Fitness: {{ perf.fitness_score }}/10</span>
                    </div>
                    <div class="mt-1 text-sm text-slate-600 dark:text-slate-400 grid grid-cols-2 gap-4">
                        <div>Runs: <span class="font-bold text-slate-800 dark:text-slate-200">{{ perf.runs || '-' }}</span></div>
                        <div>Wickets: <span class="font-bold text-slate-800 dark:text-slate-200">{{ perf.wickets || '-' }}</span></div>
                    </div>
                </li>
                <li v-if="performance.length === 0" class="py-4 text-gray-500 text-sm italic">No performance records found.</li>
            </ul>
        </Card>
    </div>
    
    <!-- Announcements -->
    <Card>
         <template #header>
            <h3 class="text-lg font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider">Announcements</h3>
         </template>
         <ul role="list" class="divide-y divide-gray-200 dark:divide-slate-700">
            <li v-for="announcement in announcements" :key="announcement.id" class="py-4">
                <div class="flex justify-between items-start">
                    <h4 class="text-sm font-bold text-slate-900 dark:text-white">{{ announcement.title }}</h4>
                    <span :class="getPriorityColor(announcement.priority)" class="px-2 py-0.5 inline-flex text-xs leading-5 font-bold rounded-full uppercase tracking-wide">
                        {{ announcement.priority }}
                    </span>
                </div>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{{ announcement.content }}</p>
                <p class="mt-2 text-xs text-gray-400">{{ formatDate(announcement.created_at) }}</p>
            </li>
             <li v-if="announcements.length === 0" class="py-4 text-gray-500 text-sm italic">No announcements.</li>
         </ul>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useApi } from '@/composables/useApi';
import Card from '@/components/ui/Card.vue';

const authStore = useAuthStore();
const api = useApi();

const student = computed(() => authStore.user?.details);
const attendance = ref<any[]>([]);
const performance = ref<any[]>([]);
const announcements = ref<any[]>([]);

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
};

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'HIGH': return 'bg-red-100 text-red-800';
        case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-emerald-100 text-emerald-800';
    }
};

onMounted(async () => {
    // Mock data for demonstration if API fails or user is null (for UI preview)
    if (!student.value) {
        // Just for visual testing if no user is logged in
    }

    if (student.value?.id) {
        try {
            const attData = await api.get(`/attendance?studentId=${student.value.id}`);
            if (attData.success) attendance.value = attData.data;

            const perfData = await api.get(`/performance?studentId=${student.value.id}`);
            if (perfData.success) performance.value = perfData.data;

            const annData = await api.get('/announcements');
            if (annData.success) announcements.value = annData.data;
        } catch (e) {
            console.error(e);
        }
    }
});
</script>