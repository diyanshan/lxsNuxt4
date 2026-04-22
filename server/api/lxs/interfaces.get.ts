import { legacyApiItems, legacyModuleLabels } from '~~/shared/lixiangshu-migration'

export default defineEventHandler(() => {
  const grouped = Object.entries(legacyModuleLabels).map(([key, label]) => {
    return {
      module: key,
      label,
      count: legacyApiItems.filter(item => item.module === key).length,
    }
  })

  return {
    code: 0,
    message: 'ok',
    data: {
      total: legacyApiItems.length,
      grouped,
      items: legacyApiItems,
    },
  }
})
