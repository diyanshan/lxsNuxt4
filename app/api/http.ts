import type { $Fetch } from 'ofetch'

import { useCookie, useRuntimeConfig } from '#imports'
import { ofetch } from 'ofetch'

export interface ApiEnvelope<T> {
  code: number
  message: string
  data: T
}

type HttpStatusErrorHandler = (message: string, statusCode: number) => void
let httpStatusErrorHandler: HttpStatusErrorHandler

let http: $Fetch

function resolveToken() {
  const cookieToken = useCookie<string | null>('lxs_token').value

  if (import.meta.client) {
    const localToken = localStorage.getItem('lxs_token')
    return localToken || cookieToken || ''
  }

  return cookieToken || ''
}

export function setupHttp() {
  if (http)
    return http

  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase as string

  http = ofetch.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    async onRequest({ options }) {
      const token = resolveToken()
      if (token) {
        const headers = new Headers(options.headers as HeadersInit | undefined)
        headers.set('Authorization', `Bearer ${token}`)
        options.headers = headers
      }
    },
    async onResponseError({ response }) {
      const message = response?._data?.message || '请求失败'
      httpStatusErrorHandler?.(message, response?.status || 500)
      return Promise.reject(response?._data || { message })
    },
    retry: 1,
    retryDelay: 300,
  })
}

export function injectHttpStatusErrorHandler(handler: HttpStatusErrorHandler) {
  httpStatusErrorHandler = handler
}

export function getHttp() {
  if (!http)
    throw new Error('HTTP client not initialized. Call setupHttp first.')

  return http
}
