export default defineNuxtRouteMiddleware((to) => {
  const appStore = useAppStore()
  const userStore = useUserStore()

  userStore.hydrateFromCookie()
  appStore.syncActiveNav(to.path)
})
