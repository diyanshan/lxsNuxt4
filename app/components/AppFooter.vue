<script setup lang="ts">
import { footerLinks } from '~/constants/site'

const year = new Date().getFullYear()

const scanGroups = [
  { label: '众望教育集团', img: '/footer/scan/group.png', text: '理想书官方' },
  { label: '理想树教研', img: '/footer/scan/teach.png', text: '教研动态' },
  { label: 'B站', img: '/footer/scan/bzhan.png', text: '理想树图书官方号' },
  { label: '抖音', img: '/footer/scan/douyinTree.png', text: '理想树图书官方号' },
  { label: '高中', img: '/footer/scan/high.png', text: '理想树高中' },
  { label: '初中', img: '/footer/scan/junior.png', text: '理想树初中' },
]

const mediaLinks = [
  { label: '众望教育集团', img: '/footer/scan/other-zhongwang@2x.png', text: '@众望教育集团' },
  { label: '抖音官方号', img: '/footer/scan/other-douyin@2x.png', text: '@理想树图书官方号' },
  { label: '人民号', img: '/footer/scan/renminghao.png', text: '@众望教育集团' },
  { label: 'B站官方号', img: '/footer/scan/other-bilibili@2x.png', text: '@理想树图书官方号' },
  { label: '头条', img: '/footer/scan/toutiao.png', text: '@众望教育集团' },
  { label: '小红书', img: '/footer/scan/xiaohongshu.png', text: '@理想树必刷题' },
  { label: '知乎', img: '/footer/scan/zhihu.png', text: '@众望教育集团' },
  { label: '微博', img: '/footer/scan/other-weibo@2x.png', text: '@必刷题小姐姐' },
  { label: '百度百家', img: '/footer/scan/baijiahao.png', text: '@众望教育集团' },
]
</script>

<template>
  <footer class="footer">
    <div class="footer-spacer" />
    <div class="footer-content lxs-container">
      <div class="contact-us">
        <div class="footer-content-title">联系我们</div>
        <div class="contact-us-info">
          <div class="contact-us-info-left">公司名称:</div>
          <div class="contact-us-info-right">
            <p>众望教育集团</p>
          </div>
        </div>
        <div class="contact-us-info">
          <div class="contact-us-info-left">公司地址:</div>
          <div class="contact-us-info-right">
            <p class="contact-us-address">北京市海淀区数码大厦</p>
            <p class="contact-us-address">天津市南开区融汇广场</p>
            <p class="contact-us-address">武汉武昌汉街国际总部</p>
          </div>
        </div>
        <div class="contact-us-info">
          <div class="contact-us-info-left">公司总机:</div>
          <div class="contact-us-info-right">
            <p>400-688-9167</p>
          </div>
        </div>
        <a class="contact-us-button" href="/join-us" rel="nofollow">加入我们</a>
      </div>

      <div class="fast-track">
        <div class="footer-content-title">快速通道</div>
        <div class="fast-track-content">
          <div class="fast-about-us">
            <div v-for="item in footerLinks.slice(1, 6)" :key="item.label" class="fast-content-list-item">
              <NuxtLink :to="item.href">{{ item.label }}</NuxtLink>
            </div>
          </div>
          <div class="platform">
            <div class="fast-content-list-item">
              <a href="https://www.baoxuexi.cn" target="_blank" rel="nofollow">理想树</a>
            </div>
            <div class="fast-content-list-item">
              <a href="https://www.stzy.com" target="_blank" rel="nofollow">试题网</a>
            </div>
            <div class="fast-content-list-item">
              <a href="https://qm.qq.com/cgi-bin/qm/qr?k=j2nbpjPOXxWrHYZZjmCSEc1UHy_QkIJa&noverify=0&personal_qrcode_source=4" target="_blank" rel="nofollow">官方QQ</a>
            </div>
          </div>
          <div class="links">
            <div class="fast-content-list-item">
              <NuxtLink to="/platform-book-store">购书平台</NuxtLink>
            </div>
            <div class="fast-content-list-item">
              <NuxtLink to="/platform-apply-join">申请授权</NuxtLink>
            </div>
            <div class="fast-content-list-item">
              <NuxtLink to="/platform-apply-shop">授权网店</NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <div class="scan-code">
        <div class="footer-content-title scan-code-title">媒体矩阵</div>
        <div class="scan-code-container">
          <figure v-for="item in scanGroups" :key="item.label" class="scan-code-item">
            <img :src="item.img" :alt="item.label">
            <p>{{ item.text }}</p>
          </figure>
        </div>
        <div class="media-grid">
          <a v-for="item in mediaLinks" :key="item.label" class="media-item" :href="`javascript:void(0)`">
            <img :src="item.img" :alt="item.label">
            <span>{{ item.text }}</span>
          </a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      Copyright &copy; 理想众望教育科技（北京）有限公司版权所有 |
      <a href="https://beian.miit.gov.cn" target="_blank" rel="nofollow">京ICP备16058042号-1</a>
      |
      <a href="https://beian.miit.gov.cn" target="_blank" rel="nofollow">京ICP备16058042号-2</a>
      |
      <a href="https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=11010802043122" target="_blank" rel="nofollow">京公网安备 11010802043122号</a>
      |
      <a href="https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=11010802043123" target="_blank" rel="nofollow">京公网安备 11010802043123号</a>
      <span class="footer-year">{{ year }}</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  width: 100%;
  font-size: 12px;
  color: #535353;
  overflow: hidden;
  background: #f5f5f5;
}

