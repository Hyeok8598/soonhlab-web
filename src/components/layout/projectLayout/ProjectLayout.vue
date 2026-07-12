<template>
  <section class="min-h-screen bg-slate-950 pt-16 text-white">
    <div class="flex min-h-[calc(100vh-4rem)] gap-4 p-4">
      <ProjectSidebar @click-menu="emit('click-menu', $event)" :menus="menus" />

      <ProjectContent>
        <RouterView />
      </ProjectContent>
    </div>
  </section>
</template>

<script setup>
import ProjectContent from "./ProjectContent.vue";
import ProjectSidebar from "./ProjectSidebar.vue";

const props = defineProps({
  menus: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["click-menu"]);
</script>
