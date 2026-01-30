<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Import Google Form Data</h1>
    
    <div class="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
      <div class="mb-6">
        <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Report Title
        </label>
        <input 
          v-model="title"
          type="text" 
          class="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="e.g. Monthly Performance Review"
        />
      </div>

      <div class="mb-6">
        <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Upload CSV File
        </label>
        <div class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md hover:border-primary-500 dark:hover:border-primary-400 transition-colors">
          <div class="space-y-1 text-center">
            <svg class="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div class="flex text-sm text-slate-600 dark:text-slate-400 justify-center">
              <label for="file-upload" class="relative cursor-pointer bg-transparent rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none">
                <span>Upload a file</span>
                <input id="file-upload" name="file-upload" type="file" class="sr-only" accept=".csv" @change="handleFileUpload" />
              </label>
              <p class="pl-1">or drag and drop</p>
            </div>
            <p class="text-xs text-slate-500">CSV up to 10MB</p>
          </div>
        </div>
      </div>

      <div v-if="previewData.length > 0" class="mb-6">
        <h3 class="text-lg font-medium text-slate-900 dark:text-white mb-3">Preview (First 5 rows)</h3>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead class="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th v-for="(header, index) in headers" :key="index" class="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {{ header }}
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              <tr v-for="(row, rowIndex) in previewData" :key="rowIndex">
                <td v-for="(cell, cellIndex) in row" :key="cellIndex" class="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                  {{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="flex justify-end">
        <Button 
            variant="primary" 
            :disabled="!isValid || isSubmitting"
            @click="uploadData"
        >
            {{ isSubmitting ? 'Importing...' : 'Import Data' }}
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/ui/Button.vue';
import Papa from 'papaparse';
import { useApi } from '@/composables/useApi';

const router = useRouter();
const api = useApi();

const title = ref('');
const file = ref<File | null>(null);
const previewData = ref<any[]>([]);
const headers = ref<string[]>([]);
const fullData = ref<any[]>([]);
const isSubmitting = ref(false);

const isValid = computed(() => {
    return title.value.trim() !== '' && fullData.value.length > 0;
});

const handleFileUpload = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
        file.value = target.files[0];
        parseFile();
    }
};

const parseFile = () => {
    if (!file.value) return;

    Papa.parse(file.value, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
            if (results.data && results.data.length > 0) {
                headers.value = Object.keys(results.data[0] as object);
                fullData.value = results.data;
                previewData.value = results.data.slice(0, 5);
            }
        },
        error: (error: any) => {
            console.error('Error parsing CSV:', error);
            alert('Failed to parse CSV file');
        }
    });
};

const uploadData = async () => {
    if (!isValid.value) return;
    
    isSubmitting.value = true;
    
    try {
        const response = await api.post('/forms', {
            title: title.value,
            data: JSON.stringify(fullData.value)
        });

        if (response.success) {
            alert('Data imported successfully');
            router.push('/admin/reports');
        } else {
            alert(response.error || 'Failed to import data');
        }
    } catch (error) {
        console.error('Upload error:', error);
        alert('An error occurred while uploading');
    } finally {
        isSubmitting.value = false;
    }
};
</script>
