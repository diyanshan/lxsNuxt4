<script setup lang="ts">
import {
  getLegacyApisByKeys,
  getLegacyRouteByKey,
  legacyModuleLabels,
  type LegacyRouteItem,
} from '~~/shared/lixiangshu-migration'

const props = withDefaults(defineProps<{
  routeKey: string
  extraDescription?: string
}>(), {
  extraDescription: '',
})

const route = useRoute()
const routeDef = getLegacyRouteByKey(props.routeKey)

if (!routeDef) {
  throw createError({
    statusCode: 500,
    statusMessage: `Missing legacy route config: ${props.routeKey}`,
  })
}

const apiItems = computed(() => getLegacyApisByKeys(routeDef.apiKeys))
const routeParams = computed(() => {
  return Object.entries(route.params)
    .filter(([, value]) => value !== undefined && value !== null && `${value}`.length > 0)
})

const relatedRoutes = computed(() => {
  const routeKeys = routeDef.relatedRouteKeys || []
  return routeKeys
    .map(key => getLegacyRouteByKey(key))
    .filter((item): item is LegacyRouteItem => Boolean(item))
})

const moduleLabel = legacyModuleLabels[routeDef.module]

usePageSeo({
  title: routeDef.title,
  description: props.extraDescription || routeDef.description,
  keywords: `${routeDef.title},理想书,Nuxt4`,
})
</script>

<template>
  <section class="legacy-wrap">
    <div class="lxs-container">
      <article class="legacy-card">
        <header class="legacy-head">
          <div>
            <h1>{{ routeDef.title }}</h1>
            <p>{{ props.extraDescription || routeDef.description }}</p>
          </div>
          <span class="module-tag">{{ moduleLabel }}</span>
        </header>

        <div class="meta-grid">
          <div class="meta-item">
            <label>旧站路径</label>
            <code>{{ routeDef.path }}</code>
          </div>
          <div class="meta-item">
            <label>当前路由</label>
            <code>{{ route.path }}</code>
          </div>
        </div>

        <div v-if="routeParams.length" class="route-params">
          <h3>动态参数</h3>
          <div class="chip-list">
            <span v-for="[key, value] in routeParams" :key="key" class="chip">{{ key }}: {{ value }}</span>
          </div>
        </div>

        <section class="api-block">
          <div class="api-head">
            <h3>接口映射</h3>
            <span>{{ apiItems.length }} 个</span>
          </div>

          <div v-if="apiItems.length" class="api-table-wrap">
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
                <tr v-for="item in apiItems" :key="item.key">
                  <td>{{ item.method }}</td>
                  <td><code>{{ item.path }}</code></td>
                  <td>{{ item.name }}</td>
                  <td>{{ item.description }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p v-else class="empty-tip">该页暂无直接接口映射，主要用于路由兼容或跳转承接。</p>
        </section>

        <section v-if="relatedRoutes.length" class="related-block">
          <h3>关联页面</h3>
          <div class="related-grid">
            <NuxtLink
              v-for="item in relatedRoutes"
              :key="item.key"
              :to="item.path"
              class="related-item"
            >
              <strong>{{ item.title }}</strong>
              <span>{{ item.path }}</span>
            </NuxtLink>
          </div>
        </section>
      </article>
    </div>
  </section>
</template>

<style scoped>
.legacy-wrap {
  padding-top: 26px;
}

.legacy-card {
  border-radius: 18px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 24px;
}

.legacy-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.legacy-head h1 {
  margin: 0;
  font-size: 28px;
  line-height: 1.3;
}

.legacy-head p {
  margin: 10px 0 0;
  color: var(--lxs-text-muted);
}

.module-tag {
  flex: none;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lxs-primary) 10%, var(--lxs-surface));
  color: var(--lxs-primary);
  padding: 7px 12px;
  font-size: 12px;
  line-height: 1;
}

.meta-grid {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.meta-item {
  border-radius: 12px;
  border: 1px solid var(--lxs-border);
  padding: 12px;
}

.meta-item label {
  display: block;
  font-size: 12px;
  color: var(--lxs-text-muted);
  margin-bottom: 6px;
}

.meta-item code {
  font-size: 12px;
}

.route-params,
.api-block,
.related-block {
  margin-top: 18px;
}

.route-params h3,
.api-block h3,
.related-block h3 {
  margin: 0;
  font-size: 17px;
}

.api-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.api-head span {
  font-size: 12px;
  color: var(--lxs-text-muted);
}

.api-table-wrap {
  margin-top: 10px;
  overflow-x: auto;
  border: 1px solid var(--lxs-border);
  border-radius: 12px;
}

.api-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
}

.api-table th,
.api-table td {
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid var(--lxs-border);
  vertical-align: top;
  font-size: 13px;
}

.api-table tbody tr:last-child td {
  border-bottom: none;
}

.empty-tip {
  margin: 10px 0 0;
  color: var(--lxs-text-muted);
}

.related-grid {
  margin-top: 10px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.related-item {
  border-radius: 12px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  padding: 12px;
  display: grid;
  gap: 6px;
}

.related-item strong {
  font-size: 14px;
}

.related-item span {
  color: var(--lxs-text-muted);
  font-size: 12px;
  word-break: break-all;
}

@media (max-width: 980px) {
  .legacy-card {
    padding: 16px;
  }

  .meta-grid {
    grid-template-columns: 1fr;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }

  .legacy-head {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
