
<template>
  <div class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black text-vcawarm-900 dark:text-white tracking-tight">Announcements</h1>
        <p class="text-vcawarm-500 dark:text-vcawarm-400 mt-2 font-medium">
          Broadcast important updates and alerts to the student community.
        </p>
      </div>
      <Button variant="primary" @click="showCreateModal = true" size="lg" class="shadow-xl shadow-brand-orange/20">
        <template #icon-left><Megaphone class="w-5 h-5" /></template>
        New Broadcast
      </Button>
    </div>

    <!-- Announcements List -->
    <div class="grid grid-cols-1 gap-6">
      <Card v-for="item in announcements" :key="item.id" class="group/ann">
        <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div class="flex-1 space-y-3">
            <div class="flex items-center space-x-3">
              <span :class="[
                getPriorityClass(item.priority),
                'px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest rounded-full border shadow-sm'
              ]">
                {{ item.priority }}
              </span>
              <span class="text-[10px] font-black text-vcawarm-400 uppercase tracking-widest bg-vcawarm-50 dark:bg-vcawarm-800 px-2 py-0.5 rounded border border-vcawarm-100 dark:border-vcawarm-700">
                To: {{ item.target_audience }}
              </span>
            </div>
            <h3 class="text-xl font-black text-vcawarm-900 dark:text-white group-hover/ann:text-brand-orange transition-colors">{{ item.title }}</h3>
            <p class="text-vcawarm-600 dark:text-vcawarm-400 font-medium leading-relaxed">
              {{ item.content }}
            </p>
          </div>
          <div class="flex flex-col items-end justify-between min-h-full">
            <div class="flex items-center space-x-2 opacity-0 group-hover/ann:opacity-100 transition-opacity">
              <button @click="deleteAnnouncement(item.id)" class="p-2 text-vcawarm-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                <Trash2 class="h-5 w-5" />
              </button>
            </div>
            <div class="mt-4 flex items-center text-[11px] font-bold text-vcawarm-400 uppercase tracking-wider">
              <Calendar class="h-3.5 w-3.5 mr-2" />
              Posted {{ formatDate(item.created_at) }}
            </div>
          </div>
        </div>
      </Card>

      <div v-if="announcements.length === 0" class="flex flex-col items-center justify-center py-24 bg-white dark:bg-vcawarm-900 rounded-3xl border-2 border-dashed border-vcawarm-200 dark:border-vcawarm-800">
         <div class="p-6 bg-vcawarm-50 dark:bg-vcawarm-800 rounded-full mb-6">
           <BellOff class="h-16 w-16 text-vcawarm-300" />
         </div>
         <h3 class="text-xl font-black text-vcawarm-900 dark:text-white tracking-tight">Silence in the Air</h3>
         <p class="text-vcawarm-500 mt-2 font-medium">Broadcast your first message to the team.</p>
         <Button variant="outline" class="mt-8" @click="showCreateModal = true">Send Announcement</Button>
      </div>
    </div>

    <!-- Create Modal -->
    <Modal :show="showCreateModal" @close="showCreateModal = false" title="Create Announcement">
      <template #content>
        <div class="p-6">
          <form @submit.prevent="createAnnouncement" class="space-y-6">
              <div class="space-y-2">
                  <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Subject</label>
                  <input v-model="form.title" type="text" placeholder="Announcement Title" class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-brand-yellow/30 outline-none transition-all" required />
              </div>
              <div class="space-y-2">
                  <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Message Content</label>
                  <textarea v-model="form.content" rows="4" placeholder="What's happening?" class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-brand-yellow/30 outline-none resize-none" required></textarea>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                    <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Urgency Level</label>
                    <select v-model="form.priority" class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-brand-yellow/30 outline-none cursor-pointer">
                        <option value="LOW">Normal Info</option>
                        <option value="MEDIUM">Important</option>
                        <option value="HIGH">High Priority</option>
                        <option value="URGENT">Urgent Action Required</option>
                    </select>
                </div>
                 <div class="space-y-2">
                    <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Target Audience</label>
                    <select v-model="form.target_audience" class="w-full bg-vcawarm-50 dark:bg-vcawarm-900 border border-vcawarm-200 dark:border-vcawarm-800 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-brand-yellow/30 outline-none cursor-pointer">
                        <option value="ALL">Everyone</option>
                        <option value="STUDENTS">Athletes Only</option>
                        <option value="PARENTS">Guardians Only</option>
                    </select>
                </div>
              </div>
          </form>
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end space-x-4 p-4 bg-vcawarm-50/50 dark:bg-vcawarm-900/50 rounded-b-2xl">
           <Button variant="ghost" @click="showCreateModal = false" class="font-bold">Discard</Button>
           <Button variant="primary" @click="createAnnouncement" class="min-w-[140px]">
              Publish Now
           </Button>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import { format } from 'date-fns';
import { 
  Megaphone, 
  Trash2, 
  Calendar, 
  BellOff, 
  AlertCircle 
} from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import Card from '@/components/ui/Card.vue';
import Modal from '@/components/ui/Modal.vue';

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

const getPriorityClass = (priority: string) => {
  switch (priority) {
    case 'URGENT': return 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800';
    case 'HIGH': return 'bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800';
    case 'MEDIUM': return 'bg-brand-yellow/10 text-brand-orange border-brand-yellow/30';
    default: return 'bg-vcawarm-50 text-vcawarm-600 border-vcawarm-100';
  }
};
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
