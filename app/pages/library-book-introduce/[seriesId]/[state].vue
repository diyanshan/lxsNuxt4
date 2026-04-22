<script setup lang="ts">
definePageMeta({
  layout: 'default',
  name: 'library-book-introduce',
})

const route = useRoute()
const libraryStore = useLibraryStore()

const routeParams = computed(() => route.params as Record<string, string | string[] | undefined>)

function routeParam(name: string) {
  const value = routeParams.value[name]
  if (Array.isArray(value))
    return value[0] || ''

  return value || ''
}

const seriesId = computed(() => String(routeParam('seriesId')))

await useAsyncData(
  () => `library-intro-${seriesId.value}`,
  async () => {
    if (!seriesId.value)
      return null

    await libraryStore.fetchSeriesIntroById(seriesId.value)
    return true
  },
  {
    watch: [seriesId],
  },
)

const introData = computed(() => libraryStore.seriesIntro)

const pageTitle = computed(() => {
  if (introData.value?.lingName)
    return `${introData.value.lingName} - 图书介绍`

  return '图书介绍'
})

useSeoMeta({
  title: () => pageTitle.value,
  description: '理想书图书介绍页，展示书系详情与图文介绍内容。',
  keywords: '图书介绍,书系介绍,理想书',
  ogTitle: () => pageTitle.value,
})

const introHtml = computed(() => introData.value?.bookLingSynopsis || '')
</script>

<template>
  <section class="library-intro-page">
    <div class="lxs-container">
      <header class="page-head">
        <p class="crumbs">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <NuxtLink to="/library-list">图书资源</NuxtLink>
          <span>/</span>
          <span>{{ introData?.lingName || '图书介绍' }}</span>
        </p>
        <h1>{{ introData?.lingName || '图书介绍' }}</h1>
        <p class="subtitle">查看书系介绍与图文详情内容。</p>
      </header>

      <p v-if="libraryStore.errorMessage" class="error-msg">{{ libraryStore.errorMessage }}</p>

      <section v-if="libraryStore.introLoading" class="loading-panel">
        正在加载图书介绍...
      </section>

      <section v-else-if="introData" class="intro-card">
        <p v-if="introData.bookLingLocation" class="meta-chip">{{ introData.bookLingLocation }}</p>
        <p v-if="introData.brief" class="brief">{{ introData.brief }}</p>

        <article v-if="introHtml" class="intro-html" v-html="introHtml" />
        <p v-else class="empty-tip">当前书系暂无图文介绍内容。</p>
      </section>

      <section v-else class="empty-panel">
        暂未获取到该书系介绍信息。
      </section>

      <div class="back-row">
        <NuxtLink class="back-link" to="/library-list">返回书系</NuxtLink>
        <NuxtLink
          v-if="seriesId"
          class="back-link"
          :to="`/library-detail/${seriesId}/0`"
        >
          查看全部版本
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.library-intro-page {
  padding-top: 24px;
}

.page-head {
  border-radius: 16px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 18px 20px;
}

.crumbs {
  margin: 0;
  display: flex;
  gap: 8px;
  font-size: 12px;
  color: var(--lxs-text-muted);
}

.crumbs a:hover {
  color: var(--lxs-primary);
}

.page-head h1 {
  margin: 12px 0 0;
  font-size: 28px;
}

.subtitle {
  margin: 10px 0 0;
  color: var(--lxs-text-muted);
}

.error-msg {
  margin: 10px 0 0;
  color: #dc2626;
  font-size: 13px;
}

.loading-panel,
.empty-panel {
  margin-top: 14px;
  border-radius: 14px;
  border: 1px dashed var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text-muted);
  padding: 24px;
  text-align: center;
}

.intro-card {
  margin-top: 14px;
  border-radius: 16px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 18px;
}

.meta-chip {
  margin: 0;
  display: inline-flex;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lxs-primary) 10%, var(--lxs-surface));
  color: var(--lxs-primary);
  padding: 6px 10px;
  font-size: 12px;
}

.brief {
  margin: 12px 0 0;
  line-height: 1.8;
  color: var(--lxs-text-muted);
}

.intro-html {
  margin-top: 14px;
  line-height: 1.9;
}

.intro-html :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 0 auto 12px;
}

.empty-tip {
  margin: 12px 0 0;
  color: var(--lxs-text-muted);
}

.back-row {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.back-link {
  border-radius: 10px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text);
  padding: 10px 12px;
  font-size: 13px;
}

.back-link:hover {
  color: var(--lxs-primary);
  border-color: var(--lxs-primary);
}

@media (max-width: 680px) {
  .page-head h1 {
    font-size: 24px;
  }

  .back-link {
    width: 100%;
    text-align: center;
  }
}
</style>
