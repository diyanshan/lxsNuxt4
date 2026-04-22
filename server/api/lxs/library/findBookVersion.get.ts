import { getQuery } from 'h3'
import { getMockLibraryVersion } from '../../../utils/library-mock'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const bookSeriesId = typeof query.bookSeriesId === 'string' ? query.bookSeriesId : ''

  return {
    code: 0,
    message: 'ok',
    data: getMockLibraryVersion(bookSeriesId),
  }
})
