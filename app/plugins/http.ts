import { injectHttpStatusErrorHandler, setupHttp } from '~/api/http'

export default defineNuxtPlugin(() => {
  setupHttp()

  injectHttpStatusErrorHandler((message, statusCode) => {
    // Base error handler for future toast/report extension
    console.error(`[HTTP ${statusCode}] ${message}`)
  })
})
