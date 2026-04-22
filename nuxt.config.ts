import process from 'node:process'
import { appDescription, appKeywords, appName } from './app/constants/site'
import { currentLocales } from './i18n/i18n'

export default defineNuxtConfig({
  modules: [
    '@unocss/nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
  ],

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api',
      lxsApiPrefix: process.env.NUXT_PUBLIC_LXS_API_PREFIX || '/lixiangshu',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.lxzwedu.com',
      appName,
    },
  },

  nitro: {
    routeRules: {
      '/api/lixiangshu/**': {
        proxy: 'https://www.lxzwedu.com/lixiangshu/**',
      },
    },
  },

  css: [
    '~/styles/vars.css',
    '~/styles/global.css',
    '~/styles/default-theme.css',
  ],

  postcss: {
    plugins: {
      autoprefixer: {},
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'light',
    fallback: 'light',
    storageKey: 'lxs-color-mode',
  },

  i18n: {
    locales: currentLocales,
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
    },
    langDir: 'locales',
    defaultLocale: 'zh-CN',
    vueI18n: './i18n.config.ts',
  },

  app: {
    head: {
      titleTemplate: `%s - ${appName}`,
      title: appName,
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'description', content: appDescription },
        { name: 'keywords', content: appKeywords },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#ffffff' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: appName },
        { property: 'og:description', content: appDescription },
        { property: 'og:url', content: 'https://www.lxzwedu.com/home' },
      ],
    },
  },

  vite: {
    build: {
      target: 'esnext',
    },
  },

  experimental: {
    typedPages: true,
  },

  devtools: {
    enabled: true,
  },

  typescript: {
    shim: false,
  },

  features: {
    inlineStyles: false,
  },

  eslint: {
    config: {
      standalone: false,
    },
  },

  compatibilityDate: '2025-07-18',
})
