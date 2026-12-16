import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './style.css'
import { router } from './router.js';
import './style.css';

createApp(App).use(router).use(createPinia()).mount('#app');
