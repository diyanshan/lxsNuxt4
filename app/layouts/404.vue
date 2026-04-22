<script setup lang="ts">
const router = useRouter()

function onBack() {
  if (window.history.state.back)
    history.back()
  else
    router.replace('/')
}
</script>

<template>
  <main class="not-found">
    <h1>404</h1>
    <p>页面不存在或已迁移。</p>
    <button type="button" @click="onBack">
      返回
    </button>
  </main>
</template>

<style scoped>
.not-found {
  min-height: 60vh;
  display: grid;
  place-content: center;
  gap: 8px;
  text-align: center;
}

.not-found h1 {
  margin: 0;
  font-size: 48px;
}

.not-found p {
  margin: 0;
  color: var(--lxs-text-muted);
}

.not-found button {
  margin: 12px auto 0;
  border: 1px solid var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
  border-radius: 8px;
  height: 36px;
  min-width: 96px;
  cursor: pointer;
}
</style>
