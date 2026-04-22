import { lxsGet, lxsPost, type LxsQuery } from './request'

export function findBookStoreByName(params: LxsQuery = {}) {
  return lxsGet('/bookStore/findBookStoreByName', params)
}

export function queryBookStore(params: LxsQuery = {}) {
  return lxsPost('/bookStore/queryBookStore', params)
}

export function findOfflineBookStoreByName(params: LxsQuery = {}) {
  return lxsPost('/bookStore/findOfflineBookStoreByName', params)
}
