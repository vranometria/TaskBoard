<template>
    <h1>{{ title }}</h1>

    <p>Project Name</p>
    <p><input type="text" v-model="projectName"></input></p>

    <button v-on:click="createProject">Create</button>

</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Project } from './types/project';
import { useProjectStore } from './stores/project';

const projectStore = useProjectStore();
const title = ref('Create Project');
const projectName = ref('');

const clearForm = () => {
    projectName.value = '';
};

const createProject = () => {
    const newProject: Project = {
        id: crypto.randomUUID(),
        name: projectName.value,
    };
    projectStore.add(newProject);
    clearForm();
};

</script>