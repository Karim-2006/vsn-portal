<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black text-vcawarm-900 dark:text-white tracking-tight">Student Management</h1>
        <p class="text-vcawarm-500 dark:text-vcawarm-400 mt-2 font-medium">
          Manage, track, and import student athletes in your portal.
        </p>
      </div>
      <div class="flex items-center space-x-3">
        <Button variant="secondary" @click="showImportModal = true">
          <template #icon-left><Upload class="w-4 h-4" /></template>
          Import Batch
        </Button>
        <Button variant="primary" @click="openCreateModal">
          <template #icon-left><UserPlus class="w-4 h-4" /></template>
          Add Student
        </Button>
      </div>
    </div>

    <!-- Filters & Search -->
    <Card class="border-none shadow-md">
      <div class="flex flex-col md:flex-row md:items-center gap-4">
         <div class="flex-1 relative group">
            <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-vcawarm-400 group-focus-within:text-brand-orange transition-colors">
              <Search class="h-4 w-4" />
            </div>
            <input 
               v-model="searchQuery" 
               @input="handleSearch"
               type="text" 
               placeholder="Search by name, email, or role..." 
               aria-label="Search students"
               class="w-full pl-10 pr-4 py-2.5 bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl focus:ring-2 focus:ring-brand-yellow/30 focus:border-brand-yellow outline-none transition-all duration-300 text-sm"
            />
         </div>
         <div class="flex items-center space-x-2">
           <select aria-label="Filter by role" class="bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2.5 text-sm font-bold text-vcawarm-600 focus:ring-2 focus:ring-brand-yellow/30 outline-none transition-all cursor-pointer">
             <option>All Roles</option>
             <option>Batsman</option>
             <option>Bowler</option>
             <option>All-Rounder</option>
           </select>
           <select aria-label="Filter by status" class="bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2.5 text-sm font-bold text-vcawarm-600 focus:ring-2 focus:ring-brand-yellow/30 outline-none transition-all cursor-pointer">
             <option>All Status</option>
             <option>Active</option>
             <option>Inactive</option>
           </select>
         </div>
      </div>
    </Card>

    <!-- Student List -->
    <div class="relative">
      <div v-if="loading" class="flex flex-col items-center justify-center py-20 bg-white/50 dark:bg-vcawarm-900/50 backdrop-blur-sm rounded-2xl border border-vcawarm-200 dark:border-vcawarm-800">
         <div class="relative">
           <div class="h-12 w-12 rounded-full border-4 border-vcawarm-100 dark:border-vcawarm-800 border-t-brand-orange animate-spin"></div>
           <div class="absolute inset-0 flex items-center justify-center">
             <div class="h-2 w-2 rounded-full bg-brand-yellow animate-ping"></div>
           </div>
         </div>
         <p class="mt-4 text-sm font-black text-vcawarm-500 uppercase tracking-widest">Syncing Records...</p>
      </div>
      
      <div v-else>
        <Table :columns="studentColumns" :data="students">
          <template #name="{ item }">
            <div class="flex items-center">
              <div class="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-yellow/20 to-brand-orange/20 flex items-center justify-center text-brand-orange font-black shadow-sm border border-brand-yellow/30">
                {{ item.first_name?.[0] || '?' }}{{ item.last_name?.[0] || '' }}
              </div>
              <div class="ml-4">
                <div class="text-sm font-black text-vcawarm-900 dark:text-white leading-tight">{{ item.first_name }} {{ item.last_name }}</div>
                <div class="text-[11px] font-bold text-vcawarm-400 mt-0.5">{{ item.user?.email || item.email }}</div>
              </div>
            </div>
          </template>
          
          <template #role="{ item }">
            <div class="flex flex-col">
              <span class="text-sm font-bold text-vcawarm-700 dark:text-vcawarm-200">{{ item.player_role || 'Not Assigned' }}</span>
              <span class="text-[10px] font-black text-vcawarm-400 uppercase tracking-tighter">{{ item.batting_style || '-' }}</span>
            </div>
          </template>

          <template #status="{ item }">
            <span :class="[
              item.is_active 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800' 
                : 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800',
              'px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border shadow-sm'
            ]">
              {{ item.is_active ? 'Active' : 'Inactive' }}
            </span>
          </template>

          <template #contact="{ item }">
            <div class="text-xs space-y-0.5">
              <div class="font-bold text-vcawarm-700 dark:text-vcawarm-300">{{ item.guardian_name }}</div>
              <div class="font-medium text-vcawarm-400 flex items-center">
                <Phone class="h-3 w-3 mr-1 opacity-50" />
                {{ item.guardian_phone }}
              </div>
            </div>
          </template>

          <template #actions="{ item }">
            <div class="flex items-center space-x-1">
              <button @click="editStudent(item)" class="p-2 text-vcawarm-400 hover:text-brand-orange hover:bg-vcawarm-100 dark:hover:bg-vcawarm-800 rounded-lg transition-all" title="Edit Profile">
                <Edit2 class="h-4 w-4" />
              </button>
              <button @click="deleteStudent(item.id)" class="p-2 text-vcawarm-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all" title="Delete Student">
                <Trash2 class="h-4 w-4" />
              </button>
            </div>
          </template>
        </Table>
      </div>
      
      <!-- Pagination -->
      <div v-if="pagination.totalPages > 1" class="mt-8 flex items-center justify-between bg-white dark:bg-vcawarm-900 px-6 py-4 rounded-2xl border border-vcawarm-200/60 dark:border-vcawarm-800 shadow-sm">
         <div class="flex-1 flex justify-between sm:hidden">
            <Button variant="secondary" size="sm" @click="changePage(pagination.page - 1)" :disabled="pagination.page === 1">Previous</Button>
            <Button variant="secondary" size="sm" @click="changePage(pagination.page + 1)" :disabled="pagination.page === pagination.totalPages">Next</Button>
         </div>
         <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
               <p class="text-xs font-bold text-vcawarm-500 uppercase tracking-widest">
                  Showing <span class="text-vcawarm-900 dark:text-white">{{ (pagination.page - 1) * pagination.limit + 1 }}</span> - <span class="text-vcawarm-900 dark:text-white">{{ Math.min(pagination.page * pagination.limit, pagination.total) }}</span> of <span class="text-vcawarm-900 dark:text-white">{{ pagination.total }}</span> athletes
               </p>
            </div>
            <div class="flex items-center space-x-2">
               <Button 
                 variant="secondary" 
                 size="sm" 
                 @click="changePage(pagination.page - 1)" 
                 :disabled="pagination.page === 1"
                 aria-label="Previous page"
                 class="px-2!"
               >
                 <ChevronLeft class="h-4 w-4" />
               </Button>
               <div class="flex items-center space-x-1">
                 <button 
                   v-for="p in pagination.totalPages" 
                   :key="p" 
                   @click="changePage(p)"
                   :aria-label="'Go to page ' + p"
                   :aria-current="p === pagination.page ? 'page' : undefined"
                   :class="[
                     p === pagination.page 
                       ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20' 
                       : 'bg-vcawarm-50 dark:bg-vcawarm-800 text-vcawarm-600 dark:text-vcawarm-400 hover:bg-vcawarm-100',
                     'h-8 w-8 rounded-lg text-xs font-black transition-all'
                   ]"
                 >
                   {{ p }}
                 </button>
               </div>
               <Button 
                 variant="secondary" 
                 size="sm" 
                 @click="changePage(pagination.page + 1)" 
                 :disabled="pagination.page === pagination.totalPages"
                 aria-label="Next page"
                 class="px-2!"
               >
                 <ChevronRight class="h-4 w-4" />
               </Button>
            </div>
         </div>
      </div>
    </div>

    <!-- Import Modal -->
    <Modal :show="showImportModal" @close="closeImportModal" title="Import Students Batch" size="lg">
      <div class="p-6">
        <div v-if="importStep === 'UPLOAD'" class="space-y-6">
          <div 
            @click="triggerFileInput"
            class="border-2 border-dashed border-vcawarm-200 dark:border-vcawarm-800 rounded-2xl p-12 text-center hover:border-brand-yellow hover:bg-brand-yellow/5 transition-all cursor-pointer group"
          >
            <input type="file" ref="fileInput" class="hidden" accept=".csv" @change="handleFileUpload" />
            <div class="bg-vcawarm-50 dark:bg-vcawarm-800 h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Upload class="h-8 w-8 text-brand-orange" />
            </div>
            <h3 class="text-lg font-black text-vcawarm-900 dark:text-white">Drop your CSV here</h3>
            <p class="text-vcawarm-500 dark:text-vcawarm-400 text-sm mt-1">or click to browse from your computer</p>
          </div>
          
          <div class="bg-brand-yellow/10 border border-brand-yellow/20 rounded-xl p-4 flex items-start">
            <Filter class="h-5 w-5 text-brand-orange mr-3 shrink-0 mt-0.5" />
            <div>
              <p class="text-sm font-bold text-vcawarm-900 dark:text-white">Requirements</p>
              <p class="text-xs text-vcawarm-600 dark:text-vcawarm-400 mt-1 leading-relaxed">
                Ensure your CSV has headers for First Name, Last Name, and Email. Date of Birth and Guardian info are optional but recommended.
              </p>
              <button @click="downloadTemplate" class="text-xs font-black text-brand-orange hover:text-brand-accent mt-2 uppercase tracking-wider">Download Template</button>
            </div>
          </div>
        </div>

        <div v-if="importStep === 'MAP'" class="space-y-4">
          <p class="text-sm font-bold text-vcawarm-700 dark:text-vcawarm-300 mb-4">Map your CSV columns to portal fields:</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="(field, key) in requiredFields" :key="key" class="space-y-1.5">
              <label class="text-[11px] font-black text-vcawarm-500 uppercase tracking-wider flex items-center">
                {{ field.label }}
                <span v-if="field.required" class="text-red-500 ml-1">*</span>
              </label>
              <select 
                v-model="columnMapping[key]"
                class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-brand-yellow/30 outline-none"
              >
                <option value="">Select Column...</option>
                <option v-for="header in csvHeaders" :key="header" :value="header">{{ header }}</option>
              </select>
            </div>
          </div>
        </div>

        <div v-if="importStep === 'PREVIEW'" class="space-y-4">
          <p class="text-sm font-bold text-vcawarm-700 dark:text-vcawarm-300 mb-2">Preview (First 5 records):</p>
          <div class="overflow-x-auto rounded-xl border border-vcawarm-200 dark:border-vcawarm-800">
            <table class="w-full text-left text-xs">
              <thead class="bg-vcawarm-50 dark:bg-vcawarm-800">
                <tr>
                  <th v-for="(field, key) in requiredFields" :key="key" class="px-4 py-3 font-black text-vcawarm-500 uppercase tracking-tighter">
                    {{ field.label }}
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-vcawarm-100 dark:divide-vcawarm-800">
                <tr v-for="(row, i) in previewData" :key="i" class="bg-white dark:bg-vcawarm-900">
                  <td v-for="(field, key) in requiredFields" :key="key" class="px-4 py-3 text-vcawarm-700 dark:text-vcawarm-300">
                    {{ row[key] || '-' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="importStep === 'RESULTS'" class="text-center py-6">
          <div class="h-20 w-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarCheck class="h-10 w-10 text-emerald-600" />
          </div>
          <h2 class="text-2xl font-black text-vcawarm-900 dark:text-white">Import Complete!</h2>
          <div class="mt-6 grid grid-cols-2 gap-4">
            <div class="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-800">
              <p class="text-2xl font-black text-emerald-700 dark:text-emerald-400">{{ importResults.success }}</p>
              <p class="text-[10px] font-black text-emerald-600/70 uppercase tracking-widest mt-1">Success</p>
            </div>
            <div class="bg-rose-50 dark:bg-rose-900/20 p-4 rounded-2xl border border-rose-100 dark:border-rose-800">
              <p class="text-2xl font-black text-rose-700 dark:text-rose-400">{{ importResults.failed }}</p>
              <p class="text-[10px] font-black text-rose-600/70 uppercase tracking-widest mt-1">Failed</p>
            </div>
          </div>
          
          <div v-if="importResults.errors.length > 0" class="mt-6 text-left bg-vcawarm-50 dark:bg-vcawarm-800/50 p-4 rounded-2xl max-h-40 overflow-y-auto border border-vcawarm-200 dark:border-vcawarm-700">
            <p class="text-xs font-black text-vcawarm-900 dark:text-white mb-2 uppercase tracking-wider">Errors Log:</p>
            <ul class="space-y-1.5">
              <li v-for="(err, i) in importResults.errors" :key="i" class="text-[11px] text-rose-600 dark:text-rose-400 flex items-start">
                <span class="mr-2 mt-1 h-1 w-1 rounded-full bg-rose-500 shrink-0"></span>
                {{ err }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <template #footer>
        <div class="flex justify-end space-x-3 p-4 bg-vcawarm-50/50 dark:bg-vcawarm-900/50 rounded-b-2xl">
          <Button variant="ghost" @click="closeImportModal" :disabled="importing">
            {{ importStep === 'RESULTS' ? 'Close' : 'Cancel' }}
          </Button>
          
          <Button v-if="importStep === 'MAP'" variant="primary" @click="processMapping" :disabled="!isMappingValid">
            Next: Preview
          </Button>
          
          <Button v-if="importStep === 'PREVIEW'" variant="primary" @click="uploadImportData" :disabled="importing">
            <template #icon-left><span v-if="importing" class="h-4 w-4 border-2 border-white/30 border-t-white animate-spin rounded-full mr-2"></span></template>
            {{ importing ? 'Importing...' : 'Confirm Import' }}
          </Button>
        </div>
      </template>
    </Modal>

    <!-- Create/Edit Modal -->
    <Modal :show="showModal" @close="closeModal" :title="isEditing ? 'Edit Student' : 'Add New Student'" size="xl">
      <div class="p-6">
        <form @submit.prevent="saveStudent" class="space-y-6">
          <div v-if="error" class="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm font-bold animate-shake">
            {{ error }}
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <h3 class="text-sm font-black text-vcawarm-900 dark:text-white uppercase tracking-wider border-b border-vcawarm-100 dark:border-vcawarm-800 pb-2">Personal Info</h3>
              <div class="grid grid-cols-2 gap-4">
                <FormInput id="first_name" v-model="form.first_name" label="First Name" required placeholder="John" autocomplete="given-name" />
                <FormInput id="last_name" v-model="form.last_name" label="Last Name" required placeholder="Doe" autocomplete="family-name" />
              </div>
              <FormInput id="email" v-model="form.email" label="Email Address" type="email" required placeholder="john.doe@example.com" autocomplete="email" />
              <FormInput id="dob" v-model="form.date_of_birth" label="Date of Birth" type="date" required />
              <div class="space-y-1.5">
                <label class="text-[11px] font-black text-vcawarm-500 uppercase tracking-wider">Player Position</label>
                <select v-model="form.player_role" class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-brand-yellow/30 outline-none">
                  <option>Batsman</option>
                  <option>Bowler</option>
                  <option>All Rounder</option>
                  <option>Wicket Keeper</option>
                </select>
              </div>
            </div>
            
            <div class="space-y-4">
              <h3 class="text-sm font-black text-vcawarm-900 dark:text-white uppercase tracking-wider border-b border-vcawarm-100 dark:border-vcawarm-800 pb-2">Guardian & Support</h3>
              <FormInput id="guardian_name" v-model="form.guardian_name" label="Guardian Name" required placeholder="Jane Doe" autocomplete="name" />
              <FormInput id="guardian_phone" v-model="form.guardian_phone" label="Guardian Phone" required placeholder="+1 (555) 000-0000" autocomplete="tel" />
              <div class="space-y-1.5">
                <label class="text-[11px] font-black text-vcawarm-500 uppercase tracking-wider">Medical Information</label>
                <textarea 
                  v-model="form.medical_info" 
                  rows="4" 
                  class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand-yellow/30 outline-none resize-none"
                  placeholder="Allergies, previous injuries, or special requirements..."
                ></textarea>
              </div>
            </div>
          </div>
        </form>
      </div>
      <template #footer>
        <div class="flex justify-end space-x-3 p-4 bg-vcawarm-50/50 dark:bg-vcawarm-900/50 rounded-b-2xl">
          <Button variant="ghost" @click="closeModal" :disabled="saving">Cancel</Button>
          <Button variant="primary" @click="saveStudent" :disabled="saving">
            <template #icon-left><span v-if="saving" class="h-4 w-4 border-2 border-white/30 border-t-white animate-spin rounded-full mr-2"></span></template>
            {{ saving ? 'Saving...' : (isEditing ? 'Update Student' : 'Add Student') }}
          </Button>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { 
  Search, 
  Upload, 
  UserPlus, 
  Phone, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  CalendarCheck
} from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import Card from '@/components/ui/Card.vue';
import Table from '@/components/ui/Table.vue';
import Modal from '@/components/ui/Modal.vue';
import FormInput from '@/components/ui/FormInput.vue';
import { useApi } from '@/composables/useApi';
import Papa from 'papaparse';

const api = useApi();
const loading = ref(true);
const students = ref<any[]>([]);
const searchQuery = ref('');
const showModal = ref(false);
const showImportModal = ref(false);
const isEditing = ref(false);
const saving = ref(false);
const error = ref('');
const currentStudentId = ref<string | null>(null);
let searchTimeout: any = null;

const pagination = ref({
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0
});

const form = ref({
  first_name: '',
  last_name: '',
  email: '',
  date_of_birth: '',
  guardian_name: '',
  guardian_phone: '',
  player_role: 'All Rounder',
  batting_style: '',
  bowling_style: '',
  medical_info: '',
  is_active: true
});

const studentColumns = [
  { key: 'name', label: 'Athlete' },
  { key: 'role', label: 'Position / Style' },
  { key: 'status', label: 'Sync Status' },
  { key: 'contact', label: 'Guardian Info' }
];

// Import State
const importStep = ref<'UPLOAD' | 'MAP' | 'PREVIEW' | 'RESULTS'>('UPLOAD');
const fileInput = ref<HTMLInputElement | null>(null);
const importError = ref('');
const csvHeaders = ref<string[]>([]);
const rawCsvData = ref<any[]>([]);
const columnMapping = ref<Record<string, string>>({});
const importData = ref<any[]>([]);
const importing = ref(false);
const importResults = ref({ success: 0, failed: 0, errors: [] as string[], imported: [] as any[] });

const requiredFields: Record<string, any> = {
   firstName: { label: 'First Name', required: true },
   lastName: { label: 'Last Name', required: true },
   email: { label: 'Email', required: true },
   dateOfBirth: { label: 'Date of Birth', required: false },
   guardianName: { label: 'Guardian Name', required: false },
   guardianPhone: { label: 'Guardian Phone', required: false },
   role: { label: 'Player Role', required: false }
};

const isMappingValid = computed(() => {
   return columnMapping.value.firstName && columnMapping.value.lastName && columnMapping.value.email;
});

const previewData = computed(() => importData.value.slice(0, 5));

const fetchStudents = async () => {
  loading.value = true;
  try {
    const queryParams = new URLSearchParams({
        page: pagination.value.page.toString(),
        limit: pagination.value.limit.toString(),
        search: searchQuery.value
    });
    
    const res = await api.get(`/students?${queryParams.toString()}`);
    if (res.success) {
      students.value = res.data;
      pagination.value = res.pagination;
    }
  } catch (e) {
    console.error('Failed to fetch students', e);
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
    if (searchTimeout) clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        pagination.value.page = 1;
        fetchStudents();
    }, 300);
};

const changePage = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.value.totalPages) {
        pagination.value.page = newPage;
        fetchStudents();
    }
};

