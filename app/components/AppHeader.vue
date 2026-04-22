<script setup lang="ts">
import { topNavItems } from '~/constants'

const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

const isHome = computed(() => route.path === '/' || route.path === '/home')

watch(() => route.path, (path) => {
  appStore.syncActiveNav(path)
}, { immediate: true })
</script>

<template>
  <header class="site-header" :class="{ 'site-header--home': isHome }">
    <div class="lxs-container header-inner">
      <NuxtLink class="logo" to="/home" aria-label="理想书首页">
        <img class="logo-icon" src="/logo-theme.svg" alt="理想书 logo">
        <div class="logo-text">
          <div class="logo-text-chinese">众望教育</div>
          <div class="logo-text-english">Join-Win Education</div>
        </div>
      </NuxtLink>

      <nav class="menu-wrapper" aria-label="主导航">
        <div class="menu">
          <NuxtLink
            v-for="item in topNavItems"
            :key="item.key"
            :to="item.path"
            class="menu-item"
            :class="{ active: appStore.activeNav === item.key }"
          >
            <span class="menu-label">{{ item.label }}</span>
            <span class="menu-line" />
          </NuxtLink>
        </div>
      </nav>

      <div class="login-menu">
        <template v-if="userStore.isLoggedIn">
          <span class="login-menu-success">
            欢迎您,{{ userStore.profile?.name || '理想书用户' }}
          </span>
          <button class="menu-action" type="button" @click="userStore.logout">
            退出登录
          </button>
        </template>
        <div v-else class="login-register">
          <NuxtLink rel="nofollow" :to="`/user/login?redirect=${route.fullPath}`">
            登录
          </NuxtLink>
          <NuxtLink rel="nofollow" :to="`/user/login?redirect=${route.fullPath}`">
            注册
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  width: 100%;
  background: rgba(255, 255, 255, 0.98);
  border-bottom: 1px solid rgba(229, 231, 235, 0.9);
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.02);
}

.site-header--home {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.9));
  backdrop-filter: saturate(160%) blur(10px);
}

.header-inner {
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.logo {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.logo-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  box-shadow: 0 8px 18px rgba(0, 86, 184, 0.16);
}

.logo-text {
  position: relative;
  padding-left: 18px;
  color: var(--lxs-primary);
}

.logo-text::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  width: 1px;
  height: 35px;
  background: var(--lxs-primary);
}

.logo-text-chinese {
  font-size: 28px;
  line-height: 1;
  font-weight: 500;
}

.logo-text-english {
  margin-top: 4px;
  font-size: 12px;
  line-height: 1;
}

.menu-wrapper {
  flex: 1;
  min-width: 0;
}

.menu {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  white-space: nowrap;
  overflow-x: auto;
}

.menu-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  min-width: 94px;
  height: 50px;
  color: #333;
  font-size: 18px;
  font-weight: 500;
  line-height: 50px;
}

.menu-label {
  line-height: 1;
  padding-top: 14px;
}

.menu-line {
  width: 50px;
  height: 0;
  margin-top: 7px;
  background: var(--lxs-primary);
  transition: height 0.2s ease;
}

.menu-item:hover,
.menu-item.active {
  color: var(--lxs-primary);
}

.menu-item:hover .menu-line,
.menu-item.active .menu-line {
  height: 3px;
}

.login-menu {
  flex: 0 0 auto;
  min-width: 160px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 18px;
  color: #333;
  font-size: 14px;
}

.login-register {
  display: flex;
  align-items: center;
  gap: 20px;
}

.menu-action {
  border: 0;
  background: transparent;
  cursor: pointer;
  color: #333;
  font-size: 14px;
}

@media (max-width: 1100px) {
  .header-inner {
    flex-wrap: wrap;
    justify-content: flex-start;
    padding: 12px 0;
  }

  .menu {
    justify-content: flex-start;
  }

  .login-menu {
    width: 100%;
    justify-content: flex-start;
  }
}

@media (max-width: 760px) {
  .logo-icon {
    width: 36px;
    height: 36px;
  }

  .logo-text-chinese {
    font-size: 22px;
  }

  .menu-item {
    min-width: 82px;
    font-size: 15px;
  }
}
</style>
