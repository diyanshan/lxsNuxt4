import { lxsGet, lxsPost, type LxsQuery } from './request'

export function findDynamicBookList(params: LxsQuery = {}) {
  return lxsGet('/book/findDynamicBookList', params)
}

export function findDynamicBookButton(params: LxsQuery = {}) {
  return lxsGet('/book/findDynamicBookButton', params)
}

export function findLiveRoomList(params: LxsQuery = {}) {
  return lxsGet('/liveRoom/findLiveRoomList', params)
}

export function findLiveDetails(params: LxsQuery = {}) {
  return lxsGet('/liveRoom/findLiveDetails', params)
}

export function findLiveRoomSubjects(params: LxsQuery = {}) {
  return lxsGet('/liveRoom/findLiveRoomSubjects', params)
}

export function queryMyCourse(params: LxsQuery = {}) {
  return lxsGet('/studying/queryMyCourse', params)
}

export function queryChapter(courseId: string | number) {
  return lxsGet(`/studying/queryChapter/${courseId}`)
}

export function getPlayAuth(params: LxsQuery = {}) {
  return lxsPost('/studying/getPlayAuth', params)
}

export function getQuestionInfo(params: LxsQuery = {}) {
  return lxsPost('/studying/getQuestionInfo', params)
}

export function saveLearnTime(params: LxsQuery = {}) {
  return lxsPost('/studying/saveLearnTime', params)
}

export function getLastLearnChapter(params: LxsQuery = {}) {
  return lxsGet('/studying/lastLearnChapter', params)
}
