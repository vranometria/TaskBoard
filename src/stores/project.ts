import { defineStore } from 'pinia'
import { Project } from '../types/project'


export const useProjectStore = defineStore('project', {
  state: () => ({
    items: [] as Project[],
    loading: false as boolean,
  }),
  getters: {
    projects: (state) => state.items,
  },
  actions: {
    add(project: Project) { this.items.push(project) },
    setProjects(projects: Project[]) { this.items = projects },
  },
})