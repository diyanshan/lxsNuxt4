import { defineStore } from 'pinia'
import {
  fetchLibraryBooks,
  fetchLibraryCategoryData,
  fetchLibrarySeriesIntro,
  fetchLibrarySeriesList,
  fetchLibrarySubjectBySeries,
  fetchLibraryVersions,
} from '~/api/library'
import type {
  LibraryBookItem,
  LibraryBookListParams,
  LibraryCategoryData,
  LibraryGradeOption,
  LibrarySeriesIntroData,
  LibrarySeriesItem,
  LibrarySeriesListParams,
  LibrarySubjectOption,
  LibraryVersionOption,
} from '~/types/library'

function createDefaultCategoryData(): LibraryCategoryData {
  return {
    studyPhaseList: [],
    secondCategoryList: [],
    firstCategoryList: [],
  }
}

const defaultListQuery: LibrarySeriesListParams = {
  pageNum: 1,
  pageSize: 10,
  studyPhase: '',
  secondCategory: '',
  firstCategory: '',
}

const defaultDetailQuery: LibraryBookListParams = {
  lingId: '',
  page: 1,
  limit: 20,
  gradeId: '',
  subjectId: '',
  bookVersionId: '',
}

function normalizeError(error: unknown) {
  if (error instanceof Error)
    return error.message

  if (error && typeof error === 'object' && 'message' in error)
    return String((error as { message?: string }).message || '请求失败')

  return '请求失败'
}

function toNumber(value: unknown, fallback = 0) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

function resolveVersionId(option: LibraryVersionOption) {
  return String(option.bookVersionId ?? option.id ?? '')
}

function normalizeVersionOptions(list: LibraryVersionOption[] | null | undefined) {
  return (list || []).map((item) => {
    const resolvedId = resolveVersionId(item)
    return {
      ...item,
      bookVersionId: resolvedId,
      id: item.id ?? resolvedId,
    }
  })
}

