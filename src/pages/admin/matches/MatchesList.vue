<template>
  <div class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black text-vcawarm-900 dark:text-white tracking-tight">Match Center</h1>
        <p class="text-vcawarm-500 dark:text-vcawarm-400 mt-2 font-medium">
          Schedule, manage, and track real-time scores for all cricket matches.
        </p>
      </div>
      <Button variant="primary" @click="openCreateModal" size="lg" class="shadow-xl shadow-brand-orange/20">
        <template #icon-left><Plus class="w-5 h-5" /></template>
        New Match
      </Button>
    </div>

    <!-- Match Grid -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
       <div v-for="i in 6" :key="i" class="h-64 bg-vcawarm-100 dark:bg-vcawarm-800 rounded-2xl animate-pulse"></div>
    </div>
    
    <div v-else-if="matches.length === 0" class="flex flex-col items-center justify-center py-24 bg-white dark:bg-vcawarm-900 rounded-3xl border-2 border-dashed border-vcawarm-200 dark:border-vcawarm-800">
       <div class="p-6 bg-vcawarm-50 dark:bg-vcawarm-800 rounded-full mb-6">
         <Trophy class="h-16 w-16 text-vcawarm-300" />
       </div>
       <h3 class="text-xl font-black text-vcawarm-900 dark:text-white tracking-tight">No Matches Scheduled</h3>
       <p class="text-vcawarm-500 mt-2 font-medium">Get started by creating your first tournament match.</p>
       <Button variant="outline" class="mt-8" @click="openCreateModal">Create First Match</Button>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      <Card v-for="match in matches" :key="match.id" class="flex flex-col h-full group/card overflow-hidden">
        <template #header>
          <div class="flex items-center justify-between w-full">
            <span :class="[
              getStatusColor(match.status),
              'px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border shadow-sm'
            ]">
              {{ match.status }}
            </span>
            <div class="flex space-x-1 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
              <button @click.stop="editMatch(match)" class="p-2 text-vcawarm-400 hover:text-brand-orange hover:bg-vcawarm-100 dark:hover:bg-vcawarm-800 rounded-lg transition-all">
                <Edit2 class="h-4 w-4" />
              </button>
              <button @click.stop="deleteMatch(match.id)" class="p-2 text-vcawarm-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                <Trash2 class="h-4 w-4" />
              </button>
            </div>
          </div>
        </template>

        <div class="flex flex-col items-center text-center py-4">
          <div class="flex items-center justify-center w-full space-x-4 mb-6">
            <div class="flex flex-col items-center flex-1">
              <div class="h-16 w-16 rounded-2xl bg-gradient-to-br from-vcawarm-50 to-vcawarm-100 dark:from-vcawarm-800 dark:to-vcawarm-700 flex items-center justify-center text-xl font-black text-vcawarm-900 dark:text-white shadow-sm mb-3 border border-vcawarm-200 dark:border-vcawarm-600">
                {{ match.home_team_name[0] }}
              </div>
              <p class="text-sm font-black text-vcawarm-900 dark:text-white truncate w-full">{{ match.home_team_name }}</p>
            </div>
            
            <div class="flex flex-col items-center px-4">
              <span class="text-xs font-black text-brand-orange uppercase tracking-widest mb-1 italic">VS</span>
              <div class="h-px w-8 bg-vcawarm-200 dark:bg-vcawarm-700"></div>
            </div>

            <div class="flex flex-col items-center flex-1">
              <div class="h-16 w-16 rounded-2xl bg-gradient-to-br from-vcawarm-50 to-vcawarm-100 dark:from-vcawarm-800 dark:to-vcawarm-700 flex items-center justify-center text-xl font-black text-vcawarm-900 dark:text-white shadow-sm mb-3 border border-vcawarm-200 dark:border-vcawarm-600">
                {{ match.away_team_name[0] }}
              </div>
              <p class="text-sm font-black text-vcawarm-900 dark:text-white truncate w-full">{{ match.away_team_name }}</p>
            </div>
          </div>

          <div class="w-full space-y-3 pt-6 border-t border-vcawarm-100 dark:border-vcawarm-800">
            <div class="flex items-center justify-center text-xs font-bold text-vcawarm-500">
              <Calendar class="h-3.5 w-3.5 mr-2 text-brand-yellow" />
              {{ new Date(match.date).toLocaleDateString() }} at {{ new Date(match.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
            </div>
            <div class="flex items-center justify-center text-xs font-bold text-vcawarm-500">
              <MapPin class="h-3.5 w-3.5 mr-2 text-brand-orange" />
              {{ match.venue }}
            </div>
            <div class="inline-flex items-center px-2 py-1 bg-vcawarm-50 dark:bg-vcawarm-800 rounded text-[10px] font-black uppercase tracking-widest text-vcawarm-400">
              <Target class="h-3 w-3 mr-1.5" />
              {{ match.match_type }} Format
            </div>
          </div>
        </div>

        <template #footer>
          <div class="flex items-center w-full gap-3">
            <Button variant="secondary" size="sm" class="flex-1" :to="`/admin/matches/${match.id}`">
              Details
            </Button>
            <Button variant="primary" size="sm" class="flex-1" :to="`/admin/matches/${match.id}/score`">
              Live Score
            </Button>
          </div>
        </template>
      </Card>
    </div>

    <!-- Create/Edit Modal -->
    <Modal :show="showModal" @close="closeModal">
      <template #title>
        <div class="flex items-center">
          <div class="p-2 bg-brand-yellow/20 rounded-lg mr-3">
            <Trophy class="h-5 w-5 text-brand-orange" />
          </div>
          {{ isEditing ? 'Update Match Details' : 'Schedule New Match' }}
        </div>
      </template>
      <template #content>
        <div class="p-6">
          <form @submit.prevent="saveMatch" class="space-y-6">
             <!-- Teams -->
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                   <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Home Team</label>
                   <FormInput id="home_team" v-model="form.home_team_name" placeholder="Team A Name" required class="input-field" />
                </div>
                <div class="space-y-2">
                   <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Away Team</label>
                   <FormInput id="away_team" v-model="form.away_team_name" placeholder="Team B Name" required class="input-field" />
                </div>
             </div>

             <!-- Date & Venue -->
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                   <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Kickoff Time</label>
                   <input 
                      v-model="form.date" 
                      type="datetime-local" 
                      required 
                      class="w-full rounded-xl border-vcawarm-200 dark:border-vcawarm-800 shadow-sm focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30 bg-vcawarm-50 dark:bg-vcawarm-900 text-vcawarm-900 dark:text-white text-sm px-4 py-2.5 outline-none transition-all" 
                   />
                </div>
                <div class="space-y-2">
                   <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Match Venue</label>
                   <FormInput id="venue" v-model="form.venue" placeholder="Stadium Name" required class="input-field" />
                </div>
             </div>

             <!-- Type & Status -->
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                   <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Tournament Format</label>
                   <select 
                      v-model="form.match_type" 
                      class="w-full rounded-xl border-vcawarm-200 dark:border-vcawarm-800 shadow-sm focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30 bg-vcawarm-50 dark:bg-vcawarm-900 text-vcawarm-900 dark:text-white text-sm px-4 py-2.5 outline-none transition-all cursor-pointer font-bold"
                   >
                      <option value="T20">Twenty20 (T20)</option>
                      <option value="ODI">One Day International (ODI)</option>
                      <option value="Test">Test Match</option>
                   </select>
                </div>
                <div v-if="isEditing" class="space-y-2">
                   <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Match Progress</label>
                   <select 
                      v-model="form.status" 
                      class="w-full rounded-xl border-vcawarm-200 dark:border-vcawarm-800 shadow-sm focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30 bg-vcawarm-50 dark:bg-vcawarm-900 text-vcawarm-900 dark:text-white text-sm px-4 py-2.5 outline-none transition-all cursor-pointer font-bold"
                   >
                      <option value="SCHEDULED">Scheduled</option>
                      <option value="LIVE">Live Now</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="ABANDONED">Abandoned</option>
                   </select>
                </div>
             </div>

             <!-- Result (Only if Completed) -->
             <div v-if="isEditing && form.status === 'COMPLETED'" class="space-y-6 pt-6 border-t border-vcawarm-100 dark:border-vcawarm-800 animate-in fade-in slide-in-from-top-2">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div class="space-y-2">
                     <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Winner</label>
                     <FormInput id="winner" v-model="form.winner" placeholder="Winning Team" class="input-field" />
                  </div>
                  <div class="space-y-2">
                     <label class="text-xs font-black uppercase tracking-widest text-vcawarm-500">Winning Margin</label>
                     <FormInput id="margin" v-model="form.margin" placeholder="e.g. 5 wickets" class="input-field" />
                  </div>
                </div>
             </div>

             <div v-if="error" class="bg-red-50 dark:bg-red-900/20 text-red-600 text-xs font-bold p-4 rounded-xl border border-red-100 dark:border-red-900/30 flex items-center">
               <AlertCircle class="h-4 w-4 mr-2" />
               {{ error }}
             </div>
          </form>
        </div>
      </template>
      <template #footer>
        <div class="flex justify-end space-x-4 p-4 bg-vcawarm-50/50 dark:bg-vcawarm-900/50 rounded-b-2xl">
           <Button variant="ghost" @click="closeModal" class="font-bold">Discard</Button>
           <Button variant="primary" @click="saveMatch" :disabled="saving" class="min-w-[140px]">
              <span v-if="saving" class="flex items-center">
                 <RefreshCw class="animate-spin -ml-1 mr-2 h-4 w-4" />
                 Processing...
              </span>
              <span v-else>{{ isEditing ? 'Save Changes' : 'Confirm Match' }}</span>
           </Button>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import { 
  Plus, 
  Trophy, 
  Calendar, 
  MapPin, 
  Target, 
  Edit2, 
  Trash2, 
  AlertCircle,
  RefreshCw
} from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import Modal from '@/components/ui/Modal.vue';
import Card from '@/components/ui/Card.vue';
import FormInput from '@/components/ui/FormInput.vue';

const api = useApi();
const matches = ref<any[]>([]);
const loading = ref(true);
const showModal = ref(false);
const isEditing = ref(false);
const saving = ref(false);
const error = ref<string | null>(null);
const currentMatchId = ref<string | null>(null);

const form = ref({
  home_team_name: '',
  away_team_name: '',
  date: '',
  venue: '',
  match_type: 'T20',
  status: 'SCHEDULED',
  winner: '',
  margin: ''
});

const getStatusColor = (status: string) => {
  switch (status) {
    case 'LIVE': return 'bg-brand-orange/10 text-brand-orange border-brand-orange/20 animate-pulse';
    case 'SCHEDULED': return 'bg-brand-yellow/10 text-brand-orange border-brand-yellow/30';
    case 'COMPLETED': return 'bg-vcawarm-50 text-vcawarm-700 border-vcawarm-200 dark:bg-vcawarm-800 dark:text-vcawarm-300 dark:border-vcawarm-700';
    case 'ABANDONED': return 'bg-red-50 text-red-700 border-red-100';
    default: return 'bg-vcawarm-50 text-vcawarm-600 border-vcawarm-100';
  }
};

const fetchMatches = async () => {
  loading.value = true;
  try {
    const res = await api.get('/matches');
    if (res.success) {
      matches.value = res.data;
    }
  } catch (e) {
    console.error('Failed to fetch matches', e);
  } finally {
    loading.value = false;
  }
};

const openCreateModal = () => {
  isEditing.value = false;
  currentMatchId.value = null;
  form.value = {
    home_team_name: '',
    away_team_name: '',
    date: new Date().toISOString().slice(0, 16), // Format for datetime-local
    venue: '',
    match_type: 'T20',
    status: 'SCHEDULED',
    winner: '',
    margin: ''
  };
  error.value = '';
  showModal.value = true;
};

const editMatch = (match: any) => {
  isEditing.value = true;
  currentMatchId.value = match.id;
  form.value = {
    home_team_name: match.home_team_name,
    away_team_name: match.away_team_name,
    date: new Date(match.date).toISOString().slice(0, 16),
    venue: match.venue,
    match_type: match.match_type,
    status: match.status,
    winner: match.winner || '',
    margin: match.margin || ''
  };
  error.value = '';
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  error.value = '';
};

const saveMatch = async () => {
  saving.value = true;
  error.value = '';
  
  try {
    const payload: any = {
        ...form.value,
        date: new Date(form.value.date).toISOString()
    };
    
    // Remove empty result fields if not completed
    if (payload.status !== 'COMPLETED') {
        delete payload.winner;
        delete payload.margin;
    }
    
    // For update, we don't send team names if they can't be changed (or maybe they can?)
    // The backend update schema doesn't include team names, let's check
    if (isEditing.value) {
        // Backend updateMatchSchema currently supports: date, venue, status, toss, winner, margin
        // It does NOT support changing team names or match_type currently based on schema
        // We should respect the backend schema or update it if needed. 
        // For now, let's only send supported fields for update.
        const updatePayload = {
            date: payload.date,
            venue: payload.venue,
            status: payload.status,
            winner: payload.winner,
            margin: payload.margin
        };
        
        const res = await api.patch(`/matches/${currentMatchId.value}`, updatePayload);
        if (res.success) {
           closeModal();
           fetchMatches();
        } else {
           error.value = res.error || 'Failed to update match';
        }
    } else {
        const res = await api.post('/matches', payload);
        if (res.success) {
           closeModal();
           fetchMatches();
        } else {
           error.value = res.error || 'Failed to create match';
        }
    }
  } catch (e: any) {
    error.value = e.message || 'An unexpected error occurred';
  } finally {
    saving.value = false;
  }
};

const deleteMatch = async (id: string) => {
  if (!confirm('Are you sure you want to delete this match? This cannot be undone.')) return;
  
  try {
    const res = await api.delete(`/matches/${id}`);
    if (res.success) {
      fetchMatches();
    } else {
      alert('Failed to delete match: ' + res.error);
    }
  } catch (e) {
    console.error('Delete failed', e);
    alert('An error occurred while deleting');
  }
};

onMounted(fetchMatches);
</script>
