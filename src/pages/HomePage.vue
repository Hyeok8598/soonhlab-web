<template>
  <AppHeader @click-projects="clickProjects" />

  <main>
    <div v-if="mode === 'home'"></div>

    <div v-else-if="mode === 'project'">
      <ProjectLayout :menus="projectMenus" @click-menu="clickMenu" />
    </div>
  </main>

  <AppFooter />
</template>

<script setup>
import { ref } from "vue";
import { get } from "../api/api.js";
import AppFooter from "../components/layout/appLayout/AppFooter.vue";
import AppHeader from "../components/layout/appLayout/AppHeader.vue";
import ProjectLayout from "../components/layout/projectLayout/ProjectLayout.vue";

const mode = ref("home");
const projectMenus = ref([]);

async function clickProjects() {
  mode.value = "project";

  projectMenus.value = await get("/projects/menus");
}

function clickMenu(routePath) {
  window.location.href = `${routePath}`;
}
</script>
