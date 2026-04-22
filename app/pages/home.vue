<script setup lang="ts">
import { appDescription, appKeywords } from '~/constants/site'

definePageMeta({
  layout: 'default',
  name: 'home',
})

const homeStore = useHomeStore()

await useAsyncData('home-data', async () => {
  if (!homeStore.loaded)
    await homeStore.fetchHomePageData()

  return homeStore.pageData
})

usePageSeo({
  title: '首页',
  description: appDescription,
  keywords: appKeywords,
})

const pageData = computed(() => homeStore.pageData)

const sections = [
  {
    title: '深耕教育',
    subtitle: '坚守品质 · K12 全学段、全学科教育引领者',
    type: 'brand',
  },
  {
    title: '在线教育',
    subtitle: 'AI 赋能教育 · 理想树 AI 自主学习中心',
    type: 'online',
  },
  {
    title: '集团动态',
    subtitle: '将教育的情怀执着到底',
    type: 'info',
  },
  {
    title: '社会反响',
    subtitle: '心有理想，不负众望',
    type: 'social',
  },
]

const localImages = [
  { label: '主视觉', src: '/home/AItree.png' },
  { label: '品牌背景', src: '/home/brand-bg.png' },
  { label: '播放按钮', src: '/home/play.png' },
  { label: '视频播放', src: '/home/video-play@2x.png' },
  { label: '问题反馈', src: '/home/ScanProblemFeedback.png' },
  { label: '固定栏背景', src: '/home/fixed-bar-bg@2x.png' },
  { label: '示例防伪码', src: '/home/example-code2x.png' },
  { label: '返回顶部', src: '/home/back-top@2x.png' },
  { label: '返回顶部激活', src: '/home/back-top-active@2x.png' },
]

const footerImages = [
  { label: '众望教育集团', src: '/footer/scan/group.png' },
  { label: '理想树教研', src: '/footer/scan/teach.png' },
  { label: 'B站', src: '/footer/scan/bzhan.png' },
  { label: '抖音', src: '/footer/scan/douyinTree.png' },
  { label: '高中', src: '/footer/scan/high.png' },
  { label: '初中', src: '/footer/scan/junior.png' },
  { label: '众望', src: '/footer/scan/other-zhongwang@2x.png' },
  { label: '抖音号', src: '/footer/scan/other-douyin@2x.png' },
  { label: 'B站号', src: '/footer/scan/other-bilibili@2x.png' },
  { label: '微博', src: '/footer/scan/other-weibo@2x.png' },
  { label: '人民号', src: '/footer/scan/renminghao.png' },
  { label: '头条', src: '/footer/scan/toutiao.png' },
  { label: '小红书', src: '/footer/scan/xiaohongshu.png' },
  { label: '知乎', src: '/footer/scan/zhihu.png' },
  { label: '百度百家', src: '/footer/scan/baijiahao.png' },
]
</script>

