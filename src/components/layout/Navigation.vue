<template>
  <nav class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <router-link to="/" class="flex-shrink-0 flex items-center space-x-3 group">
          <img 
            :src="props.defaultLogo" 
            alt="Academy Logo" 
            class="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <div class="flex flex-col">
            <span class="font-display font-bold text-lg tracking-wider leading-tight text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">SPORTS</span>
            <span class="font-display font-bold text-xs tracking-wider text-primary-500">ACADEMY</span>
          </div>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <router-link v-if="authStore.user?.role === 'STUDENT'" to="/student/dashboard" class="nav-link" active-class="active">Dashboard</router-link>
          </div>
        </div>

        <!-- Search & Actions -->
        <div class="hidden md:flex items-center space-x-4">
          <div class="relative group" ref="searchContainer">
            <input 
              v-model="searchQuery"
              @input="handleSearch"
              type="text" 
              placeholder="Search..." 
              class="bg-slate-100 dark:bg-slate-800 text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 w-48 focus:w-64 transition-all duration-300 text-slate-900 dark:text-slate-200 placeholder-slate-500" 
            />
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400 absolute left-3 top-2.5 group-focus-within:text-primary-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <div v-if="isSearching" class="absolute right-3 top-2.5">
               <svg class="animate-spin h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
            </div>

            <!-- Search Results Dropdown -->
            <div v-if="showResults" class="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 max-h-96 overflow-y-auto z-50 w-80 sm:w-96 -ml-16 sm:ml-0">
               <div v-if="hasResults">
                  <!-- Matches -->
                  <div v-if="searchResults.matches.length > 0" class="p-2">
                     <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 py-1">Matches</h3>
                     <ul>
                        <li v-for="match in searchResults.matches" :key="match.id">
                           <button @click="navigateToMatch(match.id)" class="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors">
                              <p class="text-sm font-medium text-slate-900 dark:text-white">{{ match.home_team_name }} vs {{ match.away_team_name }}</p>
                              <p class="text-xs text-slate-500">{{ new Date(match.date).toLocaleDateString() }} • {{ match.match_type }}</p>
                           </button>
                        </li>
                     </ul>
                  </div>

                  <!-- Announcements -->
                  <div v-if="searchResults.announcements.length > 0" class="p-2 border-t border-slate-100 dark:border-slate-800">
                     <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 py-1">Announcements</h3>
                     <ul>
                        <li v-for="ann in searchResults.announcements" :key="ann.id">
                           <div class="px-3 py-2">
                              <p class="text-sm font-medium text-slate-900 dark:text-white">{{ ann.title }}</p>
                              <p class="text-xs text-slate-500">{{ new Date(ann.created_at).toLocaleDateString() }}</p>
                           </div>
                        </li>
                     </ul>
                  </div>

                  <!-- Players -->
                  <div v-if="searchResults.players.length > 0" class="p-2 border-t border-slate-100 dark:border-slate-800">
                     <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 py-1">Players</h3>
                     <ul>
                        <li v-for="player in searchResults.players" :key="player.id">
                           <div class="px-3 py-2">
                              <p class="text-sm font-medium text-slate-900 dark:text-white">{{ player.first_name }} {{ player.last_name }}</p>
                              <p class="text-xs text-slate-500">{{ player.player_role }}</p>
                           </div>
                        </li>
                     </ul>
                  </div>
               </div>
               <div v-else class="p-4 text-center text-slate-500 text-sm">
                  No results found for "{{ searchQuery }}"
               </div>
            </div>
          </div>

          <Button 
            variant="primary" 
            to="/login" 
            class="rounded-full !px-6 !py-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all" 
            aria-label="Login"
          >
            Login
          </Button>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button @click="isOpen = !isOpen" class="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white focus:outline-none p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform -translate-y-2 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-2 opacity-0"
    >
      <div v-show="isOpen" class="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-xl">
        <div class="px-4 pt-2 pb-6 space-y-2">
          <router-link to="/matches" class="mobile-nav-link" active-class="active" @click="isOpen = false">Matches</router-link>
          <router-link to="/stats" class="mobile-nav-link" active-class="active" @click="isOpen = false">Stats</router-link>
          <router-link v-if="authStore.user?.role === 'STUDENT'" to="/student/dashboard" class="mobile-nav-link" active-class="active" @click="isOpen = false">Dashboard</router-link>
          
          <div class="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <!-- Mobile Search (Simplified, redirects to match list or just generic) -->
             <div class="relative">
                <input 
                    v-model="searchQuery"
                    @input="handleSearch"
                    type="text" 
                    placeholder="Search..." 
                    class="w-full bg-slate-100 dark:bg-slate-800 text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4" 
                />
                 <!-- Mobile Search Results -->
                 <div v-if="showResults && hasResults" class="mb-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                     <div v-if="searchResults.matches.length > 0" class="p-2">
                        <p class="text-xs font-bold text-slate-500 mb-2">Matches</p>
                        <button v-for="match in searchResults.matches" :key="match.id" @click="navigateToMatch(match.id)" class="block w-full text-left py-2 border-b border-slate-100 dark:border-slate-700 last:border-0">
                           <span class="text-sm font-medium">{{ match.home_team_name }} vs {{ match.away_team_name }}</span>
                        </button>
                     </div>
                 </div>
             </div>

            <Button 
              variant="primary" 
              to="/login" 
              class="w-full justify-center" 
              @click="isOpen = false"
              aria-label="Login"
            >
                Login
            </Button>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useApi } from '@/composables/useApi';
