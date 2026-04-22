export const appName = '理想书'
export const appDescription = '理想书是面向教师与学校的图书资源、在线教育与教研服务平台。'
export const appKeywords = '理想书,理想树,图书资源,在线教育,名师教研,教师平台'

export interface NavItem {
  key: string
  label: string
  path: string
}

export const topNavItems: NavItem[] = [
  { key: 'home', label: '首页', path: '/' },
  { key: 'library', label: '图书资源', path: '/library-list' },
  { key: 'platform', label: '购书平台', path: '/platform-book-store' },
  { key: 'online', label: '在线教育', path: '/online-book' },
  { key: 'teacher', label: '名师教研', path: '/teacher-list' },
  { key: 'about', label: '关于我们', path: '/about-sketch-list' },
  { key: 'join', label: '加入我们', path: '/join-us' },
  { key: 'user', label: '用户中心', path: '/user-center/auth' },
]

export const footerLinks = [
  { label: '官网首页', href: 'https://www.lxzwedu.com' },
  { label: '图书资源', href: '/library-list' },
  { label: '购书平台', href: '/platform-book-store' },
  { label: '在线教育', href: '/online-book' },
  { label: '名师教研', href: '/teacher-list' },
  { label: '关于我们', href: '/about-sketch-list' },
  { label: '加入我们', href: '/join-us' },
  { label: '接口目录', href: '/interface-center' },
]
