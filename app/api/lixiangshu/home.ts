import { lxsGet, lxsPost, type LxsQuery } from './request'

export function findButtonList(params: LxsQuery = {}) {
  return lxsGet('/book/findButtonList', params)
}

export function getBookSeriesListByActivityId(activityId: string | number) {
  return lxsGet(`/styleBook/getBookSeriesListByActivityId/${activityId}`)
}

export function applyStyleBookCheck(params: LxsQuery = {}) {
  return lxsPost('/user/applyStyleBookCheck', params)
}

export function popularBookList(params: LxsQuery = {}) {
  return lxsGet('/book/PopularBookList', params)
}

export function recInfo(params: LxsQuery = {}) {
  return lxsGet('/information/recInfo', params)
}
