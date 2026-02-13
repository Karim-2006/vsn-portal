<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-gray-900">Attendance Management</h1>
      <div class="flex space-x-4">
        <input 
          type="date" 
          v-model="selectedDate" 
          class="block rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
        <button 
          @click="fetchAttendance"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
        >
          Load Data
        </button>
      </div>
    </div>

    <!-- Attendance Table -->
    <div class="bg-white shadow overflow-hidden sm:rounded-lg">
      <div class="px-4 py-5 sm:px-6 flex justify-between items-center">
        <div>
            <h3 class="text-lg leading-6 font-medium text-gray-900">Mark Attendance</h3>
            <p class="mt-1 max-w-2xl text-sm text-gray-500">Select status for each student.</p>
        </div>
        <div class="space-x-2">
            <button @click="markAll('PRESENT')" class="text-sm text-indigo-600 hover:text-indigo-900">Mark All Present</button>
            <span class="text-gray-300">|</span>
            <button @click="saveAll" :disabled="isSaving" class="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 focus:outline-none disabled:opacity-50">
                {{ isSaving ? 'Saving...' : 'Save Changes' }}
            </button>
        </div>
      </div>
      
      <div v-if="loading" class="text-center py-10">
        <p>Loading students...</p>
      </div>

      <div v-else class="border-t border-gray-200">
        <ul role="list" class="divide-y divide-gray-200">
          <li v-for="student in students" :key="student.id" class="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors">
            <div class="flex items-center justify-between">
              <div class="flex items-center min-w-0">
                <div class="flex-shrink-0">
                  <span class="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gray-500">
                    <span class="text-sm font-medium leading-none text-white">{{ getInitials(student) }}</span>
                  </span>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-indigo-600 truncate">{{ student.first_name }} {{ student.last_name }}</p>
                  <p class="text-sm text-gray-500 truncate">{{ student.category || 'Uncategorized' }}</p>
                </div>
              </div>
              
              <div class="flex space-x-2">
                <button 
                    v-for="status in ['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']" 
                    :key="status"
                    @click="updateStatus(student.id, status)"
                    :class="[
                        attendanceMap[student.id] === status 
                            ? getStatusColor(status) 
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50',
                        'relative inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded-full focus:z-10 focus:outline-none transition-colors'
                    ]"
                >
                    {{ status }}
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useApi } from '@/composables/useApi';
import { format } from 'date-fns';

const api = useApi();
const loading = ref(true);
const isSaving = ref(false);
const students = ref<any[]>([]);
const attendanceMap = ref<Record<string, string>>({});
const selectedDate = ref(format(new Date(), 'yyyy-MM-dd'));

const getInitials = (s: any) => `${s.first_name[0]}${s.last_name[0]}`;

const getStatusColor = (status: string) => {
    switch (status) {
        case 'PRESENT': return 'bg-green-100 text-green-800 border-green-200 ring-2 ring-green-500';
        case 'ABSENT': return 'bg-red-100 text-red-800 border-red-200 ring-2 ring-red-500';
        case 'LATE': return 'bg-yellow-100 text-yellow-800 border-yellow-200 ring-2 ring-yellow-500';
        case 'EXCUSED': return 'bg-blue-100 text-blue-800 border-blue-200 ring-2 ring-blue-500';
        default: return '';
    }
};

const updateStatus = (studentId: string, status: string) => {
    attendanceMap.value[studentId] = status;
};

const markAll = (status: string) => {
    students.value.forEach(s => {
        attendanceMap.value[s.id] = status;
    });
};

const fetchAttendance = async () => {
    loading.value = true;
    try {
        // 1. Fetch all students
        const studentsRes = await api.get('/students');
        if (studentsRes.success) {
            students.value = studentsRes.data;
        }

        // 2. Fetch existing attendance for date
        const attRes = await api.get(`/attendance?dateFrom=${selectedDate.value}&dateTo=${selectedDate.value}`);
        
        // Reset map
        attendanceMap.value = {};
        
        // Fill map
        if (attRes.success) {
            attRes.data.forEach((record: any) => {
                attendanceMap.value[record.student_id] = record.status;
            });
        }
    } catch (e) {
        console.error('Failed to load data', e);
    } finally {
        loading.value = false;
    }
};

const saveAll = async () => {
    isSaving.value = true;
    try {
        const promises = Object.entries(attendanceMap.value).map(([studentId, status]) => {
            return api.post('/attendance', {
                studentId,
                date: selectedDate.value,
                status
            });
        });
        
        await Promise.all(promises);
        alert('Attendance saved successfully');
    } catch (e) {
        console.error('Failed to save attendance', e);
        alert('Some records failed to save');
    } finally {
        isSaving.value = false;
    }
};

onMounted(() => {
    fetchAttendance();
});
</script>
