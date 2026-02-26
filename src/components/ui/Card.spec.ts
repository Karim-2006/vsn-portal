import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Card from './Card.vue';

describe('Card', () => {
  it('renders title', () => {
    const wrapper = mount(Card, {
      props: {
        title: 'Card Title'
      }
    });
    expect(wrapper.text()).toContain('Card Title');
  });

  it('renders slots', () => {
    const wrapper = mount(Card, {
      slots: {
        header: '<div>Header Content</div>',
        default: '<div>Body Content</div>',
        footer: '<div>Footer Content</div>'
      }
    });
    expect(wrapper.text()).toContain('Header Content');
    expect(wrapper.text()).toContain('Body Content');
    expect(wrapper.text()).toContain('Footer Content');
  });
});
