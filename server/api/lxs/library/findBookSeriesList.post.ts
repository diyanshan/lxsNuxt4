import { readBody } from 'h3'
import { getMockLibrarySeriesList } from '../../../utils/library-mock'

interface BodyPayload {
  pageNum?: number | string
  pageSize?: number | string
  studyPhase?: string
  secondCategory?: string
  firstCategory?: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<BodyPayload>(event)

  return {
    code: 0,
    message: 'ok',
    data: getMockLibrarySeriesList(body || {}),
  }
})