const openCreateModal = () => {
  isEditing.value = false;
  currentStudentId.value = null;
  form.value = {
    first_name: '',
    last_name: '',
    email: '',
    date_of_birth: '',
    guardian_name: '',
    guardian_phone: '',
    player_role: 'All Rounder',
    batting_style: '',
    bowling_style: '',
    medical_info: '',
    is_active: true
  };
  error.value = '';
  showModal.value = true;
};

const editStudent = (student: any) => {
  isEditing.value = true;
  currentStudentId.value = student.id;
  form.value = {
    first_name: student.first_name,
    last_name: student.last_name,
    email: student.user?.email || student.email || '',
    date_of_birth: student.date_of_birth ? new Date(student.date_of_birth).toISOString().split('T')[0] : '',
    guardian_name: student.guardian_name,
    guardian_phone: student.guardian_phone,
    player_role: student.player_role,
    batting_style: student.batting_style || '',
    bowling_style: student.bowling_style || '',
    medical_info: student.medical_info || '',
    is_active: student.is_active
  };
  error.value = '';
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  error.value = '';
};

const saveStudent = async () => {
  saving.value = true;
  error.value = '';
  
  try {
    if (isEditing.value) {
        const res = await api.put(`/students/${currentStudentId.value}`, form.value);
        if (res.success) {
           closeModal();
           fetchStudents();
        } else {
           error.value = res.error || 'Failed to update student';
        }
    } else {
        const res = await api.post('/students', form.value);
        if (res.success) {
           closeModal();
           fetchStudents();
        } else {
           error.value = res.error || 'Failed to create student';
        }
    }
  } catch (e: any) {
    error.value = e.message || 'An unexpected error occurred';
  } finally {
    saving.value = false;
  }
};

