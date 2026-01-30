<template>
  <div>
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Form Reports</h1>
        <Button to="/admin/import" variant="primary">
            Import New Data
        </Button>
    </div>

    <div v-if="isLoading" class="text-center py-12">
        <p class="text-slate-500">Loading reports...</p>
    </div>

    <div v-else-if="forms.length === 0" class="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
        <p class="text-slate-500">No reports found. Import some data to get started.</p>
    </div>

    <div v-else class="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead class="bg-slate-50 dark:bg-slate-900">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Title</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date Imported</th>
                    <th class="px-6 py-3 text-center text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Public Visibility</th>
                    <th class="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody class="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                <tr v-for="form in forms" :key="form.id">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">
                        {{ form.title }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                        {{ formatDate(form.createdAt) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-center">
                        <button 
                            @click="toggleVisibility(form)"
                            :class="[
                                'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                                form.isVisible 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                                    : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
                            ]"
                        >
                            {{ form.isVisible ? 'Visible' : 'Hidden' }}
                        </button>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button @click="deleteForm(form.id)" class="text-red-600 hover:text-red-900 dark:hover:text-red-400 transition-colors">
                            Delete
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import Button from '@/components/ui/Button.vue';

interface FormImport {
    id: string;
    title: string;
    isVisible: boolean;
    createdAt: string;
}

const api = useApi();
const forms = ref<FormImport[]>([]);
const isLoading = ref(true);

const fetchForms = async () => {
    isLoading.value = true;
    try {
        const response = await api.get('/forms');
        if (response.success) {
            forms.value = response.data;
        }
    } catch (error) {
        console.error('Error fetching forms:', error);
    } finally {
        isLoading.value = false;
    }
};

const toggleVisibility = async (form: FormImport) => {
    try {
        const response = await api.patch(`/forms/${form.id}/visibility`, {
            isVisible: !form.isVisible
        });
        
        if (response.success) {
            form.isVisible = response.data.isVisible;
        }
    } catch (error) {
        console.error('Error toggling visibility:', error);
        alert('Failed to update visibility');
    }
};

const deleteForm = async (id: string) => {
    if (!confirm('Are you sure you want to delete this report?')) return;
    
    try {
        const response = await api.delete(`/forms/${id}`);
        if (response.success) {
            forms.value = forms.value.filter(f => f.id !== id);
        } else {
            alert('Failed to delete report');
        }
    } catch (error) {
        console.error('Error deleting form:', error);
        alert('An error occurred while deleting');
    }
};

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

onMounted(() => {
    fetchForms();
});
</script>
