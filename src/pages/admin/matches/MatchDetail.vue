<template>
  <div v-if="match" class="space-y-6">
    <!-- Header -->
    <div class="bg-white shadow overflow-hidden sm:rounded-lg">
      <div class="px-4 py-5 sm:px-6 flex justify-between items-center">
        <div>
          <h3 class="text-lg leading-6 font-medium text-gray-900">
            {{ match.home_team_name }} vs {{ match.away_team_name }}
          </h3>
          <p class="mt-1 max-w-2xl text-sm text-gray-500">
            {{ match.match_type }} • {{ new Date(match.date).toLocaleString() }} • {{ match.venue }}
          </p>
        </div>
        <div class="flex space-x-3">
             <router-link :to="{ name: 'match-scoring', params: { id: match.id }}" 
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
                Score Match
             </router-link>
        </div>
      </div>
      <div class="border-t border-gray-200 px-4 py-5 sm:px-6">
          <dl class="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div class="sm:col-span-1">
              <dt class="text-sm font-medium text-gray-500">Status</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ match.status }}</dd>
            </div>
            <div class="sm:col-span-1">
              <dt class="text-sm font-medium text-gray-500">Toss</dt>
              <dd class="mt-1 text-sm text-gray-900">
                  <span v-if="match.toss_winner">
                      {{ match.toss_winner }} elected to {{ match.toss_decision }}
                  </span>
                  <span v-else class="text-gray-400">Not decided</span>
              </dd>
            </div>
             <div class="sm:col-span-2">
              <dt class="text-sm font-medium text-gray-500">Result</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ match.winner ? `${match.winner} won by ${match.margin}` : 'Pending' }}</dd>
            </div>
          </dl>
      </div>
    </div>

    <!-- Squads Section -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white shadow sm:rounded-lg p-6">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-medium text-gray-900">{{ match.home_team_name }} Squad</h3>
                <button @click="openSquadModal('HOME')" class="text-sm text-indigo-600 hover:text-indigo-900 font-medium">
                    + Add Player
                </button>
            </div>
             <ul class="divide-y divide-gray-200">
                 <li v-for="player in homeSquad" :key="player.id" class="py-3 flex justify-between items-center">
                     <div>
                        <p class="text-sm font-medium text-gray-900">{{ player.player.first_name }} {{ player.player.last_name }}</p>
                        <p class="text-xs text-gray-500">{{ player.player.player_role }}</p>
                     </div>
                     <div class="flex space-x-2">
                         <span v-if="player.is_captain" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">C</span>
                         <span v-if="player.is_wicket_keeper" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">WK</span>
                     </div>
                 </li>
                 <li v-if="homeSquad.length === 0" class="text-gray-500 text-sm italic">No players added.</li>
             </ul>
        </div>
        <div class="bg-white shadow sm:rounded-lg p-6">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-medium text-gray-900">{{ match.away_team_name }} Squad</h3>
                <button @click="openSquadModal('AWAY')" class="text-sm text-indigo-600 hover:text-indigo-900 font-medium">
                    + Add Player
                </button>
            </div>
             <ul class="divide-y divide-gray-200">
                 <li v-for="player in awaySquad" :key="player.id" class="py-3 flex justify-between items-center">
                     <div>
                        <p class="text-sm font-medium text-gray-900">{{ player.player.first_name }} {{ player.player.last_name }}</p>
                        <p class="text-xs text-gray-500">{{ player.player.player_role }}</p>
                     </div>
                     <div class="flex space-x-2">
                         <span v-if="player.is_captain" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">C</span>
                         <span v-if="player.is_wicket_keeper" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">WK</span>
                     </div>
                 </li>
                 <li v-if="awaySquad.length === 0" class="text-gray-500 text-sm italic">No players added.</li>
             </ul>
        </div>
    </div>
    
    <!-- Add Player Modal -->
    <Modal :show="showSquadModal" @close="showSquadModal = false" :title="'Add Player to ' + (targetTeam === 'HOME' ? match.home_team_name : match.away_team_name)">
        <template #content>
            <div class="p-6">
                <div class="mb-4">
                    <input 
                        v-model="studentSearch" 
                        type="text" 
                        placeholder="Search students..." 
                        class="w-full border border-gray-300 rounded-md shadow-sm p-2"
                        @input="searchStudents"
                    />
                </div>
                
                <div class="max-h-60 overflow-y-auto border border-gray-200 rounded-md mb-4">
                    <div v-if="isLoadingStudents" class="p-4 text-center text-gray-500">Loading...</div>
                    <ul v-else class="divide-y divide-gray-200">
                        <li 
                            v-for="student in availableStudents" 
                            :key="student.id" 
                            class="p-3 hover:bg-gray-50 cursor-pointer flex justify-between items-center"
                            @click="selectStudent(student)"
                            :class="{'bg-indigo-50': selectedStudent?.id === student.id}"
                        >
                            <div>
                                <p class="text-sm font-medium text-gray-900">{{ student.first_name }} {{ student.last_name }}</p>
                                <p class="text-xs text-gray-500">{{ student.player_role }}</p>
                            </div>
                            <div v-if="selectedStudent?.id === student.id" class="text-indigo-600">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </li>
                         <li v-if="availableStudents.length === 0" class="p-4 text-center text-gray-500 text-sm">
                            No students found.
                        </li>
                    </ul>
                </div>
                
                <div class="flex space-x-4 mb-4">
                    <label class="flex items-center space-x-2">
                        <input v-model="isCaptain" type="checkbox" class="rounded text-indigo-600 focus:ring-indigo-500" />
                        <span class="text-sm text-gray-700">Captain</span>
                    </label>
                    <label class="flex items-center space-x-2">
                        <input v-model="isWicketKeeper" type="checkbox" class="rounded text-indigo-600 focus:ring-indigo-500" />
                        <span class="text-sm text-gray-700">Wicket Keeper</span>
                    </label>
                </div>
            </div>
        </template>
        
        <template #footer>
            <div class="flex justify-end space-x-3">
                <button @click="showSquadModal = false" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">Cancel</button>
                <button 
                    @click="addPlayerToSquad" 
                    :disabled="!selectedStudent"
                    class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                >
                    Add Player
                </button>
            </div>
        </template>
    </Modal>

  </div>
  <div v-else class="text-center py-12">
      <p>Loading match details...</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';
