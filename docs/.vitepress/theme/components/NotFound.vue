<script setup>
import { useRouter } from "vitepress";
import IconList from "./IconList.vue";

const router = useRouter();

const goHome = () => {
  router.go("/");
};

const today = new Date().getFullYear();
</script>

<template>
  <div class="not-found">
    <div class="not-found-content">
      <span class="error-code">404</span>

      <h1>Page not found</h1>

      <p>Sorry, we couldn't find the page you're looking for.</p>

      <div class="actions">
        <button @click="goHome">Back to home</button>
      </div>

      <div class="error-bottom">
        <p class="error-footer">&copy; NodemediaJS {{ today }}</p>
        <IconList />
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1rem;
}

.not-found-content {
  max-width: 520px;
  text-align: center;
}

.error-code {
  font-size: 8rem;
  font-weight: 800;
  letter-spacing: -0.5rem;
  line-height: 1;
  color: var(--vp-c-text-2);
}

h1 {
  font-size: 1.2rem;
  padding-top: 1rem;
}

p {
  color: var(--vp-c-text-1);
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.actions {
  display: flex;
  justify-content: center;
}

button {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  border: none;
  padding: 8px 36px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  translate: -0.3rem -0.3rem;
  box-shadow: 0.2rem 0.2rem 0.1rem
    color-mix(in srgb, var(--vp-c-text-1) 40%, transparent 60%);
}

.error-bottom {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.7rem;
}

.error-footer {
  display: block;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  opacity: 0.6;
  margin: 0;
}
</style>
