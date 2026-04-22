<script setup lang="ts">
import { footerLinks } from '~/constants/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="lxs-container footer-inner">
      <div>
        <div class="footer-title">理想书</div>
        <p class="footer-desc">面向教师与学校的图书资源与教研服务平台（Nuxt4 重构）</p>
      </div>

      <div class="footer-links">
        <NuxtLink v-for="item in footerLinks" :key="item.label" :to="item.href" class="footer-link">
          {{ item.label }}
        </NuxtLink>
      </div>
    </div>

    <div class="footer-copy">
      © {{ year }} 理想书 · All Rights Reserved.
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 56px;
  border-top: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding-top: 30px;
  padding-bottom: 18px;
}

.footer-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--lxs-primary);
}

.footer-desc {
  margin-top: 8px;
  color: var(--lxs-text-muted);
  font-size: 14px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-content: flex-start;
  max-width: 520px;
}

.footer-link {
  font-size: 13px;
  color: var(--lxs-text-muted);
}

.footer-link:hover {
  color: var(--lxs-primary);
}

.footer-copy {
  padding-top: 10px;
  padding-bottom: 20px;
  text-align: center;
  color: var(--lxs-text-muted);
  font-size: 12px;
}

@media (max-width: 980px) {
  .footer-inner {
    flex-direction: column;
  }
}
</style>
