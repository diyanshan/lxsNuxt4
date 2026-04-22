export default function preload() {
  return `
    ;(function () {
      const colorModeKey = 'lxs-color-mode'
      const savedMode = localStorage.getItem(colorModeKey) || 'light'
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      const isDark = savedMode === 'dark' || (savedMode === 'system' && prefersDark)

      document.documentElement.classList.toggle('dark', isDark)
    })()
  `
}
