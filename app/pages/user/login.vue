<script setup lang="ts">
const userStore = useUserStore()
const route = useRoute()

const form = reactive({
  phone: '',
  code: '',
})

const errMsg = ref('')

usePageSeo({
  title: '登录',
  description: '理想书登录页（当前为迁移阶段示例登录）。',
  keywords: '理想书,登录',
})

function onSubmit() {
  errMsg.value = ''
  if (!form.phone || !form.code) {
    errMsg.value = '请输入手机号和验证码。'
    return
  }

  userStore.mockLogin()
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/user-center/auth'
  navigateTo(redirect)
}

function quickFill() {
  form.phone = '13800138000'
  form.code = '123456'
}
</script>

<template>
  <section class="login-wrap">
    <div class="lxs-container login-grid">
      <article class="login-card">
        <h1>登录理想书</h1>
        <p>迁移阶段先提供示例登录流程，后续替换为真实短信登录接口。</p>

        <label>
          手机号
          <input v-model="form.phone" type="tel" placeholder="请输入手机号" maxlength="11">
        </label>

        <label>
          验证码
          <input v-model="form.code" type="text" placeholder="请输入验证码" maxlength="6">
        </label>

        <p v-if="errMsg" class="error-msg">{{ errMsg }}</p>

        <div class="action-row">
          <button type="button" class="primary-btn" @click="onSubmit">登录</button>
          <button type="button" class="ghost-btn" @click="quickFill">填入示例</button>
        </div>
      </article>

      <aside class="tips-card">
        <h2>当前状态</h2>
        <ul>
          <li>路由已兼容旧站 `/user/login`。</li>
          <li>用户中心子路由已拆分并可访问。</li>
          <li>真实接口已在 `app/api/lixiangshu/user.ts` 预置。</li>
        </ul>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.login-wrap {
  padding-top: 30px;
}

.login-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 16px;
}

.login-card,
.tips-card {
  border-radius: 16px;
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
  padding: 20px;
}

.login-card h1 {
  margin: 0;
  font-size: 28px;
}

.login-card p {
  margin: 8px 0 0;
  color: var(--lxs-text-muted);
}

label {
  margin-top: 14px;
  display: block;
  font-size: 13px;
  color: var(--lxs-text-muted);
}

input {
  margin-top: 6px;
  width: 100%;
  height: 38px;
  border: 1px solid var(--lxs-border);
  border-radius: 8px;
  padding: 0 10px;
  background: var(--lxs-surface);
  color: var(--lxs-text);
}

.action-row {
  margin-top: 16px;
  display: flex;
  gap: 10px;
}

.primary-btn,
.ghost-btn {
  height: 38px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
}

.primary-btn {
  border: 1px solid var(--lxs-primary);
  background: var(--lxs-primary);
  color: #fff;
}

.ghost-btn {
  border: 1px solid var(--lxs-border);
  background: var(--lxs-surface);
  color: var(--lxs-text);
}

.error-msg {
  margin-top: 8px;
  color: #dc2626;
  font-size: 12px;
}

.tips-card h2 {
  margin: 0;
  font-size: 18px;
}

.tips-card ul {
  margin: 10px 0 0;
  padding-left: 18px;
  color: var(--lxs-text-muted);
  line-height: 1.8;
}

@media (max-width: 980px) {
  .login-grid {
    grid-template-columns: 1fr;
  }
}
</style>
