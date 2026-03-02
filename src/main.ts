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

// 使用路由
app.use(router)

// 挂载应用
app.mount('#app')
