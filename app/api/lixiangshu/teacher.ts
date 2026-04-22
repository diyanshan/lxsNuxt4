import { lxsGet, lxsPost, type LxsQuery } from './request'

export function findTeacherList(params: LxsQuery = {}) {
  return lxsGet('/teacher/list', params)
}

export function findTeacherDetail(params: LxsQuery = {}) {
  return lxsGet('/teacher/detail', params)
}

export function getStyleBookList(params: LxsQuery = {}) {
  return lxsPost('/styleBook/getStyleBookList', params)
}

export function getActivityList(params: LxsQuery = {}) {
  return lxsPost('/styleBook/getActivityList', params)
}

export function applyStyleBook(params: LxsQuery = {}) {
  return lxsPost('/user/applyStyleBook', params)
}

export function applyToEditBook(params: LxsQuery = {}) {
  return lxsPost('/user/applyToEditBook', params)
}

export function toEditBookInfo(params: LxsQuery = {}) {
  return lxsGet('/user/toEditBookInfo', params)
}
