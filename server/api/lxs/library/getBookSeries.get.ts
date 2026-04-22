import { createError, getQuery } from 'h3'
import { getMockLibrarySeriesIntro } from '../../../utils/library-mock'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const bookSeriesId = typeof query.bookSeriesId === 'string' ? query.bookSeriesId : ''

  const data = getMockLibrarySeriesIntro(bookSeriesId)

  if (!data) {
    throw createError({
      statusCode: 404,
      statusMessage: '图书介绍不存在',
    })
  }

  return {
    code: 0,
    message: 'ok',
    data,
  }
})
