import { getQuery } from 'h3'
import { getMockLibraryCategory } from '../../../utils/library-mock'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const studyPhase = typeof query.studyPhase === 'string' ? query.studyPhase : ''

  return {
    code: 0,
    message: 'ok',
    data: getMockLibraryCategory(studyPhase),
  }
})
