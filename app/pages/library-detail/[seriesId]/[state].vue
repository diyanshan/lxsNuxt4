<script setup lang="ts">
import { fetchLibraryPreviewImages } from '~/api/library'
import type { LibraryBookItem, LibraryPreviewImage, LibraryVersionOption } from '~/types/library'

definePageMeta({
  layout: 'default',
  name: 'library-detail',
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

function toFilterValue(value: string | number | null | undefined) {
  return value === null || value === undefined ? '' : String(value)
}

function normalizeError(error: unknown) {
  if (error instanceof Error)
    return error.message

  if (error && typeof error === 'object' && 'message' in error)
    return String((error as { message?: string }).message || '请求失败')

  return '请求失败'
}

function versionId(option: LibraryVersionOption) {
  return toFilterValue(option.bookVersionId ?? option.id)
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

await useAsyncData(
  () => `library-detail-${seriesId.value}`,
  async () => {
    if (!seriesId.value)
      return null

    await libraryStore.initDetailPage(seriesId.value)
    return true
  },
  {
    watch: [seriesId],
  },
)

const pageTitle = computed(() => {
  if (libraryStore.currentSeriesName)
    return `${libraryStore.currentSeriesName} - 全部版本`

  return '图书资源 - 全部版本'
})

useSeoMeta({
  title: () => pageTitle.value,
  description: '理想书图书资源全部版本页，支持按年级、学科、版本筛选与样书资源预览。',
  keywords: '图书资源,教材版本,样书预览,资源下载',
  ogTitle: () => pageTitle.value,
})

const hasBooks = computed(() => libraryStore.detailBooks.length > 0)

const pageNumbers = computed(() => {
  return buildPageNumbers(libraryStore.detailQuery.page, libraryStore.detailPageCount)
})

const previewVisible = ref(false)
const previewLoading = ref(false)
const previewError = ref('')
const previewTitle = ref('样书预览')
const previewImages = ref<LibraryPreviewImage[]>([])
const previewIndex = ref(0)

const previewCurrent = computed(() => {
  return previewImages.value[previewIndex.value] || null
})

async function onGradeSelect(value: string | number | null = '') {
  await libraryStore.updateDetailFilters({
    gradeId: toFilterValue(value),
    page: 1,
  })
}

async function onSubjectSelect(value: string | number | null = '') {
  await libraryStore.updateDetailFilters({
    subjectId: toFilterValue(value),
    page: 1,
  })
}

async function onVersionSelect(option: LibraryVersionOption | null) {
  await libraryStore.updateDetailFilters({
    bookVersionId: option ? versionId(option) : '',
    page: 1,
  })
}

async function goToPage(page: number) {
  if (page < 1 || page > libraryStore.detailPageCount || page === libraryStore.detailQuery.page)
    return

  await libraryStore.setDetailPage(page)

  if (import.meta.client)
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function openPreview(book: LibraryBookItem) {
  previewVisible.value = true
  previewLoading.value = true
  previewError.value = ''
  previewImages.value = []
  previewIndex.value = 0
  previewTitle.value = book.bookName || '样书预览'

  const imgKey = toFilterValue(book.freeImgId)
  if (!imgKey) {
    previewError.value = '该书暂无可预览资源。'
    previewLoading.value = false
    return
  }

  try {
    const data = await fetchLibraryPreviewImages(imgKey)
    previewImages.value = Array.isArray(data) ? data : []

    if (!previewImages.value.length)
      previewError.value = '该书暂无可预览资源。'
  }
  catch (error) {
    previewError.value = normalizeError(error)
  }
  finally {
    previewLoading.value = false
  }
}

function closePreview() {
  previewVisible.value = false
}

function prevPreview() {
  if (previewIndex.value <= 0)
    return

  previewIndex.value -= 1
}

function nextPreview() {
  if (previewIndex.value >= previewImages.value.length - 1)
    return

  previewIndex.value += 1
}

function toResourceKey(bookId: string | number, resourceName: string, index: number) {
  return `${bookId}-${resourceName}-${index}`
}
</script>

<template>
  <section class="library-detail-page">
    <div class="lxs-container">
      <header class="page-head">
        <p class="crumbs">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <NuxtLink to="/library-list">图书资源</NuxtLink>
          <span>/</span>
          <span>{{ libraryStore.currentSeriesName || '全部版本' }}</span>
        </p>
        <h1>{{ libraryStore.currentSeriesName || '图书资源' }}</h1>
        <p class="subtitle">按年级、学科、版本筛选目标图书，并支持样书预览和增值资源下载。</p>
      </header>

      <section class="filter-card">
        <div class="filter-row">
          <span class="filter-label">年级</span>
          <div class="filter-actions">
            <button
              type="button"
              class="filter-chip"
              :class="{ active: !libraryStore.detailQuery.gradeId }"
              @click="onGradeSelect('')"
            >
              全部
            </button>
            <button
              v-for="item in libraryStore.gradeOptions"
              :key="`grade-${item.gradeId}`"
              type="button"
              class="filter-chip"
              :class="{ active: libraryStore.detailQuery.gradeId === toFilterValue(item.gradeId) }"
              @click="onGradeSelect(item.gradeId)"
            >
              {{ item.gradeName }}
            </button>
          </div>
        </div>

        <div class="filter-row">
          <span class="filter-label">学科</span>
          <div class="filter-actions">
            <button
              type="button"
              class="filter-chip"
              :class="{ active: !libraryStore.detailQuery.subjectId }"
              @click="onSubjectSelect('')"
            >
              全部
            </button>
            <button
              v-for="item in libraryStore.subjectOptions"
              :key="`subject-${item.subjectId}`"
              type="button"
              class="filter-chip"
              :class="{ active: libraryStore.detailQuery.subjectId === toFilterValue(item.subjectId) }"
              @click="onSubjectSelect(item.subjectId)"
            >
              {{ item.subjectName }}
            </button>
          </div>
        </div>

        <div class="filter-row">
          <span class="filter-label">版本</span>
          <div class="filter-actions">
            <button
              type="button"
              class="filter-chip"
              :class="{ active: !libraryStore.detailQuery.bookVersionId }"
              @click="onVersionSelect(null)"
            >
              全部
            </button>
            <button
              v-for="item in libraryStore.versionOptions"
              :key="`version-${versionId(item)}`"
              type="button"
              class="filter-chip"
              :class="{ active: libraryStore.detailQuery.bookVersionId === versionId(item) }"
              @click="onVersionSelect(item)"
            >
              {{ item.bookVersion }}
            </button>
          </div>
        </div>
      </section>

      <p class="meta-text">共 {{ libraryStore.detailTotal }} 本图书</p>
      <p v-if="libraryStore.errorMessage" class="error-msg">{{ libraryStore.errorMessage }}</p>

      <section v-if="libraryStore.detailLoading" class="loading-panel">
        正在加载图书列表...
      </section>

      <section v-else-if="hasBooks" class="book-grid">
        <article
          v-for="item in libraryStore.detailBooks"
          :key="`book-${item.id}`"
          class="book-card"
        >
          <div class="book-cover">
            <img :src="item.newBookPicUrl || '/favicon.ico'" :alt="item.bookName">
          </div>

          <h3>{{ item.bookName }}</h3>

          <div class="book-actions">
            <button
              v-if="item.freeImgId"
              type="button"
              class="action-btn"
              @click="openPreview(item)"
            >
              样书预览
            </button>
            <a
              class="action-btn"
              href="https://lixiangshu.tmall.com/"
              target="_blank"
              rel="noreferrer"
            >
              购买图书
            </a>
          </div>

          <div
            v-if="item.bookIncrementResourceList && item.bookIncrementResourceList.length"
            class="download-list"
          >
            <a
              v-for="(resource, index) in item.bookIncrementResourceList"
              :key="toResourceKey(item.id, resource.resourceTypeName, index)"
              class="download-item"
              :href="resource.zipUrl"
              target="_blank"
              rel="noreferrer"
            >
              {{ resource.resourceTypeName }}
            </a>
          </div>
        </article>
      </section>

      <section v-else class="empty-panel">
        当前筛选条件下暂无图书资源。
      </section>

      <footer v-if="hasBooks" class="footer-actions">
        <NuxtLink class="back-link" to="/library-list">返回书系</NuxtLink>

        <div class="pagination">
          <button
            type="button"
            class="pager-btn"
            :disabled="libraryStore.detailQuery.page <= 1"
            @click="goToPage(libraryStore.detailQuery.page - 1)"
          >
            上一页
          </button>

          <button
            v-for="page in pageNumbers"
            :key="`detail-page-${page}`"
            type="button"
            class="pager-btn"
            :class="{ current: page === libraryStore.detailQuery.page, dot: page === 0 }"
            :disabled="page === 0"
            @click="page > 0 && goToPage(page)"
          >
            {{ page === 0 ? '...' : page }}
          </button>

          <button
            type="button"
            class="pager-btn"
            :disabled="libraryStore.detailQuery.page >= libraryStore.detailPageCount"
            @click="goToPage(libraryStore.detailQuery.page + 1)"
          >
            下一页
          </button>
        </div>
      </footer>
    </div>

    <div v-if="previewVisible" class="preview-mask" @click.self="closePreview">
      <div class="preview-dialog">
        <header class="preview-head">
          <h4>{{ previewTitle }}</h4>
          <button type="button" class="close-btn" @click="closePreview">关闭</button>
        </header>

        <div class="preview-body">
          <p v-if="previewLoading" class="preview-tip">预览加载中...</p>
          <p v-else-if="previewError" class="preview-tip error">{{ previewError }}</p>

          <template v-else-if="previewCurrent">
            <img class="preview-image" :src="previewCurrent.imgUrl" alt="样书预览">
            <div class="preview-controls">
              <button
                type="button"
                class="pager-btn"
                :disabled="previewIndex <= 0"
                @click="prevPreview"
              >
                上一页
              </button>
              <span>{{ previewIndex + 1 }} / {{ previewImages.length }}</span>
              <button
                type="button"
                class="pager-btn"
                :disabled="previewIndex >= previewImages.length - 1"
                @click="nextPreview"
              >
                下一页
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.library-detail-page {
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

.book-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.book-card {
  border-radius: 14px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 12px;
  display: grid;
  align-content: start;
  gap: 10px;
}

.book-cover {
  border-radius: 10px;
  border: 1px solid var(--lxs-border);
  overflow: hidden;
  aspect-ratio: 3 / 4;
  background: #fff;
}

.book-cover img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.book-card h3 {
  margin: 0;
  min-height: 40px;
  font-size: 13px;
  line-height: 1.5;
}

.book-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.action-btn {
  flex: 1;
  min-width: 82px;
  border-radius: 8px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text);
  font-size: 12px;
  line-height: 1;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.action-btn:hover {
  border-color: var(--lxs-primary);
  color: var(--lxs-primary);
}

.download-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.download-item {
  border-radius: 999px;
  border: 1px solid var(--lxs-border);
  background: color-mix(in srgb, var(--lxs-primary) 8%, var(--lxs-surface));
  color: var(--lxs-primary);
  padding: 5px 9px;
  font-size: 11px;
}

.download-item:hover {
  background: color-mix(in srgb, var(--lxs-primary) 16%, var(--lxs-surface));
}

.footer-actions {
  margin-top: 18px;
  display: grid;
  gap: 12px;
}

.back-link {
  width: fit-content;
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

.pagination {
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

.preview-mask {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.72);
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.preview-dialog {
  width: min(980px, 100%);
  max-height: calc(100vh - 32px);
  border-radius: 14px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
}

.preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--lxs-border);
}

.preview-head h4 {
  margin: 0;
  font-size: 14px;
}

.close-btn {
  border: 1px solid var(--lxs-border);
  border-radius: 8px;
  background: var(--lxs-surface);
  color: var(--lxs-text);
  height: 32px;
  padding: 0 12px;
  cursor: pointer;
}

.preview-body {
  padding: 14px;
  overflow: auto;
  display: grid;
  gap: 12px;
}

.preview-tip {
  margin: 0;
  color: var(--lxs-text-muted);
  text-align: center;
}

.preview-tip.error {
  color: #dc2626;
}

.preview-image {
  max-width: 100%;
  margin: 0 auto;
  display: block;
}

.preview-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.preview-controls span {
  color: var(--lxs-text-muted);
  font-size: 12px;
}

@media (max-width: 1160px) {
  .book-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 980px) {
  .filter-row {
    grid-template-columns: 1fr;
  }

  .filter-label {
    padding-top: 0;
  }

  .book-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .page-head h1 {
    font-size: 24px;
  }

  .book-grid {
    grid-template-columns: 1fr;
  }
}
</style>
