import { createRouter, createWebHashHistory } from 'vue-router';
import Home from './Home.vue';
import Project from './Project.vue';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/project', component: Project },
  ],
})