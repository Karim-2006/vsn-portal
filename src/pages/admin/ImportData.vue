<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-gray-900">Data Import/Export</h1>
    </div>

    <!-- Tabs -->
    <div class="border-b border-gray-200">
      <nav class="-mb-px flex space-x-8" aria-label="Tabs">
        <button 
          v-for="tab in ['Players', 'Matches']" 
          :key="tab"
          @click="currentTab = tab"
          :class="[
            currentTab === tab
              ? 'border-indigo-500 text-indigo-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
            'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm'
          ]"
        >
          {{ tab }}
        </button>
      </nav>
    </div>

    <!-- Actions -->
    <div class="bg-white shadow sm:rounded-lg p-6">
      <div class="flex items-center justify-between mb-6">
        <div>
            <h3 class="text-lg font-medium leading-6 text-gray-900">Manage {{ currentTab }}</h3>
            <p class="mt-1 text-sm text-gray-500">
                Export existing {{ currentTab.toLowerCase() }} or import new ones via CSV.
            </p>
        </div>
        <div class="flex space-x-3">
            <button 
                @click="downloadTemplate" 
                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
            >
                Download Template
            </button>
            <button 
                @click="exportData" 
                :disabled="isExporting"
                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
            >
                {{ isExporting ? 'Exporting...' : 'Export CSV' }}
            </button>
        </div>
      </div>

      <!-- Import Area -->
      <div class="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-indigo-500 transition-colors">
        <div v-if="!file">
            <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div class="mt-4 flex text-sm text-gray-600 justify-center">
                <label for="file-upload" class="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                    <span>Upload a file</span>
                    <input id="file-upload" name="file-upload" type="file" class="sr-only" accept=".csv" @change="handleFileUpload" />
                </label>
                <p class="pl-1">or drag and drop</p>
            </div>
            <p class="text-xs text-gray-500">CSV up to 10MB</p>
        </div>
        
        <div v-else class="text-left">
            <div class="flex items-center justify-between mb-4">
                <span class="text-sm font-medium text-gray-900">File: {{ file.name }}</span>
                <button @click="resetFile" class="text-sm text-red-600 hover:text-red-800">Remove</button>
            </div>
            
            <!-- Preview Table -->
            <div class="overflow-x-auto border rounded-md max-h-96">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th v-for="header in headers" :key="header" scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                {{ header }}
                            </th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        <tr v-for="(row, idx) in previewData" :key="idx">
                            <td v-for="header in headers" :key="header" class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {{ row[header] }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="mt-4 flex justify-between items-center">
                <p class="text-sm text-gray-500">Showing first {{ previewData.length }} of {{ fullData.length }} rows</p>
                <button 
                    @click="processImport" 
                    :disabled="isImporting || fullData.length === 0"
                    class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:opacity-50"
                >
                    {{ isImporting ? 'Importing...' : `Import ${fullData.length} Records` }}
                </button>
            </div>

            <!-- Import Results -->
            <div v-if="importResult" class="mt-6 p-4 rounded-md" :class="importResult.success > 0 ? 'bg-green-50' : 'bg-red-50'">
                <h4 class="text-sm font-medium" :class="importResult.success > 0 ? 'text-green-800' : 'text-red-800'">
                    Import Completed
                </h4>
                <div class="mt-2 text-sm" :class="importResult.success > 0 ? 'text-green-700' : 'text-red-700'">
                    <p>Successfully imported: {{ importResult.success }}</p>
                    <p>Failed: {{ importResult.failed }}</p>
                </div>
                <div v-if="importResult.errors && importResult.errors.length > 0" class="mt-4">
                    <p class="font-medium text-red-800">Errors:</p>
                    <ul class="list-disc pl-5 text-xs text-red-700 mt-1 max-h-40 overflow-y-auto">
                        <li v-for="(err, i) in importResult.errors" :key="i">{{ err }}</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useApi } from '@/composables/useApi';
import Papa from 'papaparse';

const api = useApi();
const currentTab = ref('Players');
const isExporting = ref(false);
const isImporting = ref(false);
const file = ref<File | null>(null);
const headers = ref<string[]>([]);
const fullData = ref<any[]>([]);
const previewData = ref<any[]>([]);
const importResult = ref<any>(null);

const resetFile = () => {
    file.value = null;
    headers.value = [];
    fullData.value = [];
    previewData.value = [];
    importResult.value = null;
};

const downloadCSV = (data: any[], filename: string) => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

const downloadTemplate = () => {
    let template: any[] = [];
    if (currentTab.value === 'Players') {
        template = [{
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            dateOfBirth: '2005-01-01',
            guardianName: 'Jane Doe',
            guardianPhone: '1234567890',
            role: 'BATSMAN',
            medicalInfo: 'None'
        }];
    } else {
        template = [{
            date: '2025-01-01',
            matchType: 'T20',
            homeTeam: 'Team A',
            awayTeam: 'Team B',
            venue: 'Main Ground'
        }];
    }
    downloadCSV(template, `${currentTab.value.toLowerCase()}_template.csv`);
};

const exportData = async () => {
    isExporting.value = true;
    try {
        if (currentTab.value === 'Players') {
            const res = await api.get('/students?limit=1000');
            if (res.success) {
                const flattened = res.data.map((s: any) => ({
                    firstName: s.first_name,
                    lastName: s.last_name,
                    email: s.user?.email || '',
                    role: s.player_role,
                    dateOfBirth: new Date(s.date_of_birth).toISOString().split('T')[0],
                    guardianName: s.guardian_name,
                    guardianPhone: s.guardian_phone,
                    medicalInfo: s.medical_info
                }));
                downloadCSV(flattened, `players_export_${new Date().toISOString().split('T')[0]}.csv`);
            }
        } else {
            // Placeholder for matches export
            alert('Match export not fully implemented yet.');
        }
    } catch (e) {
        console.error('Export failed', e);
        alert('Export failed');
    } finally {
        isExporting.value = false;
    }
};

const handleFileUpload = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
        file.value = target.files[0];
        importResult.value = null;
        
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
    }
};

const processImport = async () => {
    if (fullData.value.length === 0) return;
    
    isImporting.value = true;
    importResult.value = null;
    
    try {
        if (currentTab.value === 'Players') {
            const res = await api.post('/students/import', { students: fullData.value });
            if (res.success) {
                importResult.value = res.data;
            } else {
                throw new Error(res.error || 'Import failed');
            }
        } else {
            alert('Match import not implemented yet');
        }
    } catch (e: any) {
        console.error('Import error', e);
        importResult.value = {
            success: 0,
            failed: fullData.value.length,
            errors: [e.message || 'Network error']
        };
    } finally {
        isImporting.value = false;
    }
};
</script>
