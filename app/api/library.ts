import type { ApiEnvelope } from '~/api/http'
import * as lxsLibraryApi from '~/api/lixiangshu/library'
import type {
  LibraryBookListParams,
  LibraryBookListResult,
  LibraryCategoryData,
  LibraryPreviewImage,
  LibrarySeriesIntroData,
  LibrarySeriesListParams,
  LibrarySeriesListResult,
  LibrarySubjectBySeriesResult,
  LibraryVersionOption,
} from '~/types/library'

type ApiCode = string | number

type EnvelopeLike<T> =
  | ApiEnvelope<T>
  | {
    code?: ApiCode
    message?: string
    data?: T
  }
  | T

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

export async function fetchLibraryCategoryData(studyPhase: string) {
  return await requestLxs<LibraryCategoryData>(
    () => lxsLibraryApi.getCategory({ studyPhase }) as Promise<EnvelopeLike<LibraryCategoryData>>,
  )
}

export async function fetchLibrarySeriesList(params: LibrarySeriesListParams) {
  return await requestLxs<LibrarySeriesListResult>(
    () => lxsLibraryApi.findBookSeriesList(params) as Promise<EnvelopeLike<LibrarySeriesListResult>>,
  )
}

export async function fetchLibrarySubjectBySeries(lingId: string) {
  return await requestLxs<LibrarySubjectBySeriesResult>(
    () => lxsLibraryApi.findSubjectByLingId({ lingId }) as Promise<EnvelopeLike<LibrarySubjectBySeriesResult>>,
  )
}

export async function fetchLibraryVersions(bookSeriesId: string) {
  return await requestLxs<LibraryVersionOption[]>(
    () => lxsLibraryApi.findBookVersion({ bookSeriesId }) as Promise<EnvelopeLike<LibraryVersionOption[]>>,
  )
}

export async function fetchLibraryBooks(params: LibraryBookListParams) {
  return await requestLxs<LibraryBookListResult>(
    () => lxsLibraryApi.findBookList(params) as Promise<EnvelopeLike<LibraryBookListResult>>,
  )
}

export async function fetchLibrarySeriesIntro(bookSeriesId: string) {
  return await requestLxs<LibrarySeriesIntroData>(
    () => lxsLibraryApi.getBookSeries({ bookSeriesId }) as Promise<EnvelopeLike<LibrarySeriesIntroData>>,
  )
}

export async function fetchLibraryPreviewImages(imgUrl: string) {
  return await requestLxs<LibraryPreviewImage[] | null>(
    () => lxsLibraryApi.findImgUrl({ imgUrl }) as Promise<EnvelopeLike<LibraryPreviewImage[] | null>>,
  )
}