<template>
  <div class="home-page">
    <section class="home-hero">
      <div class="lxs-container hero-card">
        <div class="hero-copy">
          <p class="hero-tag">理想书 · 理想树教育生态</p>
          <h1>{{ pageData.hero.title }}</h1>
          <p class="hero-subtitle">{{ pageData.hero.subtitle }}</p>
          <div class="hero-actions">
            <NuxtLink class="hero-btn hero-btn--primary" :to="pageData.hero.primaryAction.path">
              {{ pageData.hero.primaryAction.label }}
            </NuxtLink>
            <NuxtLink class="hero-btn" :to="pageData.hero.secondaryAction.path">
              {{ pageData.hero.secondaryAction.label }}
            </NuxtLink>
          </div>
        </div>
        <div class="hero-side">
          <div class="hero-side-title">首页参考</div>
          <p>按旧站 PC 首页的 section 顺序整理：轮播、品牌、在线教育、资讯、社会反响、固定工具栏。</p>
          <ul>
            <li>导航不显示首页</li>
            <li>Logo 作为首页入口</li>
            <li>只保留必要的 Nuxt4 基础能力</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-block lxs-container section-block--banner">
      <div class="section-title">
        <h2>首页图片页</h2>
        <p>本地与线上资源统一展示，方便继续补齐缺图。</p>
      </div>
      <div class="image-grid image-grid--large">
        <figure v-for="item in localImages" :key="item.label" class="image-card">
          <img :src="item.src" :alt="item.label">
          <figcaption>{{ item.label }}</figcaption>
        </figure>
      </div>
      <div class="image-grid image-grid--small">
        <figure v-for="item in footerImages" :key="item.label" class="image-card image-card--small">
          <img :src="item.src" :alt="item.label">
          <figcaption>{{ item.label }}</figcaption>
        </figure>
      </div>
    </section>

    <section v-for="section in sections" :key="section.title" class="section-block lxs-container">
      <div class="section-title">
        <h2>{{ section.title }}</h2>
        <p>{{ section.subtitle }}</p>
      </div>

      <template v-if="section.type === 'brand'">
        <div class="brand-metrics">
          <div class="metric-card"><strong>8000万+</strong><span>图书年发行量</span></div>
          <div class="metric-card"><strong>600万+</strong><span>在线教育月活</span></div>
          <div class="metric-card"><strong>1000+</strong><span>教研会场次</span></div>
        </div>
        <div class="section-image section-image--brand">
          <img src="/home/brand-bg.png" alt="品牌背景">
        </div>
      </template>

      <template v-else-if="section.type === 'online'">
        <div class="online-layout">
          <div class="online-copy">
            <p>理想树 AI 自主学习中心是一个为中小学生打造的结合传统自习室和智能 AI 教学产品优势的创新自主学习平台。</p>
            <p>覆盖小初高全学段，整合优质学习资源，结合 AI 大数据模型，根据学生学习情况，智能分析并提供个性化学习方案。</p>
          </div>
          <div class="section-image section-image--online">
            <img src="/home/AItree.png" alt="AI 自主学习中心">
            <img class="play-icon" src="/home/play.png" alt="播放">
          </div>
        </div>
      </template>

      <template v-else-if="section.type === 'info'">
        <div class="info-layout">
          <div class="info-cover">
            <img src="/home/video-pie.png" alt="集团动态封面">
          </div>
          <div class="info-list">
            <NuxtLink
              v-for="item in pageData.sections[1]?.items || []"
              :key="item.title"
              :to="item.path"
              class="info-item"
            >
              <div class="info-item-title">{{ item.title }}</div>
              <p>{{ item.desc }}</p>
            </NuxtLink>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="social-grid">
          <div class="social-card">
            <img src="/footer/scan/group.png" alt="社会反响">
            <span>理想书官方</span>
          </div>
          <div class="social-card">
            <img src="/footer/scan/teach.png" alt="教研动态">
            <span>教研动态</span>
          </div>
          <div class="social-card">
            <img src="/footer/scan/bzhan.png" alt="B站">
            <span>B 站矩阵</span>
          </div>
        </div>
        <NuxtLink class="join-btn" to="/join-us">加入我们</NuxtLink>
      </template>
    </section>

    <section class="fixed-bar lxs-container">
      <div class="fixed-bar-card">
        <img src="/home/fixed-bar-bg@2x.png" alt="固定栏背景">
        <div>
          <strong>问题反馈</strong>
          <span>正版验证 / 在线客服 / 返回顶部</span>
        </div>
      </div>
    </section>

    <section v-if="homeStore.errorMessage" class="lxs-container">
      <div class="error-box">{{ homeStore.errorMessage }}</div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  padding-bottom: 24px;
}

.home-hero {
  padding-top: 20px;
}

.hero-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 20px;
}

.hero-copy,
.hero-side,
.section-block,
.image-card,
.fixed-bar-card {
  border: 1px solid var(--lxs-border);
  border-radius: 18px;
  background: var(--lxs-surface);
  box-shadow: var(--lxs-shadow);
}

.hero-copy {
  padding: 36px;
  background: linear-gradient(135deg, #0a4ea8 0%, #1d7cf2 58%, #68a8ff 100%);
  color: #fff;
  border-color: transparent;
}

.hero-tag {
  margin: 0;
  font-size: 13px;
  letter-spacing: 0.08em;
  opacity: 0.92;
}

.hero-copy h1 {
  margin: 12px 0 0;
  font-size: 34px;
  line-height: 1.3;
}

.hero-subtitle {
  margin: 14px 0 0;
  max-width: 720px;
  line-height: 1.8;
  opacity: 0.95;
}

.hero-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 24px;
}