import Button from '../ui/Button.vue';

const props = defineProps({
    defaultLogo: {
        type: String,
        default: 'https://image2url.com/r2/default/images/1772018784176-784a2c0f-e1bc-40df-a05f-4ca4d01705c3.png'
    }
});

const router = useRouter();
const api = useApi();
const isOpen = ref(false);
const authStore = useAuthStore();

// Search Logic
const searchQuery = ref('');
const searchResults = ref<{ matches: any[], announcements: any[], players: any[] }>({ matches: [], announcements: [], players: [] });
const isSearching = ref(false);
const showResults = ref(false);
const searchContainer = ref<HTMLElement | null>(null);
let searchTimeout: any = null;

const hasResults = computed(() => {
    return searchResults.value.matches.length > 0 || 
           searchResults.value.announcements.length > 0 || 
           searchResults.value.players.length > 0;
});

const handleSearch = () => {
    if (searchTimeout) clearTimeout(searchTimeout);
    
    if (!searchQuery.value || searchQuery.value.length < 2) {
        showResults.value = false;
        searchResults.value = { matches: [], announcements: [], players: [] };
        return;
    }

    isSearching.value = true;
    searchTimeout = setTimeout(async () => {
        try {
            const res = await api.get(`/search?q=${encodeURIComponent(searchQuery.value)}`);
            if (res.success) {
                searchResults.value = res.data;
                showResults.value = true;
            }
        } catch (e) {
            console.error('Search failed', e);
        } finally {
            isSearching.value = false;
        }
    }, 300); // 300ms debounce
};

const navigateToMatch = (id: string) => {
    showResults.value = false;
    isOpen.value = false;
    searchQuery.value = '';
    router.push(`/matches/${id}`);
};

// Close search when clicking outside
const handleClickOutside = (event: MouseEvent) => {
    if (searchContainer.value && !searchContainer.value.contains(event.target as Node)) {
        showResults.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped lang="postcss">
.nav-link {
  @apply text-slate-600 dark:text-slate-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative;
}

.nav-link:hover {
  @apply text-primary-600 dark:text-primary-400;
}

.nav-link::after {
  content: '';
  @apply absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 opacity-0;
  left: 50%;
  transform: translateX(-50%);
}

.nav-link:hover::after,
.nav-link.active::after {
  @apply w-full opacity-100;
}

.nav-link.active {
  @apply text-primary-600 dark:text-primary-400 font-semibold;
}

.mobile-nav-link {
  @apply block px-4 py-3 rounded-lg text-base font-medium text-slate-600 dark:text-slate-300 transition-colors;
}

.mobile-nav-link:hover {
  @apply bg-slate-50 dark:bg-slate-800 text-primary-600 dark:text-primary-400;
}

.mobile-nav-link.active {
  @apply bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400;
}
</style>
