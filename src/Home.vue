<template>
    <div v-for="value in projects" :key="value.id">
        <h2>{{ value.name }}</h2>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useProjectStore } from './stores/project';

const projectStore = useProjectStore();
const projects = ref(projectStore.projects);
</script>