import { lxsGet, lxsPost, type LxsQuery } from './request'

export function findBookSeriesList(params: LxsQuery = {}) {
  return lxsPost('/book/findBookSeriesList', params)
}

export function findGrade(params: LxsQuery = {}) {
  return lxsGet('/book/findGrade', params)
}

export function findSubject(params: LxsQuery = {}) {
  return lxsGet('/book/findSubject', params)
}

export function findBookVersion(params: LxsQuery = {}) {
  return lxsGet('/book/findBookVersion', params)
}

export function findBookList(params: LxsQuery = {}) {
  return lxsGet('/book/findBookList', params)
}

export function findImgUrl(params: LxsQuery = {}) {
  return lxsGet('/book/findImgUrl', params)
}

export function findSubjectByLingId(params: LxsQuery = {}) {
  return lxsGet('/book/findSubjectByLingId', params)
}

export function getCategory(params: LxsQuery = {}) {
  return lxsGet('/book/getCategory', params)
}

export function getBookSeries(params: LxsQuery = {}) {
  return lxsGet('/book/getBookSeries', params)
}
