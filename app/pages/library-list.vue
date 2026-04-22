<script setup lang="ts">
import type { LibraryFilterOption, LibrarySeriesItem } from '~/types/library'

definePageMeta({
  layout: 'default',
  name: 'library-list',
})

const libraryStore = useLibraryStore()

function toFilterValue(value: string | number | null | undefined) {
  return value === null || value === undefined ? '' : String(value)
}

function toFlag(value: unknown) {
  if (typeof value === 'number')
    return value > 0

  return Boolean(value)
}

function buildPageNumbers(current: number, total: number) {
  if (total <= 7)
    return Array.from({ length: total }, (_, index) => index + 1)

  if (current <= 4)
    return [1, 2, 3, 4, 5, 0, total]

  if (current >= total - 3)
    return [1, 0, total - 4, total - 3, total - 2, total - 1, total]

  return [1, 0, current - 1, current, current + 1, 0, total]
}

await useAsyncData('library-list-page', async () => {
  await libraryStore.initListPage()
  return true
})

usePageSeo({
  title: '图书资源',
  description: '理想书图书资源列表，支持按学段、类别、图书品牌筛选查看。',
  keywords: '图书资源,理想书,教材教辅',
})

const hasSeries = computed(() => libraryStore.seriesList.length > 0)

const pageNumbers = computed(() => {
  return buildPageNumbers(libraryStore.listQuery.pageNum, libraryStore.listPageCount)
})

async function onStudyPhaseSelect(value: string | number | null = '') {
  await libraryStore.updateListFilters({
    studyPhase: toFilterValue(value),
    pageNum: 1,
  })
}

async function onSecondCategorySelect(value: string | number | null = '') {
  await libraryStore.updateListFilters({
    secondCategory: toFilterValue(value),
    firstCategory: '',
    pageNum: 1,
  })
}

async function onFirstCategorySelect(value: string | number | null = '') {
  await libraryStore.updateListFilters({
    firstCategory: toFilterValue(value),
    pageNum: 1,
  })
}

async function goToPage(page: number) {
  if (page < 1 || page > libraryStore.listPageCount || page === libraryStore.listQuery.pageNum)
    return

  await libraryStore.setListPage(page)

  if (import.meta.client)
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

function toDetailPath(item: LibrarySeriesItem) {
  return `/library-detail/${item.id}/0`
}

function toIntroducePath(item: LibrarySeriesItem) {
  return `/library-book-introduce/${item.id}/0`
}

function filterKey(option: LibraryFilterOption) {
  return toFilterValue(option.id)
}

function filterLabel(option: LibraryFilterOption) {
  return option.levelName || '-'
}
</script>

<template>
  <section class="library-page">
    <div class="lxs-container">
      <header class="page-head">
        <p class="crumbs">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <span>图书资源</span>
        </p>
        <h1>图书资源</h1>
        <p class="subtitle">按学段、类别和书系快速定位图书资源。</p>
      </header>

      <section class="filter-card">
        <div class="filter-row">
          <span class="filter-label">学段</span>
          <div class="filter-actions">
            <button
              type="button"
              class="filter-chip"
              :class="{ active: !libraryStore.listQuery.studyPhase }"
              @click="onStudyPhaseSelect('')"
            >
              全部
            </button>
            <button
              v-for="item in libraryStore.categoryData.studyPhaseList"
              :key="`study-${filterKey(item)}`"
              type="button"
              class="filter-chip"
              :class="{ active: libraryStore.listQuery.studyPhase === filterKey(item) }"
              @click="onStudyPhaseSelect(item.id)"
            >
              {{ filterLabel(item) }}
            </button>
          </div>
        </div>

        <div class="filter-row">
          <span class="filter-label">类别</span>
          <div class="filter-actions">
            <button
              type="button"
              class="filter-chip"
              :class="{ active: !libraryStore.listQuery.secondCategory }"
              @click="onSecondCategorySelect('')"
            >
              全部
            </button>
            <button
              v-for="item in libraryStore.categoryData.secondCategoryList"
              :key="`category-${filterKey(item)}`"
              type="button"
              class="filter-chip"
              :class="{ active: libraryStore.listQuery.secondCategory === filterKey(item) }"
              @click="onSecondCategorySelect(item.id)"
            >
              {{ filterLabel(item) }}
            </button>
          </div>
        </div>

        <div class="filter-row">
          <span class="filter-label">图书</span>
          <div class="filter-actions">
            <button
              type="button"
              class="filter-chip"
              :class="{ active: !libraryStore.listQuery.firstCategory }"
              @click="onFirstCategorySelect('')"
            >
              全部
            </button>
            <button
              v-for="item in libraryStore.categoryData.firstCategoryList"
              :key="`book-${filterKey(item)}`"
              type="button"
              class="filter-chip"
              :class="{ active: libraryStore.listQuery.firstCategory === filterKey(item) }"
              @click="onFirstCategorySelect(item.id)"
            >
              {{ filterLabel(item) }}
            </button>
          </div>
        </div>
      </section>

      <p class="meta-text">共 {{ libraryStore.listTotal }} 套书系</p>
      <p v-if="libraryStore.errorMessage" class="error-msg">{{ libraryStore.errorMessage }}</p>

      <section v-if="libraryStore.listLoading" class="loading-panel">
        正在加载图书书系...
      </section>

      <section v-else-if="hasSeries" class="series-list">
        <article
          v-for="item in libraryStore.seriesList"
          :key="`series-${item.id}`"
          class="series-card"
        >
          <div class="series-cover">
            <img :src="item.lingIcon || '/favicon.ico'" :alt="item.lingName">
          </div>

          <div class="series-main">
            <h2>{{ item.lingName }}</h2>
            <p v-if="item.bookLingLocation" class="series-location">{{ item.bookLingLocation }}</p>
            <p class="series-brief">{{ item.brief || '暂无书系简介。' }}</p>

            <div class="series-actions">
              <NuxtLink
                v-if="toFlag(item.lingSynopsisFlag)"
                class="action-btn"
                :to="toIntroducePath(item)"
              >
                图书介绍
              </NuxtLink>
              <a
                v-if="item.videoUrl"
                class="action-btn"
                :href="item.videoUrl"
                target="_blank"
                rel="noreferrer"
              >
                视频介绍
              </a>
              <a
                v-if="item.accretionUrl"
                class="action-btn"
                :href="item.accretionUrl"
                target="_blank"
                rel="noreferrer"
              >
                必刷增值
              </a>
              <NuxtLink class="action-btn primary" :to="toDetailPath(item)">
                查看全部版本
              </NuxtLink>
            </div>
          </div>
        </article>
      </section>

      <section v-else class="empty-panel">
        暂无匹配图书，请调整筛选条件。
      </section>

      <footer v-if="hasSeries" class="pagination">
        <button
          type="button"
          class="pager-btn"
          :disabled="libraryStore.listQuery.pageNum <= 1"
          @click="goToPage(libraryStore.listQuery.pageNum - 1)"
        >
          上一页
        </button>

        <button
          v-for="page in pageNumbers"
          :key="`page-${page}`"
          type="button"
          class="pager-btn"
          :class="{ current: page === libraryStore.listQuery.pageNum, dot: page === 0 }"
          :disabled="page === 0"
          @click="page > 0 && goToPage(page)"
        >
          {{ page === 0 ? '...' : page }}
        </button>

        <button
          type="button"
          class="pager-btn"
          :disabled="libraryStore.listQuery.pageNum >= libraryStore.listPageCount"
          @click="goToPage(libraryStore.listQuery.pageNum + 1)"
        >
          下一页
        </button>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.library-page {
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

.filter-card {
  margin-top: 14px;
  border-radius: 16px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 16px;
  display: grid;
  gap: 14px;
}

.filter-row {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 10px;
}

.filter-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--lxs-text);
  padding-top: 8px;
}

