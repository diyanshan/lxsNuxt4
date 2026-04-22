import { lxsGet, lxsPost, type LxsQuery } from './request'

export function sendTelCode(params: LxsQuery = {}) {
  return lxsPost('/sendTelCode', params)
}

export function login(params: LxsQuery = {}) {
  return lxsPost('/login', params)
}

export function getUserInfo(params: LxsQuery = {}) {
  return lxsGet('/user/userInfo', params)
}

export function updateUserInfo(params: LxsQuery = {}) {
  return lxsPost('/user/updateUserInfo', params)
}

export function applyAuthBookStore(params: LxsQuery = {}) {
  return lxsPost('/user/applyAuthBookStore', params)
}

export function authBookStoreList(params: LxsQuery = {}) {
  return lxsGet('/user/authBookStoreList', params)
}

export function authBookStoreInfo(params: LxsQuery = {}) {
  return lxsGet('/user/authBookStoreInfo', params)
}

export function styleBookListCenter(params: LxsQuery = {}) {
  return lxsGet('/user/styleBookList', params)
}

export function styleBookInfoCenter(params: LxsQuery = {}) {
  return lxsGet('/user/styleBookInfo', params)
}

export function publicRc(params: LxsQuery = {}) {
  return lxsGet('/rc', params)
}