import Modal from '@/components/ui/Modal.vue';

const route = useRoute();
const api = useApi();
const match = ref<any>(null);

// Squad Management
const showSquadModal = ref(false);
const targetTeam = ref<'HOME' | 'AWAY'>('HOME');
const studentSearch = ref('');
const students = ref<any[]>([]);
const selectedStudent = ref<any>(null);
const isCaptain = ref(false);
const isWicketKeeper = ref(false);
const isLoadingStudents = ref(false);

const homeSquad = computed(() => match.value?.squads?.filter((s: any) => s.team_side === 'HOME') || []);
const awaySquad = computed(() => match.value?.squads?.filter((s: any) => s.team_side === 'AWAY') || []);

// Filter out players already in squad
const availableStudents = computed(() => {
    const existingIds = match.value?.squads?.map((s: any) => s.student_id) || [];
    return students.value.filter(s => !existingIds.includes(s.id));
});

const fetchMatch = async () => {
    const res = await api.get(`/matches/${route.params.id}`);
    if (res.success) {
        match.value = res.data;
    }
};

const fetchStudents = async () => {
    isLoadingStudents.value = true;
    const res = await api.get(`/students?limit=100&search=${encodeURIComponent(studentSearch.value)}`);
    if (res.success && res.data) {
        students.value = Array.isArray(res.data) ? res.data : res.data;
    }
    isLoadingStudents.value = false;
};

// Debounce search
let searchTimeout: any;
const searchStudents = () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(fetchStudents, 300);
};

const openSquadModal = (team: 'HOME' | 'AWAY') => {
    targetTeam.value = team;
    selectedStudent.value = null;
    isCaptain.value = false;
    isWicketKeeper.value = false;
    showSquadModal.value = true;
    fetchStudents(); // Initial fetch
};

const selectStudent = (student: any) => {
    selectedStudent.value = student;
};

const addPlayerToSquad = async () => {
    if (!selectedStudent.value) return;
    
    const payload = {
        student_id: selectedStudent.value.id,
        team_side: targetTeam.value,
        is_captain: isCaptain.value,
        is_wicket_keeper: isWicketKeeper.value
    };
    
    const res = await api.post(`/matches/${route.params.id}/squad`, payload);
    if (res.success) {
        await fetchMatch(); // Refresh match to see new squad
        showSquadModal.value = false;
    } else {
        alert('Failed to add player: ' + res.error);
    }
};

onMounted(fetchMatch);
</script>
