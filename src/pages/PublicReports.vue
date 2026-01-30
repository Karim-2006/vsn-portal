<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
        <div class="text-center mb-12">
            <h1 class="text-3xl font-display font-bold text-slate-900 dark:text-white sm:text-4xl">
                Academy Reports & Data
            </h1>
            <p class="mt-3 max-w-2xl mx-auto text-xl text-slate-500 sm:mt-4">
                Transparent performance metrics and match results.
            </p>
        </div>

        <div v-if="loading" class="text-center py-12">
            <p class="text-slate-500 text-lg animate-pulse">Loading latest reports...</p>
        </div>

        <div v-else class="space-y-12">
            <div v-for="form in processedForms" :key="form.id" class="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                <div class="bg-primary-600 px-6 py-4 flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-white">{{ form.title }}</h2>
                        <p class="text-primary-100 text-sm mt-1">{{ form.dateFormatted }}</p>
                    </div>
                </div>
                
                <div class="p-6 overflow-x-auto">
                    <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                        <thead class="bg-slate-50 dark:bg-slate-900">
                            <tr>
                                <th v-for="key in form.keys" :key="key" class="px-6 py-3 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                                    {{ key }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                            <tr v-for="(row, i) in form.rows" :key="i" class="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                <td v-for="key in form.keys" :key="key" class="px-6 py-4 whitespace-nowrap text-sm text-slate-700 dark:text-slate-300">
                                    {{ row[key] }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div v-if="processedForms.length === 0" class="text-center py-16 bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700">
                <svg class="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p class="mt-4 text-lg font-medium text-slate-900 dark:text-white">No reports available</p>
                <p class="mt-2 text-slate-500">Check back later for updates.</p>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';

const api = useApi();
const loading = ref(true);
const processedForms = ref<any[]>([]);

onMounted(async () => {
    loading.value = true;
    try {
        const res = await api.get('/forms/public');
        if (res.success && Array.isArray(res.data)) {
            processedForms.value = res.data.map((form: any) => {
                let rows = [];
                try {
                    rows = typeof form.data === 'string' ? JSON.parse(form.data) : form.data;
                } catch (e) {
                    console.error('Failed to parse form data', e);
                }

                return {
                    id: form.id,
                    title: form.title,
                    dateFormatted: new Date(form.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    }),
                    rows,
                    keys: rows.length > 0 ? Object.keys(rows[0]) : []
                };
            });
        }
    } catch (error) {
        console.error('Failed to load public reports', error);
    } finally {
        loading.value = false;
    }
});
</script>
