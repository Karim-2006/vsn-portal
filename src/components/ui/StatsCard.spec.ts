import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import StatsCard from './StatsCard.vue';
import { Users } from 'lucide-vue-next';

describe('StatsCard', () => {
  it('renders label and value', () => {
    const wrapper = mount(StatsCard, {
      props: {
        label: 'Total Students',
        value: 100,
        icon: Users
      }
    });
    expect(wrapper.text()).toContain('Total Students');
    expect(wrapper.text()).toContain('100');
  });

  it('renders trend', () => {
    const wrapper = mount(StatsCard, {
      props: {
        label: 'Total Students',
        value: 100,
        icon: Users,
        trend: '+5%',
        trendDirection: 'up'
      }
    });
    expect(wrapper.text()).toContain('+5%');
    expect(wrapper.find('.text-green-600').exists()).toBe(true);
  });
});
