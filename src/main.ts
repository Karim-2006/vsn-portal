import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'

// 创建Vue应用实例
const app = createApp(App)

// Use Pinia before router
const pinia = createPinia()
app.use(pinia)

// Global Error Handling
app.config.errorHandler = (err, instance, info) => {
  console.error('Vue Global Error:', err);
  console.log('Instance:', instance);
  console.log('Info:', info);
  // Optionally send to logging service
};

window.addEventListener('unhandledrejection', event => {
  console.error('Unhandled Promise Rejection:', event.reason);
  // Prevent default browser logging if desired
  // event.preventDefault();
});

// Directives
app.directive('click-outside', {
  mounted(el, binding) {
    el.clickOutsideEvent = (event: MouseEvent) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value();
      }
    };
    document.addEventListener('click', el.clickOutsideEvent);
  },
  unmounted(el) {
    document.removeEventListener('click', el.clickOutsideEvent);
  },
});

// 使用路由
app.use(router)

// 挂载应用
app.mount('#app')
