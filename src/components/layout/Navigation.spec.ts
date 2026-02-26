import { mount } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Navigation from './Navigation.vue';

// Mock useApi
const mockGet = vi.fn();
vi.mock('@/composables/useApi', () => ({
  useApi: () => ({
    get: mockGet
  })
}));

// Mock useAuthStore
vi.mock('@/stores/auth', () => ({
  useAuthStore: () => ({
    user: { role: 'STUDENT' },
    isAuthenticated: true
  })
}));

// Mock router
const mockPush = vi.fn();
vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: mockPush
  }),
  RouterLink: { template: '<a><slot/></a>' }
}));

// Mock Button
vi.mock('../ui/Button.vue', () => ({ default: { template: '<button><slot/></button>' } }));

describe('Navigation.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  it('renders search input', () => {
    const wrapper = mount(Navigation, {
      global: {
        stubs: {
          RouterLink: true
        }
      }
    });
    expect(wrapper.find('input[placeholder="Search..."]').exists()).toBe(true);
  });

  it('calls search API after debounce', async () => {
    mockGet.mockResolvedValue({ 
      success: true, 
      data: { matches: [], announcements: [], players: [] } 
    });

    const wrapper = mount(Navigation, {
      global: {
        stubs: {
          RouterLink: true
        }
      }
    });

    const input = wrapper.find('input[placeholder="Search..."]');
    await input.setValue('test query');
    
    // Should not call immediately
    expect(mockGet).not.toHaveBeenCalled();

    // Fast forward time
    vi.advanceTimersByTime(300);
    
    expect(mockGet).toHaveBeenCalledWith('/search?q=test%20query');
  });

  it('shows results when API returns data', async () => {
    mockGet.mockResolvedValue({ 
      success: true, 
      data: { 
        matches: [{ id: '1', home_team_name: 'Team A', away_team_name: 'Team B', date: '2025-01-01', match_type: 'T20' }], 
        announcements: [], 
        players: [] 
      } 
    });

    const wrapper = mount(Navigation, {
      global: {
        stubs: {
          RouterLink: true
        }
      }
    });

    const input = wrapper.find('input[placeholder="Search..."]');
    await input.setValue('Team');
    vi.advanceTimersByTime(300);
    
    // Flush microtasks (promise resolution)
    await Promise.resolve();
    await Promise.resolve();
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Team A vs Team B');
  });

  it('navigates to match on click', async () => {
    mockGet.mockResolvedValue({ 
      success: true, 
      data: { 
        matches: [{ id: '123', home_team_name: 'Team A', away_team_name: 'Team B', date: '2025-01-01', match_type: 'T20' }], 
        announcements: [], 
        players: [] 
      } 
    });

    const wrapper = mount(Navigation, {
      global: {
        stubs: {
          RouterLink: true
        }
      }
    });

    const input = wrapper.find('input[placeholder="Search..."]');
    await input.setValue('Team');
    vi.advanceTimersByTime(300);
    
    // Flush microtasks
    await Promise.resolve();
    await Promise.resolve();
    await wrapper.vm.$nextTick();

    const matchButton = wrapper.find('button.w-full.text-left');
    await matchButton.trigger('click');

    expect(mockPush).toHaveBeenCalledWith('/matches/123');
  });
});