const deleteStudent = async (id: string) => {
  if (!confirm('Are you sure you want to delete this student? This will remove all their records and cannot be undone.')) return;
  
  try {
    const res = await api.delete(`/students/${id}`);
    if (res.success) {
      fetchStudents();
    } else {
      alert('Failed to delete student: ' + res.error);
    }
  } catch (e) {
    console.error('Delete failed', e);
    alert('An error occurred while deleting');
  }
};

// Import Methods
const triggerFileInput = () => {
    fileInput.value?.click();
 };

 const downloadTemplate = () => {
    const headers = ['First Name', 'Last Name', 'Email', 'Date of Birth', 'Guardian Name', 'Guardian Phone', 'Role'];
    const sample = ['John', 'Doe', 'john.doe@example.com', '2005-01-01', 'Jane Doe', '1234567890', 'Batsman'];
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), sample.join(',')].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "students_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
 };
 
 const handleFileUpload = (event: Event) => {
   const file = (event.target as HTMLInputElement).files?.[0];
   if (!file) return;
   
   Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
         if (results.errors.length && !results.data.length) {
            importError.value = 'Failed to parse CSV file.';
            return;
         }
         
         csvHeaders.value = results.meta.fields || [];
         rawCsvData.value = results.data;
         
         // Auto-map headers
         autoMapHeaders();
         
         importStep.value = 'MAP';
      },
      error: (err) => {
         importError.value = 'Error parsing CSV: ' + err.message;
      }
   });
};

