import type { HomePageData } from '~/types/home'

export default defineEventHandler(() => {
  const data: HomePageData = {
    hero: {
      tagline: '理想书 · 理想树教育生态',
      title: '理想书 PC + Mobile 双端重构基线',
      subtitle: '已完成 Nuxt4 项目壳、全量路由骨架、接口映射目录与响应式布局。后续按模块逐步迁移真实业务页面与后端联调。',
      primaryAction: {
        label: '进入图书资源',
        path: '/library-list',
      },
      secondaryAction: {
        label: '查看接口目录',
        path: '/interface-center',
      },
    },
    quickLinks: [
      {
        title: '图书资源',
        desc: '书系列表、详情、图书介绍三类页面骨架',
        path: '/library-list',
      },
      {
        title: '购书平台',
        desc: '线下书店、授权申请、授权网店页面骨架',
        path: '/platform-book-store',
      },
      {
        title: '在线教育',
        desc: '动态教辅、直播课程、在学视频书页面骨架',
        path: '/online-book',
      },
      {
        title: '名师教研',
        desc: '名师列表、教研样书、教学交流页面骨架',
        path: '/teacher-list',
      },
      {
        title: '用户中心',
        desc: '登录、个人信息、授权与样书申请中心骨架',
        path: '/user-center/auth',
      },
      {
        title: '关于我们',
        desc: '公司介绍、资讯、活动、员工风采页面骨架',
        path: '/about-sketch-list',
      },
      {
        title: '加入我们',
        desc: '职位类型与职位列表页面骨架',
        path: '/join-us',
      },
      {
        title: '接口目录',
        desc: '旧站 API 模块映射与路径清单',
        path: '/interface-center',
      },
    ],
    sections: [
      {
        title: '图书资源模块',
        subtitle: '路由与接口已完成迁移映射，后续补业务列表与检索能力。',
        items: [
          {
            title: '图书列表',
            desc: '书系与分类筛选入口',
            path: '/library-list',
          },
          {
            title: '图书详情',
            desc: '支持动态参数路由',
            path: '/library-detail/10001/pc',
          },
          {
            title: '图书介绍',
            desc: '支持动态参数路由',
            path: '/library-book-introduce/10001/pc',
          },
        ],
      },
      {
        title: '在线教育模块',
        subtitle: '已覆盖动书、直播、在学与课程详情路由骨架。',
        items: [
          {
            title: '动态教辅',
            desc: '在线教育主列表',
            path: '/online-book',
          },
          {
            title: '直播必刷课',
            desc: '兼容旧站路径 /online-Live',
            path: '/online-Live',
          },
          {
            title: '课程详情',
            desc: '动态参数课程页',
            path: '/online-course-details/10001/示例课程',
          },
        ],
      },
      {
        title: '企业与用户模块',
        subtitle: '覆盖平台、关于我们、用户中心与招聘路由骨架。',
        items: [
          {
            title: '购书平台',
            desc: '书店检索、授权申请与网店授权',
            path: '/platform-book-store',
          },
          {
            title: '关于我们',
            desc: '公司介绍、活动、资讯等',
            path: '/about-sketch-list',
          },
          {
            title: '用户中心',
            desc: '登录、个人信息与申请记录',
            path: '/user-center/auth',
          },
        ],
      },
    ],
  }

  return {
    code: 0,
    message: 'ok',
    data,
  }
})
