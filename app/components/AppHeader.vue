<script setup lang="ts">
import { topNavItems } from '~/constants'

const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

watch(() => route.path, (path) => {
  appStore.syncActiveNav(path)
}, { immediate: true })
</script>

<template>
  <header class="site-header">
    <div class="lxs-container header-inner">
      <NuxtLink class="brand" to="/">
        理想书
      </NuxtLink>

      <nav class="nav-list">
        <NuxtLink
          v-for="item in topNavItems"
          :key="item.key"
          :to="item.path"
          class="nav-item"
          :class="{ active: appStore.activeNav === item.key }"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <a class="ghost-link" href="https://www.lxzwedu.com" target="_blank" rel="noreferrer">线上官网</a>
        <NuxtLink v-if="!userStore.isLoggedIn" class="primary-btn" to="/user/login">
          登录/注册
        </NuxtLink>
        <button v-if="!userStore.isLoggedIn" class="ghost-btn" type="button" @click="userStore.mockLogin">
          体验模式
        </button>
        <template v-else>
          <span class="user-badge">{{ userStore.profile?.name || '已登录用户' }}</span>
          <button class="ghost-btn" type="button" @click="userStore.logout">
            退出
          </button>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--lxs-border);
  background: color-mix(in srgb, var(--lxs-surface) 92%, transparent);
  backdrop-filter: saturate(160%) blur(12px);
}

.header-inner {
  display: grid;
  grid-template-columns: 120px 1fr auto;
  align-items: center;
  gap: 20px;
  min-height: 72px;
}

.brand {
  font-size: 22px;
  font-weight: 700;
  color: var(--lxs-primary);
}

.nav-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
}

.nav-item {
  position: relative;
  color: var(--lxs-text);
  font-size: 14px;
  transition: color 0.2s ease;
}

.nav-item:hover {
  color: var(--lxs-primary);
}

.nav-item.active {
  color: var(--lxs-primary);
  font-weight: 600;
}

.nav-item.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -8px;
  height: 2px;
  background: var(--lxs-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.primary-btn,
.ghost-btn {
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
}

.primary-btn {
  border: 1px solid var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
}

.primary-btn:hover {
  background: var(--lxs-primary-strong);
}

.ghost-btn {
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text);
}

.ghost-link {
  color: var(--lxs-text-muted);
  font-size: 13px;
}

.ghost-link:hover {
  color: var(--lxs-primary);
}

.user-badge {
  max-width: 150px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lxs-primary) 10%, var(--lxs-surface));
  color: var(--lxs-primary);
  font-size: 12px;
  padding: 7px 10px;
}

@media (max-width: 1100px) {
  .header-inner {
    grid-template-columns: 1fr;
    gap: 12px;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .header-actions {
    justify-content: flex-start;
  }

  .nav-item.active::after {
    display: none;
  }
}
</style>
