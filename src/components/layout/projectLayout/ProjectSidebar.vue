<template>
  <aside class="flex w-64 flex-col border border-white/10 bg-slate-900/70 p-4">
    <nav class="flex flex-1 flex-col gap-4 border border-white/10 p-4 text-sm">
      <section v-for="root in rootMenus" :key="root.screenId">
        <div class="mb-2 font-semibold text-white">
          {{ root.screenName }}
        </div>

        <div class="flex flex-col gap-2 pl-3">
          <button
            @click="emit('click-menu', child.routePath)"
            v-for="child in childMenus.filter(
              (screen) => screen.parentScreenId === root.screenId,
            ) || []"
            :key="child.screenId"
            type="button"
            class="text-left text-white/70 hover:text-white"
          >
            {{ child.screenName }}
          </button>
        </div>
      </section>
    </nav>
  </aside>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  menus: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["click-menu"]);

const rootMenus = computed(() => {
  return props.menus.filter((screen) => screen.screenType === "DOMAIN");
});

const childMenus = computed(() => {
  return props.menus.filter((screen) => screen.screenType === "MENU");
});
</script>
