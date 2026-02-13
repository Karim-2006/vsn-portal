<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Matches</h1>
      <button @click="showCreateModal = true" class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
        Create Match
      </button>
    </div>

    <div class="bg-white shadow overflow-hidden sm:rounded-md">
      <ul role="list" class="divide-y divide-gray-200">
        <li v-for="match in matches" :key="match.id">
          <router-link :to="{ name: 'admin-match-detail', params: { id: match.id }}" class="block hover:bg-gray-50">
            <div class="px-4 py-4 sm:px-6">
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-indigo-600 truncate">
                  {{ match.home_team_name }} vs {{ match.away_team_name }}
                </p>
                <div class="ml-2 flex-shrink-0 flex">
                  <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full" 
                     :class="{
                       'bg-green-100 text-green-800': match.status === 'LIVE',
                       'bg-gray-100 text-gray-800': match.status === 'SCHEDULED',
                       'bg-blue-100 text-blue-800': match.status === 'COMPLETED'
                     }">
                    {{ match.status }}
                  </p>
                </div>
              </div>
              <div class="mt-2 sm:flex sm:justify-between">
                <div class="sm:flex">
                  <p class="flex items-center text-sm text-gray-500">
                    {{ match.match_type }}
                  </p>
                  <p class="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                    {{ match.venue }}
                  </p>
                </div>
                <div class="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                  <p>
                    {{ new Date(match.date).toLocaleDateString() }}
                  </p>
                </div>
              </div>
            </div>
          </router-link>
        </li>
        <li v-if="matches.length === 0" class="px-4 py-4 text-center text-gray-500">
            No matches found. Create one to get started.
        </li>
      </ul>
    </div>
    
    <!-- Modal for Create Match -->
    <div v-if="showCreateModal" class="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
         <h2 class="text-xl font-bold mb-4">Create New Match</h2>
         <form @submit.prevent="createMatch">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700">Home Team</label>
              <input v-model="form.home_team_name" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700">Away Team</label>
              <input v-model="form.away_team_name" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
             <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700">Date & Time</label>
              <input v-model="form.date" type="datetime-local" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700">Venue</label>
              <input v-model="form.venue" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700">Type</label>
              <select v-model="form.match_type" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                <option value="T20">T20</option>
                <option value="ODI">ODI</option>
                <option value="Test">Test</option>
              </select>
            </div>
            <div class="flex justify-end space-x-3">
               <button type="button" @click="showCreateModal = false" class="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
               <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-md">Create</button>
            </div>
         </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';

const api = useApi();
const matches = ref<any[]>([]);
const showCreateModal = ref(false);

const form = ref({
  home_team_name: '',
  away_team_name: '',
  date: '',
  venue: '',
  match_type: 'T20'
});

const fetchMatches = async () => {
  const res = await api.get('/matches');
  if (res.success) {
    matches.value = res.data;
  }
};

const createMatch = async () => {
  try {
      const payload = {
        ...form.value,
        date: new Date(form.value.date).toISOString()
      };
      const res = await api.post('/matches', payload);
      if (res.success) {
        showCreateModal.value = false;
        fetchMatches();
        // Reset form
        form.value = { home_team_name: '', away_team_name: '', date: '', venue: '', match_type: 'T20' };
      } else {
        alert('Failed to create match: ' + (res.error || 'Unknown error'));
      }
  } catch (e) {
      alert('Error: ' + e);
  }
};

onMounted(fetchMatches);
</script>