const autoMapHeaders = () => {
   const lowerHeaders = csvHeaders.value.map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
   
   const findMatch = (key: string, variations: string[]) => {
      for (const v of variations) {
         const index = lowerHeaders.indexOf(v.toLowerCase().replace(/[^a-z0-9]/g, ''));
         if (index !== -1) return csvHeaders.value[index];
      }
      return '';
   };
   
   columnMapping.value = {
      firstName: findMatch('firstName', ['firstname', 'first name', 'fname', 'name']),
      lastName: findMatch('lastName', ['lastname', 'last name', 'lname', 'surname']),
      email: findMatch('email', ['email', 'emailaddress', 'e-mail']),
      dateOfBirth: findMatch('dateOfBirth', ['dateofbirth', 'dob', 'birthdate', 'birth date']),
      guardianName: findMatch('guardianName', ['guardianname', 'guardian name', 'parent', 'father', 'mother']),
      guardianPhone: findMatch('guardianPhone', ['guardianphone', 'guardian phone', 'phone', 'mobile', 'contact']),
      role: findMatch('role', ['role', 'playerrole', 'position'])
   };
};

const processMapping = () => {
   importData.value = rawCsvData.value.map(row => {
      const mappedRow: any = {};
      for (const [key, header] of Object.entries(columnMapping.value)) {
         if (header) {
            mappedRow[key] = row[header];
         }
      }
      return mappedRow;
   });
   importStep.value = 'PREVIEW';
};

const uploadImportData = async () => {
   importing.value = true;
   try {
      const payload = importData.value.map(row => ({
         firstName: row.firstName,
         lastName: row.lastName,
         email: row.email,
         dateOfBirth: row.dateOfBirth,
         guardianName: row.guardianName,
         guardianPhone: row.guardianPhone,
         role: row.role
      }));
      
      const res = await api.post('/students/import', { students: payload });
      if (res.success) {
         importResults.value = res.data;
         importStep.value = 'RESULTS';
         fetchStudents();
      } else {
         alert('Import failed: ' + res.error);
      }
   } catch (e: any) {
      alert('Error during import: ' + e.message);
   } finally {
      importing.value = false;
   }
};

const closeImportModal = () => {
   showImportModal.value = false;
   setTimeout(() => {
      importStep.value = 'UPLOAD';
      fileInput.value = null;
      importError.value = '';
      csvHeaders.value = [];
      rawCsvData.value = [];
      columnMapping.value = {};
      importData.value = [];
      importResults.value = { success: 0, failed: 0, errors: [], imported: [] };
   }, 300);
};

onMounted(fetchStudents);
</script>