<script setup lang="ts">
import { appDescription, appKeywords } from '~/constants/site'

definePageMeta({
  layout: 'default',
  name: 'home',
})

const homeStore = useHomeStore()

await useAsyncData('home-data', async () => {
  if (!homeStore.loaded)
    await homeStore.fetchHomePageData()

  return homeStore.pageData
})

usePageSeo({
  title: '首页',
  description: appDescription,
  keywords: appKeywords,
})

const pageData = computed(() => homeStore.pageData)
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div class="lxs-container hero-inner">
        <div class="hero-main">
          <p class="hero-tag">{{ pageData.hero.tagline }}</p>
          <h1 class="hero-title">{{ pageData.hero.title }}</h1>
          <p class="hero-subtitle">{{ pageData.hero.subtitle }}</p>

          <div class="hero-actions">
            <NuxtLink class="hero-btn primary" :to="pageData.hero.primaryAction.path">
              {{ pageData.hero.primaryAction.label }}
            </NuxtLink>
            <NuxtLink class="hero-btn" :to="pageData.hero.secondaryAction.path">
              {{ pageData.hero.secondaryAction.label }}
            </NuxtLink>
          </div>
        </div>

        <div class="hero-panel">
          <h3>迁移状态</h3>
          <ul>
            <li>已修复 Uno 容器宽度冲突，支持 PC 与 Mobile 双端</li>
            <li>已补齐旧站全量路由骨架（含动态路由）</li>
            <li>已按模块补齐旧站接口映射与接入入口</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="quick-links lxs-container">
      <NuxtLink
        v-for="item in pageData.quickLinks"
        :key="item.title"
        :to="item.path"
        class="quick-card"
      >
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </NuxtLink>
    </section>

    <section class="section-list lxs-container">
      <article v-for="section in pageData.sections" :key="section.title" class="section-card">
        <header>
          <h2>{{ section.title }}</h2>
          <p>{{ section.subtitle }}</p>
        </header>

        <div class="section-grid">
          <NuxtLink
            v-for="item in section.items"
            :key="item.title"
            :to="item.path"
            class="section-item"
          >
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </NuxtLink>
        </div>
      </article>
    </section>

    <section v-if="homeStore.errorMessage" class="lxs-container">
      <div class="error-box">{{ homeStore.errorMessage }}</div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  padding-bottom: 20px;
}

.hero {
  padding-top: 44px;
  padding-bottom: 34px;
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 22px;
}

.hero-main {
  border-radius: 20px;
  padding: 40px;
  background: linear-gradient(135deg, #0a4ea8 0%, #1d7cf2 55%, #68a8ff 100%);
  color: #fff;
  box-shadow: var(--lxs-shadow);
}

.hero-tag {
  margin: 0;
  font-size: 13px;
  letter-spacing: 0.08em;
  opacity: 0.92;
}

.hero-title {
  margin: 12px 0 0;
  font-size: 36px;
  line-height: 1.3;
}

.hero-subtitle {
  margin: 16px 0 0;
  max-width: 720px;
  line-height: 1.8;
  opacity: 0.95;
}

.hero-actions {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 128px;
  height: 40px;
  border-radius: 10px;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.hero-btn.primary {
  border-color: #fff;
  background: #fff;
  color: #0f4f9f;
  font-weight: 600;
}

.hero-panel {
  border-radius: 20px;
  padding: 24px;
  background: var(--lxs-surface);
  border: 1px solid var(--lxs-border);
  box-shadow: var(--lxs-shadow);
}

.hero-panel h3 {
  margin: 0;
  font-size: 18px;
}

.hero-panel ul {
  margin: 14px 0 0;
  padding-left: 18px;
  color: var(--lxs-text-muted);
  line-height: 1.8;
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.quick-card {
  background: var(--lxs-surface);
  border: 1px solid var(--lxs-border);
  border-radius: 14px;
  padding: 18px;
  box-shadow: var(--lxs-shadow);
}

.quick-card h3 {
  margin: 0;
  font-size: 16px;
  color: var(--lxs-text);
}

.quick-card p {
  margin: 8px 0 0;
  color: var(--lxs-text-muted);
  font-size: 13px;
  line-height: 1.7;
}

.section-list {
  margin-top: 20px;
  display: grid;
  gap: 16px;
}

.section-card {
  border: 1px solid var(--lxs-border);
  border-radius: 18px;
  background: var(--lxs-surface);
  padding: 22px;
  box-shadow: var(--lxs-shadow);
}

.section-card header h2 {
  margin: 0;
  font-size: 22px;
}

.section-card header p {
  margin: 8px 0 0;
  color: var(--lxs-text-muted);
}

.section-grid {
  margin-top: 14px;
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.section-item {
  border-radius: 12px;
  border: 1px solid var(--lxs-border);
  padding: 14px 14px;
  min-height: 82px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.section-item:hover {
  border-color: var(--lxs-primary);
  transform: translateY(-1px);
}

.section-item h4 {
  margin: 0;
  font-size: 15px;
}

.section-item p {
  margin: 8px 0 0;
  color: var(--lxs-text-muted);
  font-size: 13px;
  line-height: 1.6;
}

.error-box {
  margin-top: 16px;
  border-radius: 12px;
  border: 1px solid #fecaca;
  background: #fef2f2;
  color: #b91c1c;
  padding: 12px 14px;
}

@media (max-width: 1100px) {
  .hero-inner {
    grid-template-columns: 1fr;
  }

  .quick-links {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .section-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .hero {
    padding-top: 24px;
    padding-bottom: 22px;
  }

  .hero-main,
  .hero-panel {
    padding: 18px;
    border-radius: 14px;
  }

  .hero-title {
    font-size: 24px;
  }

  .hero-subtitle {
    font-size: 13px;
  }

  .quick-links {
    grid-template-columns: 1fr;
  }

  .section-grid {
    grid-template-columns: 1fr;
  }
}
</style>
