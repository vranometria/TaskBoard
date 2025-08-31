import './index.css';

import { createApp } from 'vue';
import { router } from './router'
import App from './App.vue';
import PrimeVue from 'primevue/config';
import { createPinia } from 'pinia'

const app = createApp(App);
app.use(PrimeVue);
app.use(router);
app.use(createPinia());
app.mount('#app');