<script setup lang="ts">
withDefaults(
  defineProps<{
    link: string;
    size?: string;
  }>(),
  {
    size: "2rem",
  },
);
</script>

<template>
  <div
    class="icon"
    :style="{ '--icon': `url('${link}')`, '--width': `${size}` }"
    role="img"
    aria-label="Feature icon"
  ></div>
</template>

<style scoped>
.icon {
  width: var(--width);
  aspect-ratio: 1;

  background-color: var(--vp-c-text-1);
  mask: var(--icon) center / contain no-repeat;
  -webkit-mask: var(--icon) center / contain no-repeat;
}
</style>