.filter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-chip {
  border-radius: 999px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text-muted);
  padding: 7px 12px;
  font-size: 12px;
  cursor: pointer;
}

.filter-chip:hover {
  border-color: var(--lxs-primary);
  color: var(--lxs-primary);
}

.filter-chip.active {
  border-color: var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
}

.meta-text {
  margin: 14px 0 0;
  font-size: 13px;
  color: var(--lxs-text-muted);
}

.error-msg {
  margin: 8px 0 0;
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

.series-list {
  margin-top: 14px;
  display: grid;
  gap: 12px;
}

.series-card {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 16px;
  border-radius: 16px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 16px;
}

.series-cover {
  border-radius: 12px;
  border: 1px solid var(--lxs-border);
  background: #fff;
  overflow: hidden;
  aspect-ratio: 4 / 3;
}

.series-cover img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.series-main h2 {
  margin: 0;
  font-size: 22px;
}

.series-location {
  margin: 8px 0 0;
  display: inline-flex;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lxs-primary) 10%, var(--lxs-surface));
  color: var(--lxs-primary);
  padding: 5px 10px;
  font-size: 12px;
}

.series-brief {
  margin: 10px 0 0;
  color: var(--lxs-text-muted);
  line-height: 1.8;
}

.series-actions {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.action-btn {
  border-radius: 10px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text);
  font-size: 13px;
  line-height: 1;
  padding: 10px 12px;
}

.action-btn:hover {
  border-color: var(--lxs-primary);
  color: var(--lxs-primary);
}

.action-btn.primary {
  border-color: var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
}

.pagination {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.pager-btn {
  min-width: 38px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text);
  font-size: 12px;
  cursor: pointer;
  padding: 0 10px;
}

.pager-btn:hover:not(:disabled) {
  border-color: var(--lxs-primary);
  color: var(--lxs-primary);
}

.pager-btn.current {
  border-color: var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
}

.pager-btn.dot {
  cursor: default;
}

.pager-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 980px) {
  .filter-row {
    grid-template-columns: 1fr;
  }

  .filter-label {
    padding-top: 0;
  }

  .series-card {
    grid-template-columns: 1fr;
  }

  .series-cover {
    aspect-ratio: 16 / 9;
  }

  .series-main h2 {
    font-size: 20px;
  }
}

@media (max-width: 680px) {
  .page-head h1 {
    font-size: 24px;
  }

  .action-btn {
    width: 100%;
    text-align: center;
  }
}
</style>
