import { lxsGet, type LxsQuery } from './request'

export function getStaffListImage(params: LxsQuery = {}) {
  return lxsGet('/staff/backgroundImage', params)
}

export function getStaffDetail(params: LxsQuery = {}) {
  return lxsGet('/staff/getStaffStyleById', params)
}

export function getAboutUsList(params: LxsQuery = {}) {
  return lxsGet('/information/list', params)
}

export function findDetailById(params: LxsQuery = {}) {
  return lxsGet('/information/findDetailById', params)
}

export function getRecommendInfoList(params: LxsQuery = {}) {
  return lxsGet('/information/getRecommendInfoList', params)
}
