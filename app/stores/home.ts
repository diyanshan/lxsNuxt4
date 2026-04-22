import { defineStore } from 'pinia'
import { getHomePageData } from '~/api/home'
import type { HomePageData } from '~/types/home'

const defaultHomeData: HomePageData = {
  hero: {
    tagline: '理想书 · 理想树教育生态',
    title: '面向教师与学校的教研教学服务平台',
    subtitle: '覆盖图书资源、在线教育、名师教研与教师成长服务，先完成 Nuxt4 基础架构落地。',
    primaryAction: {
      label: '进入图书资源',
      path: '/library-list',
    },
    secondaryAction: {
      label: '名师教研',
      path: '/teacher-list',
    },
  },
  quickLinks: [],
  sections: [],
}

export const useHomeStore = defineStore('home', () => {
  const pageData = ref<HomePageData>(defaultHomeData)
  const loading = ref(false)
  const loaded = ref(false)
  const errorMessage = ref('')

  async function fetchHomePageData() {
    if (loading.value)
      return

    loading.value = true
    errorMessage.value = ''

    try {
      const data = await getHomePageData()
      pageData.value = data
      loaded.value = true
    }
    catch (error) {
      errorMessage.value = error instanceof Error ? error.message : '首页数据加载失败'
    }
    finally {
      loading.value = false
    }
  }

  return {
    pageData,
    loading,
    loaded,
    errorMessage,
    fetchHomePageData,
  }
})
