
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-gray-900">Announcements</h1>
      <button 
        @click="showCreateModal = true"
        class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
      >
        New Announcement
      </button>
    </div>

    <!-- Announcements List -->
    <div class="bg-white shadow overflow-hidden sm:rounded-md">
      <ul role="list" class="divide-y divide-gray-200">
        <li v-for="item in announcements" :key="item.id">
          <div class="px-4 py-4 sm:px-6">
            <div class="flex items-center justify-between">
              <p class="text-sm font-medium text-indigo-600 truncate">{{ item.title }}</p>
              <div class="ml-2 flex-shrink-0 flex">
                <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                  {{ item.priority }}
                </p>
              </div>
            </div>
            <div class="mt-2 sm:flex sm:justify-between">
              <div class="sm:flex">
                <p class="flex items-center text-sm text-gray-500">
                  {{ item.content }}
                </p>
              </div>
              <div class="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                <p>
                  Posted on {{ formatDate(item.created_at) }}
                </p>
                <button @click="deleteAnnouncement(item.id)" class="ml-4 text-red-600 hover:text-red-900">Delete</button>
              </div>
            </div>
          </div>
        </li>
        <li v-if="announcements.length === 0" class="px-4 py-4 text-center text-gray-500">
            No announcements found.
        </li>
      </ul>
    </div>

    <!-- Create Modal -->
    <div v-if="showCreateModal" class="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" @click="showCreateModal = false"></div>

        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div class="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
          <div>
            <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">Create Announcement</h3>
            <div class="mt-4 space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Title</label>
                    <input v-model="form.title" type="text" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Content</label>
                    <textarea v-model="form.content" rows="3" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Priority</label>
                    <select v-model="form.priority" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                        <option value="URGENT">Urgent</option>
                    </select>
                </div>
                 <div>
                    <label class="block text-sm font-medium text-gray-700">Target Audience</label>
                    <select v-model="form.target_audience" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        <option value="ALL">All</option>
                        <option value="STUDENTS">Students Only</option>
                        <option value="PARENTS">Parents Only</option>
                    </select>
                </div>
            </div>
          </div>
          <div class="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
            <button @click="createAnnouncement" type="button" class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:col-start-2 sm:text-sm">
              Create
            </button>
            <button @click="showCreateModal = false" type="button" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:col-start-1 sm:text-sm">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import { format } from 'date-fns';

const api = useApi();
const showCreateModal = ref(false);
const announcements = ref<any[]>([]);
const form = ref({
    title: '',
    content: '',
    priority: 'MEDIUM',
    target_audience: 'ALL'
});

const formatDate = (date: string) => format(new Date(date), 'MMM d, yyyy h:mm a');

const fetchAnnouncements = async () => {
    const res = await api.get('/announcements');
    if (res.success) {
        announcements.value = res.data;
    }
};

const createAnnouncement = async () => {
    if (!form.value.title || !form.value.content) return;
    
    const res = await api.post('/announcements', form.value);
    if (res.success) {
        showCreateModal.value = false;
        form.value = { title: '', content: '', priority: 'MEDIUM', target_audience: 'ALL' };
        fetchAnnouncements();
    } else {
        alert('Failed to create announcement');
    }
};

const deleteAnnouncement = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    const res = await api.delete(`/announcements/${id}`);
    if (res.success) {
        fetchAnnouncements();
    }
};

onMounted(() => {
    fetchAnnouncements();
});
</script>
