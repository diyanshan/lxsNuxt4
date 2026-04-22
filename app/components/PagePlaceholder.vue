<script setup lang="ts">
const props = defineProps<{
  title: string
  description: string
  ctaLabel?: string
  ctaPath?: string
}>()
</script>

<template>
  <section class="placeholder-wrap">
    <div class="lxs-container">
      <div class="placeholder-card">
        <h1>{{ props.title }}</h1>
        <p>{{ props.description }}</p>
        <NuxtLink v-if="props.ctaLabel && props.ctaPath" :to="props.ctaPath" class="placeholder-btn">
          {{ props.ctaLabel }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.placeholder-wrap {
  padding-top: 48px;
}

.placeholder-card {
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--lxs-shadow);
}

.placeholder-card h1 {
  margin: 0;
  font-size: 28px;
  color: var(--lxs-text);
}

.placeholder-card p {
  margin: 12px 0 0;
  line-height: 1.8;
  color: var(--lxs-text-muted);
}

.placeholder-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
  height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
}
</style>