export const useLibraryStore = defineStore('library', () => {
  const categoryData = ref<LibraryCategoryData>(createDefaultCategoryData())
  const listQuery = reactive<LibrarySeriesListParams>({ ...defaultListQuery })
  const seriesList = ref<LibrarySeriesItem[]>([])
  const listTotal = ref(0)
  const listLoading = ref(false)

  const currentSeriesId = ref('')
  const currentSeriesName = ref('')
  const gradeOptions = ref<LibraryGradeOption[]>([])
  const subjectOptions = ref<LibrarySubjectOption[]>([])
  const versionOptions = ref<LibraryVersionOption[]>([])
  const detailQuery = reactive<LibraryBookListParams>({ ...defaultDetailQuery })
  const detailBooks = ref<LibraryBookItem[]>([])
  const detailTotal = ref(0)
  const detailLoading = ref(false)

  const seriesIntro = ref<LibrarySeriesIntroData | null>(null)
  const introLoading = ref(false)

  const errorMessage = ref('')

  const listPageCount = computed(() => {
    return Math.max(1, Math.ceil(listTotal.value / Math.max(1, listQuery.pageSize)))
  })

  const detailPageCount = computed(() => {
    return Math.max(1, Math.ceil(detailTotal.value / Math.max(1, detailQuery.limit)))
  })

  async function fetchCategoryData() {
    try {
      const data = await fetchLibraryCategoryData(listQuery.studyPhase)
      categoryData.value = data || createDefaultCategoryData()
    }
    catch (error) {
      categoryData.value = createDefaultCategoryData()
      errorMessage.value = normalizeError(error)
    }
  }

  async function fetchSeriesData() {
    listLoading.value = true
    errorMessage.value = ''

    try {
      const data = await fetchLibrarySeriesList({ ...listQuery })
      seriesList.value = Array.isArray(data?.result) ? data.result : []
      listTotal.value = toNumber(data?.total, 0)
    }
    catch (error) {
      seriesList.value = []
      listTotal.value = 0
      errorMessage.value = normalizeError(error)
    }
    finally {
      listLoading.value = false
    }
  }

  async function initListPage() {
    await fetchCategoryData()
    await fetchSeriesData()
  }

  async function updateListFilters(partial: Partial<LibrarySeriesListParams>) {
    const hasStudyPhase = Object.prototype.hasOwnProperty.call(partial, 'studyPhase')

    if (hasStudyPhase) {
      listQuery.studyPhase = partial.studyPhase || ''
      listQuery.secondCategory = ''
      listQuery.firstCategory = ''
      listQuery.pageNum = 1
      await fetchCategoryData()
    }

    if (Object.prototype.hasOwnProperty.call(partial, 'secondCategory')) {
      listQuery.secondCategory = partial.secondCategory || ''

      if (!Object.prototype.hasOwnProperty.call(partial, 'firstCategory'))
        listQuery.firstCategory = ''
    }

    if (Object.prototype.hasOwnProperty.call(partial, 'firstCategory'))
      listQuery.firstCategory = partial.firstCategory || ''

    if (Object.prototype.hasOwnProperty.call(partial, 'pageNum'))
      listQuery.pageNum = toNumber(partial.pageNum, 1)

    await fetchSeriesData()
  }

  async function setListPage(pageNum: number) {
    const nextPage = Math.min(Math.max(pageNum, 1), listPageCount.value)
    listQuery.pageNum = nextPage
    await fetchSeriesData()
  }

  function resetDetailState(seriesId: string) {
    currentSeriesId.value = seriesId
    detailQuery.lingId = seriesId
    detailQuery.page = 1
    detailQuery.gradeId = ''
    detailQuery.subjectId = ''
    detailQuery.bookVersionId = ''
    detailBooks.value = []
    detailTotal.value = 0

    gradeOptions.value = []
    subjectOptions.value = []
    versionOptions.value = []
  }

  async function fetchDetailMeta(seriesId: string) {
    const [subjectData, versions] = await Promise.all([
      fetchLibrarySubjectBySeries(seriesId),
      fetchLibraryVersions(seriesId),
    ])

    currentSeriesName.value = subjectData?.lingName || currentSeriesName.value
    gradeOptions.value = subjectData?.grade || []
    subjectOptions.value = subjectData?.subject || []
    versionOptions.value = normalizeVersionOptions(versions)
  }

  async function fetchDetailBooks() {
    detailLoading.value = true
    errorMessage.value = ''

    try {
      const data = await fetchLibraryBooks({ ...detailQuery })
      detailBooks.value = Array.isArray(data?.result) ? data.result : []
      detailTotal.value = toNumber(data?.total, 0)

      if (data?.lingName)
        currentSeriesName.value = data.lingName
    }
    catch (error) {
      detailBooks.value = []
      detailTotal.value = 0
      errorMessage.value = normalizeError(error)
    }
    finally {
      detailLoading.value = false
    }
  }

  async function initDetailPage(seriesId: string) {
    if (!seriesId)
      return

    resetDetailState(seriesId)

    try {
      await fetchDetailMeta(seriesId)
    }
    catch (error) {
      errorMessage.value = normalizeError(error)
    }

    await fetchDetailBooks()
  }

  async function updateDetailFilters(partial: Partial<LibraryBookListParams>) {
    const hasGrade = Object.prototype.hasOwnProperty.call(partial, 'gradeId')
    const hasSubject = Object.prototype.hasOwnProperty.call(partial, 'subjectId')
    const hasVersion = Object.prototype.hasOwnProperty.call(partial, 'bookVersionId')

    if (hasGrade)
      detailQuery.gradeId = partial.gradeId || ''

    if (hasSubject)
      detailQuery.subjectId = partial.subjectId || ''

    if (hasVersion)
      detailQuery.bookVersionId = partial.bookVersionId || ''

    if (Object.prototype.hasOwnProperty.call(partial, 'page')) {
      detailQuery.page = toNumber(partial.page, 1)
    }
    else if (hasGrade || hasSubject || hasVersion) {
      detailQuery.page = 1
    }

    await fetchDetailBooks()
  }

  async function setDetailPage(page: number) {
    const nextPage = Math.min(Math.max(page, 1), detailPageCount.value)
    detailQuery.page = nextPage
    await fetchDetailBooks()
  }

  async function fetchSeriesIntroById(seriesId: string) {
    if (!seriesId)
      return

    introLoading.value = true
    errorMessage.value = ''

    try {
      const data = await fetchLibrarySeriesIntro(seriesId)
      seriesIntro.value = data || null

      if (data?.lingName)
        currentSeriesName.value = data.lingName
    }
    catch (error) {
      seriesIntro.value = null
      errorMessage.value = normalizeError(error)
    }
    finally {
      introLoading.value = false
    }
  }

  return {
    categoryData,
    listQuery,
    seriesList,
    listTotal,
    listLoading,
    listPageCount,

    currentSeriesId,
    currentSeriesName,
    gradeOptions,
    subjectOptions,
    versionOptions,
    detailQuery,
    detailBooks,
    detailTotal,
    detailLoading,
    detailPageCount,

    seriesIntro,
    introLoading,
    errorMessage,

    initListPage,
    updateListFilters,
    setListPage,

    initDetailPage,
    updateDetailFilters,
    setDetailPage,

    fetchSeriesIntroById,
  }
})