.footer-spacer {
  height: 67px;
  background: #fff;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 32px;
  padding-top: 32px;
}

.footer-content-title {
  width: 100%;
  margin-bottom: 30px;
  display: inline-block;
  color: #333;
  font-size: 14px;
  font-weight: 500;
}

.contact-us {
  min-width: 255px;
}

.contact-us-info {
  display: flex;
  margin-bottom: 18px;
}

.contact-us-info-left {
  margin-right: 14px;
}

.contact-us-info-right p {
  white-space: nowrap;
}

.contact-us-address {
  margin-bottom: 10px;
}

.contact-us-button {
  margin-top: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 140px;
  height: 34px;
  border: 1px solid #0056b8;
  border-radius: 17px;
  background: #0056b8;
  color: #fff;
  font-size: 14px;
  text-align: center;
}

.fast-track {
  min-width: 220px;
  position: relative;
}

.fast-track::before,
.fast-track::after {
  content: '';
  width: 1px;
  height: 218px;
  position: absolute;
  top: 50px;
  background: #d6d6d6;
}

.fast-track::before {
  left: -30px;
}

.fast-track::after {
  right: -40px;
}

.fast-track-content {
  display: flex;
  justify-content: space-between;
  gap: 24px;
}

.fast-content-list-item {
  margin-bottom: 18px;
}

.fast-content-list-item a {
  color: #535353;
}

.fast-content-list-item a:hover {
  color: #0056b8;
}

.scan-code {
  min-width: 568px;
}

.scan-code-title {
  margin-left: 80px;
}

.scan-code-container {
  margin-left: 80px;
  width: 560px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.scan-code-item {
  width: 88px;
  height: 122px;
  margin: 0 0 17px;
  padding: 6px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 2px 12px 2px 12px;
  background: #8e8e8e;
  color: #fff;
}

.scan-code-item img {
  display: block;
  width: 76px;
  height: 76px;
  margin-bottom: 3px;
}

.scan-code-item p {
  width: 88px;
  height: 50px;
  padding: 0 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 12px;
  line-height: 1.4;
}

.media-grid {
  margin-top: 10px;
  margin-left: 100px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 24px;
}

.media-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 30px;
  color: #535353;
}

.media-item img {
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.media-item span {
  font-size: 12px;
}

.footer-bottom {
  width: 100%;
  min-height: 60px;
  padding: 16px 0 20px;
  text-align: center;
  color: #535353;
  font-size: 14px;
  line-height: 1.8;
}

.footer-bottom a {
  color: #535353;
}

.footer-year {
  margin-left: 8px;
}

@media (max-width: 1100px) {
  .footer-content {
    flex-direction: column;
  }

  .scan-code,
  .scan-code-container {
    min-width: 0;
    width: 100%;
    margin-left: 0;
  }

  .scan-code-title,
  .media-grid {
    margin-left: 0;
  }

  .fast-track::before,
  .fast-track::after {
    display: none;
  }
}

@media (max-width: 760px) {
  .media-grid {
    grid-template-columns: 1fr;
  }
}
</style>
