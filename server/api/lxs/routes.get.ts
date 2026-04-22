import { legacyRouteItems } from '~~/shared/lixiangshu-migration'

export default defineEventHandler(() => {
  return {
    code: 0,
    message: 'ok',
    data: legacyRouteItems,
  }
})
