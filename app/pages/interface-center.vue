<script setup lang="ts">
import { legacyApiItems, legacyModuleLabels } from '~~/shared/lixiangshu-migration'

usePageSeo({
  title: '接口目录',
  description: '理想书旧站接口在 Nuxt4 中的模块映射与路径清单。',
  keywords: '理想书,接口目录,API 映射',
})

const moduleList = computed(() => {
  return Object.entries(legacyModuleLabels).map(([key, label]) => {
    return {
      key,
      label,
      items: legacyApiItems.filter(item => item.module === key),
    }
  })
})
</script>

<template>
  <section class="interface-wrap">
    <div class="lxs-container">
      <div class="intro-card">
        <h1>接口目录</h1>
        <p>以下为 `lixiangshu` 旧站接口在 Nuxt4 的模块映射。默认请求基地址为 `runtimeConfig.public.apiBase + runtimeConfig.public.lxsApiPrefix`。</p>
      </div>

      <article v-for="module in moduleList" :key="module.key" class="module-card">
        <header class="module-head">
          <h2>{{ module.label }}</h2>
          <span>{{ module.items.length }} 个接口</span>
        </header>

        <div class="api-table-wrap">
          <table class="api-table">
            <thead>
              <tr>
                <th>方法</th>
                <th>路径</th>
                <th>接口名</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in module.items" :key="item.key">
                <td>{{ item.method }}</td>
                <td><code>{{ item.path }}</code></td>
                <td>{{ item.name }}</td>
                <td>{{ item.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.interface-wrap {
  padding-top: 26px;
}

.intro-card,
.module-card {
  border-radius: 16px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
}

.intro-card {
  padding: 20px;
}

.intro-card h1 {
  margin: 0;
  font-size: 28px;
}

.intro-card p {
  margin: 10px 0 0;
  color: var(--lxs-text-muted);
}

.module-card {
  margin-top: 14px;
  padding: 16px;
}

.module-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.module-head h2 {
  margin: 0;
  font-size: 19px;
}

.module-head span {
  font-size: 12px;
  color: var(--lxs-text-muted);
}

.api-table-wrap {
  margin-top: 10px;
  overflow-x: auto;
  border: 1px solid var(--lxs-border);
  border-radius: 10px;
}

.api-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
}

.api-table th,
.api-table td {
  text-align: left;
  padding: 9px 10px;
  border-bottom: 1px solid var(--lxs-border);
  font-size: 13px;
}

.api-table tbody tr:last-child td {
  border-bottom: none;
}
</style>
