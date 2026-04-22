import { getQuery } from 'h3'
import { getMockLibrarySubjectBySeries } from '../../../utils/library-mock'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const lingId = typeof query.lingId === 'string' ? query.lingId : ''

  return {
    code: 0,
    message: 'ok',
    data: getMockLibrarySubjectBySeries(lingId),
  }
})
