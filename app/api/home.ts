import * as lxsHomeApi from '~/api/lixiangshu/home'
import type { HomePageData } from '~/types/home'
import type { ApiEnvelope } from './http'

type ApiCode = string | number

type EnvelopeLike<T> =
  | ApiEnvelope<T>
  | {
    code?: ApiCode
    message?: string
    data?: T
  }
  | T

interface LegacyBookButton {
  id: string | number
  levelName: string
}

interface LegacyPopularSeries {
  id: string | number
  lingName: string
  brief?: string | null
}

interface LegacyRecommendInfo {
  id: string | number
  title: string
  remarks?: string | null
  infoTypeName?: string | null
}

function isSuccessCode(code: ApiCode | undefined) {
  if (code === undefined || code === null)
    return true

  const normalized = String(code)
  return normalized === '1' || normalized === '0' || normalized === '200'
}

function unwrapResponse<T>(payload: EnvelopeLike<T>): T {
  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>

    if ('code' in record && !isSuccessCode(record.code as ApiCode))
      throw new Error(String(record.message || '请求失败'))

    if ('data' in record)
      return record.data as T
  }

  return payload as T
}

async function requestLxs<T>(request: () => Promise<EnvelopeLike<T>>) {
  const payload = await request()
  return unwrapResponse(payload)
}

export async function getHomePageData(): Promise<HomePageData> {
  const [buttonList, popularList, recommendList] = await Promise.all([
    requestLxs<LegacyBookButton[]>(() => lxsHomeApi.findButtonList() as Promise<EnvelopeLike<LegacyBookButton[]>>),
    requestLxs<LegacyPopularSeries[]>(() => lxsHomeApi.popularBookList() as Promise<EnvelopeLike<LegacyPopularSeries[]>>),
    requestLxs<LegacyRecommendInfo[]>(() => lxsHomeApi.recInfo() as Promise<EnvelopeLike<LegacyRecommendInfo[]>>),
  ])

  return {
    hero: {
      tagline: '理想书 · 理想树教育生态',
      title: '面向教师与学校的教研教学服务平台',
      subtitle: '覆盖图书资源、在线教育、名师教研与教师成长服务，已切换为真实接口数据链路。',
      primaryAction: {
        label: '进入图书资源',
        path: '/library-list',
      },
      secondaryAction: {
        label: '名师教研',
        path: '/teacher-list',
      },
    },
    quickLinks: (buttonList || []).slice(0, 8).map(item => ({
      title: item.levelName,
      desc: `图书资源分类：${item.levelName}`,
      path: '/library-list',
    })),
    sections: [
      {
        title: '热销图书',
        subtitle: '来自线上真实接口的热门书系。',
        items: (popularList || []).slice(0, 6).map(item => ({
          title: item.lingName,
          desc: item.brief || '点击查看该书系全部版本。',
          path: `/library-detail/${item.id}/0`,
        })),
      },
      {
        title: '集团动态',
        subtitle: '官网资讯推荐内容。',
        items: (recommendList || []).slice(0, 6).map(item => ({
          title: item.title,
          desc: item.remarks || item.infoTypeName || '点击查看资讯详情。',
          path: `/about-advice-detail/${item.id}`,
        })),
      },
    ],
  }
}
