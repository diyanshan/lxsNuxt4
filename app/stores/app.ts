import { defineStore } from 'pinia'
import { topNavItems } from '~/constants/site'

export const useAppStore = defineStore('app', () => {
  const activeNav = ref<string>('home')

  function syncActiveNav(path: string) {
    if (path === '/' || path === '/home') {
      activeNav.value = 'home'
      return
    }

    if (path.startsWith('/user/')) {
      activeNav.value = 'user'
      return
    }

    const matched = topNavItems.find(item => item.path !== '/' && path.startsWith(item.path.replace(/\/auth$/, '')))
    activeNav.value = matched?.key || 'home'
  }

  return {
    activeNav,
    navItems: topNavItems,
    syncActiveNav,
  }
})
