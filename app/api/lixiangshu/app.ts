import { lxsGet, lxsPost, type LxsQuery } from './request'

export function addressInfo(params: LxsQuery = {}) {
  return lxsGet('/config/addressInfo', params)
}

export function getExpectBooks(params: LxsQuery = {}) {
  return lxsGet('/config/getExpectBooks', params)
}

export function getExpectProxy(params: LxsQuery = {}) {
  return lxsGet('/config/getExpectProxy', params)
}

export function getStorePlatform(params: LxsQuery = {}) {
  return lxsGet('/config/getStorePlatform', params)
}

export function getAdvertByType(type: string | number) {
  return lxsGet(`/advert/getAdvertByType/${type}`)
}

export function feedBackImage(formData: FormData) {
  return lxsPost('/upload/feedBackImage', formData, {
    headers: {
      'content-type': 'multipart/form-data',
    },
    timeout: 5 * 60 * 1000,
  })
}

export function questionSave(params: LxsQuery = {}) {
  return lxsPost('/question/save', params)
}

export function getAndroidList(params: LxsQuery = {}) {
  return lxsGet('/config/getAndroidList', params)
}
