import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SmartImage from './SmartImage.vue';

describe('SmartImage', () => {
  it('emits error with retry when initial load fails', async () => {
    const wrapper = mount(SmartImage, {
      props: {
        src: 'http://example.com/image.jpg',
        alt: 'Test image',
      },
    });

    const img = wrapper.find('img');
    expect(img.exists()).toBe(true);

    await img.trigger('error');

    const errorEvents = wrapper.emitted('error');
    expect(errorEvents).toBeTruthy();
    expect(errorEvents?.[0][0]).toMatchObject({
      src: 'http://example.com/image.jpg',
      stage: 'initial',
    });

    await img.trigger('error');

    const secondErrorEvents = wrapper.emitted('error');
    expect(secondErrorEvents?.[1][0]).toMatchObject({
      src: 'http://example.com/image.jpg',
      stage: 'retry',
    });
  });
});