.hero-btn {
  min-width: 128px;
  height: 40px;
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.7);
  color: #fff;
}

.hero-btn--primary {
  border-color: #fff;
  background: #fff;
  color: #0f4f9f;
  font-weight: 600;
}

.hero-side {
  padding: 24px;
}

.hero-side-title,
.section-title h2 {
  margin: 0;
  font-size: 22px;
  line-height: 1.3;
}

.hero-side p,
.section-title p,
.hero-side li,
.online-copy p,
.info-item p {
  color: var(--lxs-text-muted);
}

.hero-side ul {
  margin: 14px 0 0;
  padding-left: 18px;
  line-height: 1.8;
}

.section-block {
  margin-top: 18px;
  padding: 22px;
}

.section-title p {
  margin: 8px 0 0;
}

.image-grid {
  display: grid;
  gap: 14px;
  margin-top: 16px;
}

.image-grid--large {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.image-grid--small {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.image-card {
  overflow: hidden;
}

.image-card img {
  display: block;
  width: 100%;
  height: 190px;
  object-fit: cover;
  background: #f7f9fc;
}

.image-card--small img {
  height: 140px;
}

.image-card figcaption {
  padding: 10px 12px 12px;
  font-size: 13px;
  color: var(--lxs-text-muted);
}

.brand-metrics {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.metric-card {
  border: 1px solid var(--lxs-border);
  border-radius: 16px;
  padding: 18px;
  background: #f7f8ff;
  display: grid;
  gap: 6px;
  justify-items: center;
}

.metric-card strong {
  font-size: 32px;
  color: #020a2e;
}

.metric-card span {
  color: #535353;
}

.section-image {
  margin-top: 16px;
  position: relative;
  overflow: hidden;
  border-radius: 16px;
}

.section-image--brand img,
.section-image--online img,
.info-cover img {
  display: block;
  width: 100%;
}

.section-image--brand img {
  height: 320px;
  object-fit: cover;
}

.online-layout,
.info-layout {
  margin-top: 16px;
  display: grid;
  gap: 16px;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.online-copy {
  display: grid;
  gap: 12px;
  align-content: start;
  line-height: 1.9;
}

.section-image--online img:first-child {
  height: 320px;
  object-fit: cover;
  border-radius: 16px;
}

.play-icon {
  position: absolute;
  width: 96px;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}

.info-cover img {
  height: 320px;
  object-fit: cover;
  border-radius: 16px;
}

.info-list {
  display: grid;
  gap: 12px;
}

.info-item {
  border: 1px solid var(--lxs-border);
  border-radius: 14px;
  padding: 16px;
  display: grid;
  gap: 8px;
}

.info-item-title {
  font-size: 16px;
  color: var(--lxs-text);
  font-weight: 600;
}

.social-grid {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.social-card {
  border: 1px solid var(--lxs-border);
  border-radius: 16px;
  padding: 14px;
  display: grid;
  justify-items: center;
  gap: 10px;
}

.social-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
}

.join-btn {
  margin: 18px auto 0;
  width: min(600px, 100%);
  height: 60px;
  border-radius: 30px;
  background: #020a2e;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
}

.fixed-bar {
  margin-top: 18px;
}

.fixed-bar-card {
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.fixed-bar-card img {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: 12px;
}

.fixed-bar-card strong {
  display: block;
  font-size: 16px;
}

.fixed-bar-card span {
  color: var(--lxs-text-muted);
  font-size: 13px;
}

.error-box {
  margin-top: 16px;
  border-radius: 12px;
  border: 1px solid #fecaca;
  background: #fef2f2;
  color: #b91c1c;
  padding: 12px 14px;
}

@media (max-width: 1100px) {
  .hero-card,
  .online-layout,
  .info-layout {
    grid-template-columns: 1fr;
  }

  .image-grid--large,
  .image-grid--small,
  .brand-metrics,
  .social-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .hero-copy,
  .hero-side,
  .section-block {
    padding: 16px;
    border-radius: 14px;
  }

  .hero-copy h1 {
    font-size: 24px;
  }

  .hero-side-title,
  .section-title h2 {
    font-size: 18px;
  }

  .image-grid--large,
  .image-grid--small,
  .brand-metrics,
  .social-grid {
    grid-template-columns: 1fr;
  }

  .join-btn {
    font-size: 18px;
  }
}
</style>
