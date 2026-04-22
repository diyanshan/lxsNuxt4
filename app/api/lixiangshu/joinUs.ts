import { lxsGet, type LxsQuery } from './request'

export function findJobType(params: LxsQuery = {}) {
  return lxsGet('/recruitment/findJobType', params)
}

export function findJobList(params: LxsQuery = {}) {
  return lxsGet('/recruitment/list', params)
}
