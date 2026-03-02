import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Table from './Table.vue';

describe('Table', () => {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age' }
  ];
  const data = [
    { name: 'John', age: 30 },
    { name: 'Jane', age: 25 }
  ];

  it('renders columns correctly', () => {
    const wrapper = mount(Table, {
      props: { columns, data }
    });
    expect(wrapper.text()).toContain('Name');
    expect(wrapper.text()).toContain('Age');
  });

  it('renders data correctly', () => {
    const wrapper = mount(Table, {
      props: { columns, data }
    });
    expect(wrapper.text()).toContain('John');
    expect(wrapper.text()).toContain('30');
    expect(wrapper.text()).toContain('Jane');
    expect(wrapper.text()).toContain('25');
  });

  it('renders empty state', () => {
    const wrapper = mount(Table, {
      props: { columns, data: [] }
    });
    expect(wrapper.text()).toContain('No data available');
  });
});
