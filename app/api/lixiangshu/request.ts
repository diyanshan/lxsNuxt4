import { useRuntimeConfig } from '#imports'
import { getHttp } from '~/api/http'

export type LxsQuery = Record<string, any>
export type LxsBody = Record<string, any> | FormData | URLSearchParams | string | null

interface RequestOptions {
  headers?: HeadersInit
  timeout?: number
}

function normalizePrefix(prefix: string) {
  if (!prefix)
    return ''

  const withLeadingSlash = prefix.startsWith('/') ? prefix : `/${prefix}`
  return withLeadingSlash.endsWith('/') ? withLeadingSlash.slice(0, -1) : withLeadingSlash
}

function buildLxsPath(path: string) {
  const config = useRuntimeConfig()
  const prefix = normalizePrefix(config.public.lxsApiPrefix as string)
  const fullPath = path.startsWith('/') ? path : `/${path}`
  return `${prefix}${fullPath}`
}

export function lxsGet<T = unknown>(path: string, query: LxsQuery = {}, options: RequestOptions = {}) {
  const http = getHttp()
  return http<T>(buildLxsPath(path), {
    method: 'GET',
    query,
    headers: options.headers,
    timeout: options.timeout,
  })
}

export function lxsPost<T = unknown>(path: string, body: LxsBody = {}, options: RequestOptions = {}) {
  const http = getHttp()
  return http<T>(buildLxsPath(path), {
    method: 'POST',
    body,
    headers: options.headers,
    timeout: options.timeout,
  })
}
