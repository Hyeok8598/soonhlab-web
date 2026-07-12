<template>
  <header
    class="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      SoonhLab
    </div>

    <nav class="hidden items-center gap-8 text-sm text-white/70 md:flex">
      <BaseButton @click="emit('click-projects')">Projects</BaseButton>
      <a href="#about" class="hover:text-white">About</a>
      <a href="#contact" class="hover:text-white">Contact</a>
    </nav>
  </header>
</template>

<script setup>
import BaseButton from "../../common/BaseButton.vue";

const emit = defineEmits(["click-projects"]);
</script>
