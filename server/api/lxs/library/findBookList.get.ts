import { getQuery } from 'h3'
import { getMockLibraryBookList } from '../../../utils/library-mock'

export default defineEventHandler((event) => {
  const query = getQuery(event)

  return {
    code: 0,
    message: 'ok',
    data: getMockLibraryBookList({
      lingId: typeof query.lingId === 'string' ? query.lingId : '',
      page: typeof query.page === 'string' ? query.page : 1,
      limit: typeof query.limit === 'string' ? query.limit : 12,
      gradeId: typeof query.gradeId === 'string' ? query.gradeId : '',
      subjectId: typeof query.subjectId === 'string' ? query.subjectId : '',
      bookVersionId: typeof query.bookVersionId === 'string' ? query.bookVersionId : '',
    }),
  }
})
