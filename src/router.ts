import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';
import Project from './Project.vue';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: App },
    { path: '/project', component: Project },
  ],
})