<script setup>
import Icon from "./Icon.vue";
</script>

<template>
  <ul class="footer__list">
    <li class="footer__item">
      <a target="_blank" href="https://github.com/abdu-selam/multi-media">
        <Icon size="1.5rem" link="/icons/github.svg" />
      </a>
    </li>
    <li class="footer__item">
      <a target="_blank" href="https://www.npmjs.com/package/nodemediajs">
        <Icon size="1.5rem" link="/icons/npm.svg" />
      </a>
    </li>
    <li class="footer__item">
      <a
        target="_blank"
        href="https://github.com/abdu-selam/multi-media/blob/main/LICENSE"
      >
        <Icon size="1.5rem" link="/icons/scale.svg" />
      </a>
    </li>
  </ul>
</template>

<style scoped>
.footer__list {
  display: flex;
  gap: 1rem;
}

.footer__item a:hover div {
  background: color-mix(in srgb, var(--vp-c-text-1) 70%, transparent 30%);
}

.footer__item a div {
  transition: 0.2s;
}
</style>
