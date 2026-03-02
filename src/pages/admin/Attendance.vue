<template>
  <div class="space-y-6">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Attendance Management</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">Track and manage student attendance records.</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="relative">
            <select v-model="sessionType" class="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-slate-800 dark:border-slate-700 dark:text-white">
                <option value="TRAINING">Training Session</option>
                <option value="MATCH">Match Day</option>
                <option value="SPECIAL_EVENT">Special Event</option>
            </select>
        </div>
        <input 
          type="date" 
          v-model="selectedDate" 
          class="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-white"
        />
        <button 
          @click="fetchAttendance"
          class="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <RefreshCw class="h-4 w-4 mr-2" :class="{ 'animate-spin': loading }" />
          Refresh
        </button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatsCard label="Total Present" :value="stats.present" :icon="CheckCircle" color="emerald" />
      <StatsCard label="Total Absent" :value="stats.absent" :icon="XCircle" color="rose" />
      <StatsCard label="Late Arrivals" :value="stats.late" :icon="Clock" color="amber" />
      <StatsCard label="Excused" :value="stats.excused" :icon="FileText" color="blue" />
    </div>

    <!-- Actions & Filters -->
    <Card>
        <div class="p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-2 w-full sm:w-auto">
                <div class="relative w-full sm:w-64">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search class="h-4 w-4 text-gray-400" />
                    </div>
                    <input 
                        type="text" 
                        v-model="searchQuery" 
                        @input="handleSearchInput"
                        @focus="showSuggestions = true"
                        placeholder="Search students..." 
                        class="block w-full pl-10 sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                    />
                    
                    <!-- Search Suggestions -->
                    <div v-if="showSuggestions && (isSearching || searchSuggestions.length > 0)" 
                         class="absolute z-10 mt-1 w-full bg-white dark:bg-slate-800 shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm border border-gray-200 dark:border-slate-700"
                         v-click-outside="() => showSuggestions = false">
                        <div v-if="isSearching" class="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 italic">
                            Searching...
                        </div>
                        <template v-else>
                            <div v-for="suggestion in searchSuggestions" 
                                 :key="suggestion.id"
                                 @click="selectSuggestion(suggestion)"
                                 class="cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-indigo-600 hover:text-white group transition-colors">
                                <div class="flex items-center">
                                    <div class="flex-shrink-0 h-6 w-6 mr-2">
                                        <img v-if="suggestion.photo_url" :src="suggestion.photo_url" class="h-6 w-6 rounded-full object-cover" />
                                        <div v-else class="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] text-indigo-600 font-bold">
                                            {{ suggestion.first_name[0] }}{{ suggestion.last_name[0] }}
                                        </div>
                                    </div>
                                    <div class="flex flex-col">
                                        <span class="font-medium block truncate">{{ suggestion.full_name }}</span>
                                        <span class="text-[10px] text-gray-500 group-hover:text-indigo-200 truncate">
                                            ID: {{ suggestion.id.slice(0, 8) }} | {{ suggestion.player_role }}
                                        </span>
                                    </div>
                                </div>
                                <span v-if="suggestion.attendance_status" 
                                      :class="[
                                          suggestion.attendance_status === 'PRESENT' ? 'text-green-600 group-hover:text-green-200' : 
                                          suggestion.attendance_status === 'ABSENT' ? 'text-red-600 group-hover:text-red-200' : 
                                          'text-blue-600 group-hover:text-blue-200',
                                          'absolute inset-y-0 right-0 flex items-center pr-4 text-[10px] font-bold uppercase'
                                      ]">
                                    {{ suggestion.attendance_status[0] }}
                                </span>
                            </div>
                        </template>
                    </div>
                </div>
                <select v-model="filterStatus" class="block w-32 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-slate-800 dark:border-slate-700 dark:text-white">
                    <option value="ALL">All Status</option>
                    <option value="PRESENT">Present</option>
                    <option value="ABSENT">Absent</option>
                    <option value="LATE">Late</option>
                    <option value="EXCUSED">Excused</option>
                </select>
            </div>
            
            <div class="flex gap-2 w-full sm:w-auto justify-end">
                <button @click="markAll('PRESENT')" class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-slate-800 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700">
                    Mark All Present
                </button>
                <button @click="exportCSV" class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-slate-800 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700">
                    <Download class="h-4 w-4 mr-2" />
                    CSV
                </button>
                <button @click="exportPDF" class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-slate-800 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700">
                    <FileText class="h-4 w-4 mr-2" />
                    PDF
                </button>
                <button @click="saveAll" :disabled="isSaving" class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
                    <Save class="h-4 w-4 mr-2" />
                    {{ isSaving ? 'Saving...' : 'Save Changes' }}
                </button>
            </div>
        </div>
        
        <!-- Data Table -->
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                <thead class="bg-gray-50 dark:bg-slate-800">
                    <tr>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Student</th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Times</th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Remarks</th>
                        <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-700">
                    <tr v-if="loading">
                        <td colspan="6" class="px-6 py-10 text-center text-sm text-gray-500">Loading data...</td>
                    </tr>
                    <tr v-else-if="filteredStudents.length === 0">
                        <td colspan="6" class="px-6 py-10 text-center text-sm text-gray-500">No students found matching your criteria.</td>
                    </tr>
                    <tr v-for="student in filteredStudents" :key="student.id" class="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <div class="flex-shrink-0 h-10 w-10">
                                    <img v-if="student.photo_url" class="h-10 w-10 rounded-full object-cover" :src="student.photo_url" alt="" />
                                    <span v-else class="inline-flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-500 font-medium text-sm">
                                        {{ getInitials(student) }}
                                    </span>
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-medium text-gray-900 dark:text-white">{{ student.first_name }} {{ student.last_name }}</div>
                                    <div class="text-sm text-gray-500 dark:text-gray-400">{{ student.email }}</div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                {{ student.category || 'Standard' }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex space-x-1">
                                <button 
                                    v-for="s in ['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']" 
                                    :key="s"
                                    @click="updateStatus(student.id, s)"
                                    :class="[
                                        getStatus(student.id) === s 
                                            ? getStatusColor(s) 
                                            : 'bg-white text-gray-400 border-gray-200 hover:bg-gray-50 dark:bg-slate-800 dark:border-slate-600 dark:text-gray-500',
                                        'relative inline-flex items-center px-2.5 py-1.5 border text-xs font-medium rounded shadow-sm focus:z-10 focus:outline-none transition-all duration-200'
                                    ]"
                                    :title="s"
                                >
                                    {{ s[0] }}
                                </button>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                             <div v-if="attendanceMap[student.id]?.check_in_time" class="flex flex-col text-xs">
                                <span class="text-green-600">In: {{ formatTime(attendanceMap[student.id]?.check_in_time) }}</span>
                                <span v-if="attendanceMap[student.id]?.check_out_time" class="text-red-600">Out: {{ formatTime(attendanceMap[student.id]?.check_out_time) }}</span>
                             </div>
                             <span v-else class="text-xs text-gray-400">-</span>
                        </td>
                         <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 max-w-xs truncate">
                            {{ attendanceMap[student.id]?.remarks || '-' }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button @click="editRecord(student)" class="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                                <Edit2 class="h-4 w-4" />
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </Card>

    <!-- Edit Modal -->
    <Modal :show="showEditModal" @close="showEditModal = false" title="Edit Attendance Details">
        <div v-if="editingStudent" class="space-y-4">
            <div class="flex items-center mb-4">
                <div class="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold mr-3">
                    {{ getInitials(editingStudent) }}
                </div>
                <div>
                    <h3 class="text-lg font-medium text-gray-900 dark:text-white">{{ editingStudent.first_name }} {{ editingStudent.last_name }}</h3>
                    <p class="text-sm text-gray-500">{{ format(new Date(selectedDate), 'PPPP') }}</p>
                </div>
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                <select v-model="editingRecord.status" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                    <option value="PRESENT">Present</option>
                    <option value="ABSENT">Absent</option>
                    <option value="LATE">Late</option>
                    <option value="EXCUSED">Excused</option>
                </select>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Check In Time</label>
                    <input type="time" v-model="editingRecord.checkInTime" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Check Out Time</label>
                    <input type="time" v-model="editingRecord.checkOutTime" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Remarks</label>
                <textarea v-model="editingRecord.remarks" rows="3" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Add optional remarks..."></textarea>
            </div>
            
            <div class="mt-5 sm:mt-6 flex gap-3 justify-end">
                 <button @click="showEditModal = false" class="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Cancel
                </button>
                <button @click="saveIndividualRecord" class="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Save Record
                </button>
            </div>
        </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue';
import { useApi } from '@/composables/useApi';
import { format } from 'date-fns';
import Papa from 'papaparse';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Card from '@/components/ui/Card.vue';
import StatsCard from '@/components/ui/StatsCard.vue';
import Modal from '@/components/ui/Modal.vue';
import { 
    CheckCircle, 
    XCircle, 
    Clock, 
    FileText, 
    Search, 
    Download, 
    Save,
    RefreshCw,
    Edit2
} from 'lucide-vue-next';

const api = useApi();
const loading = ref(true);
const isSaving = ref(false);
const isSearching = ref(false);
const showSuggestions = ref(false);
const searchSuggestions = ref<any[]>([]);
const students = ref<any[]>([]);
const attendanceMap = ref<Record<string, any>>({});
const selectedDate = ref(format(new Date(), 'yyyy-MM-dd'));
const sessionType = ref('TRAINING');
const searchQuery = ref('');
const filterStatus = ref('ALL');
const searchTimeout = ref<any>(null);

// Click outside directive implementation
const vClickOutside = {
    mounted(el: any, binding: any) {
        el.clickOutsideEvent = (event: any) => {
            if (!(el === event.target || el.contains(event.target))) {
                binding.value(event);
            }
        };
        document.addEventListener('click', el.clickOutsideEvent);
    },
    unmounted(el: any) {
        document.removeEventListener('click', el.clickOutsideEvent);
    },
};

// Handle search input with debounce
const handleSearchInput = () => {
    if (searchTimeout.value) clearTimeout(searchTimeout.value);
    
    if (searchQuery.value.length < 1) {
        searchSuggestions.value = [];
        return;
    }

    showSuggestions.value = true;
    searchTimeout.value = setTimeout(async () => {
        isSearching.value = true;
        try {
            const res = await api.get(`/attendance/search-students?q=${encodeURIComponent(searchQuery.value)}&date=${selectedDate.value}&sessionType=${sessionType.value}`);
            if (res.success) {
                searchSuggestions.value = res.data;
            }
        } catch (e) {
            console.error('Search failed', e);
        } finally {
            isSearching.value = false;
        }
    }, 300); // 300ms debounce
};

const selectSuggestion = (suggestion: any) => {
    searchQuery.value = suggestion.full_name;
    showSuggestions.value = false;
    
    // If student not in current list, we might want to add them or just highlight
    // Since we're filtering locally, if they aren't in `students`, they won't show up.
    // Let's ensure they are in the list.
    const exists = students.value.find(s => s.id === suggestion.id);
    if (!exists) {
        students.value.push({
            id: suggestion.id,
            first_name: suggestion.first_name,
            last_name: suggestion.last_name,
            player_role: suggestion.player_role,
            photo_url: suggestion.photo_url
        });
    }
    
    // Update attendance map if status was returned
    if (suggestion.attendance_status) {
        attendanceMap.value[suggestion.id] = {
            ...attendanceMap.value[suggestion.id],
            status: suggestion.attendance_status,
            id: suggestion.attendance_id
        };
    }
};
const showEditModal = ref(false);
const editingStudent = ref<any>(null);
const editingRecord = ref({
    status: 'PRESENT',
    checkInTime: '',
    checkOutTime: '',
    remarks: ''
});

// Helper to get initials
const getInitials = (s: any) => `${s.first_name?.[0] || ''}${s.last_name?.[0] || ''}`;

// Stats computation
const stats = computed(() => {
    const counts = { present: 0, absent: 0, late: 0, excused: 0 };
    Object.values(attendanceMap.value).forEach((record: any) => {
        if (record.status === 'PRESENT') counts.present++;
        else if (record.status === 'ABSENT') counts.absent++;
        else if (record.status === 'LATE') counts.late++;
        else if (record.status === 'EXCUSED') counts.excused++;
    });
    return counts;
});

// Filter logic
const filteredStudents = computed(() => {
    return students.value.filter(s => {
        const matchesSearch = (s.first_name + ' ' + s.last_name).toLowerCase().includes(searchQuery.value.toLowerCase());
        const status = attendanceMap.value[s.id]?.status;
        const matchesStatus = filterStatus.value === 'ALL' || status === filterStatus.value || (filterStatus.value === 'ABSENT' && !status); // Treat undefined as potentially absent if desired, or just strictly match
        
        // Refined status matching: if filter is specific, match strictly. If undefined, it's not "marked" yet.
        if (filterStatus.value !== 'ALL') {
             if (!status) return false; // Hide unmarked if filtering by specific status
             return status === filterStatus.value && matchesSearch;
        }
        
        return matchesSearch;
    });
});

const getStatus = (studentId: string) => attendanceMap.value[studentId]?.status;

const getStatusColor = (status: string) => {
    switch (status) {
        case 'PRESENT': return 'bg-green-100 text-green-800 border-green-200 ring-2 ring-green-500';
        case 'ABSENT': return 'bg-red-100 text-red-800 border-red-200 ring-2 ring-red-500';
        case 'LATE': return 'bg-yellow-100 text-yellow-800 border-yellow-200 ring-2 ring-yellow-500';
        case 'EXCUSED': return 'bg-blue-100 text-blue-800 border-blue-200 ring-2 ring-blue-500';
        default: return '';
    }
};

const formatTime = (isoString: string) => {
    if (!isoString) return '';
    return format(new Date(isoString), 'HH:mm');
};

const updateStatus = (studentId: string, status: string) => {
    if (!attendanceMap.value[studentId]) {
        attendanceMap.value[studentId] = {};
    }
    attendanceMap.value[studentId].status = status;
    // Mark as dirty or auto-save could be implemented here
};

const markAll = (status: string) => {
    // Only mark visible/filtered students? Or all students? Usually all.
    // Let's mark all currently filtered students to be safe/useful
    filteredStudents.value.forEach(s => {
        if (!attendanceMap.value[s.id]) attendanceMap.value[s.id] = {};
        attendanceMap.value[s.id].status = status;
    });
};

const fetchAttendance = async () => {
    loading.value = true;
    try {
        const studentsRes = await api.get('/students?limit=1000'); // Ensure we get all active students
        if (studentsRes.success) {
            students.value = studentsRes.data;
        }

        const attRes = await api.get(`/attendance?dateFrom=${selectedDate.value}&dateTo=${selectedDate.value}&sessionType=${sessionType.value}`);
        
        attendanceMap.value = {};
        if (attRes.success) {
            attRes.data.forEach((record: any) => {
                attendanceMap.value[record.student_id] = record;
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
        // Only save records that have a status
        const updates = Object.entries(attendanceMap.value)
            .filter(([_, record]) => record.status)
            .map(([studentId, record]) => {
                return api.post('/attendance', {
                    studentId,
                    date: selectedDate.value,
                    sessionType: sessionType.value,
                    status: record.status,
                    remarks: record.remarks,
                    checkInTime: record.check_in_time, // Note: backend expects camelCase if we send raw, but we are using api wrapper. Let's ensure payload matches controller
                });
            });
            
        await Promise.all(updates);
        // Refresh to get clean state
        await fetchAttendance();
        alert('Attendance saved successfully');
    } catch (e) {
        console.error('Failed to save', e);
        alert('Failed to save attendance');
    } finally {
        isSaving.value = false;
    }
};

const editRecord = (student: any) => {
    editingStudent.value = student;
    const record = attendanceMap.value[student.id] || {};
    
    // Parse times for input[type="time"]
    const getTimeVal = (dateStr: string) => dateStr ? format(new Date(dateStr), 'HH:mm') : '';

    editingRecord.value = {
        status: record.status || 'PRESENT',
        checkInTime: getTimeVal(record.check_in_time),
        checkOutTime: getTimeVal(record.check_out_time),
        remarks: record.remarks || ''
    };
    showEditModal.value = true;
};

const saveIndividualRecord = async () => {
    if (!editingStudent.value) return;
    
    // Construct Date objects for times
    const baseDate = selectedDate.value;
    const getFullDate = (timeStr: string) => timeStr ? `${baseDate}T${timeStr}:00` : undefined;

    const payload = {
        studentId: editingStudent.value.id,
        date: selectedDate.value,
        sessionType: sessionType.value,
        status: editingRecord.value.status,
        remarks: editingRecord.value.remarks,
        checkInTime: getFullDate(editingRecord.value.checkInTime),
        checkOutTime: getFullDate(editingRecord.value.checkOutTime)
    };

    try {
        await api.post('/attendance', payload);
        // Update local state immediately
        attendanceMap.value[editingStudent.value.id] = {
            ...attendanceMap.value[editingStudent.value.id],
            status: payload.status,
            remarks: payload.remarks,
            check_in_time: payload.checkInTime,
            check_out_time: payload.checkOutTime
        };
        showEditModal.value = false;
    } catch (e) {
        alert('Failed to save record');
    }
};

const exportCSV = () => {
    const data = students.value.map(s => {
        const record = attendanceMap.value[s.id] || {};
        return {
            'Student Name': `${s.first_name} ${s.last_name}`,
            'Category': s.player_role || '-',
            'Date': selectedDate.value,
            'Session Type': sessionType.value,
            'Status': record.status || 'NOT MARKED',
            'Check In': record.check_in_time ? format(new Date(record.check_in_time), 'HH:mm') : '-',
            'Check Out': record.check_out_time ? format(new Date(record.check_out_time), 'HH:mm') : '-',
            'Remarks': record.remarks || ''
        };
    });

    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `attendance_${selectedDate.value}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

const exportPDF = async () => {
    // We target the table for export
    const element = document.querySelector('table');
    if (!element) return;
    
    try {
        const canvas = await html2canvas(element as HTMLElement);
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        pdf.setFontSize(16);
        pdf.text(`Attendance Report - ${selectedDate.value} (${sessionType.value})`, 10, 15);
        
        // Handle pagination if table is long (simplified: just one page scale to fit or multiple pages)
        // For simplicity, we just put the image. For proper pagination, we'd need more complex logic or jspdf-autotable.
        // Given current deps, this is a good "visual" export.
        
        pdf.addImage(imgData, 'PNG', 0, 25, pdfWidth, pdfHeight);
        pdf.save(`attendance_${selectedDate.value}.pdf`);
    } catch (e) {
        console.error('PDF export failed', e);
        alert('Failed to export PDF');
    }
};

watch([selectedDate, sessionType], () => {
    fetchAttendance();
});

onMounted(() => {
    fetchAttendance();
});
</script>
