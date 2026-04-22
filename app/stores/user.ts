import { defineStore } from 'pinia'

interface UserProfile {
  id: number
  name: string
}

export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const profile = ref<UserProfile | null>(null)

  const isLoggedIn = computed(() => Boolean(token.value))

  function hydrateFromCookie() {
    const cookieToken = useCookie<string | null>('lxs_token')
    if (!token.value && cookieToken.value)
      token.value = cookieToken.value
  }

  function setToken(value: string) {
    token.value = value

    const cookieToken = useCookie<string | null>('lxs_token', {
      sameSite: 'lax',
      path: '/',
    })
    cookieToken.value = value

    if (import.meta.client)
      localStorage.setItem('lxs_token', value)
  }

  function clearToken() {
    token.value = ''

    const cookieToken = useCookie<string | null>('lxs_token', {
      sameSite: 'lax',
      path: '/',
    })
    cookieToken.value = null

    if (import.meta.client)
      localStorage.removeItem('lxs_token')
  }

  function mockLogin() {
    setToken(`mock-token-${Date.now()}`)
    profile.value = {
      id: 1,
      name: '理想书用户',
    }
  }

  function logout() {
    clearToken()
    profile.value = null
  }

  return {
    token,
    profile,
    isLoggedIn,
    hydrateFromCookie,
    mockLogin,
    logout,
  }
}, {
  persist: true,
})
