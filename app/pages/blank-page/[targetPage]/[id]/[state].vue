<script setup lang="ts">
const route = useRoute()
const params = route.params as Record<string, string | string[] | undefined>

function getParam(name: string) {
  const value = params[name]
  if (Array.isArray(value))
    return value[0] || ''

  return value || ''
}

const targetPage = getParam('targetPage').replace(/[^a-zA-Z0-9-]/g, '')
const id = encodeURIComponent(getParam('id').trim())
const state = encodeURIComponent(getParam('state').trim())

let redirectPath = '/'

if (targetPage) {
  if (targetPage === 'library-list') {
    redirectPath = '/library-list'
  }
  else {
    const segments = [targetPage, id, state].filter(segment => segment.length > 0)
    redirectPath = `/${segments.join('/')}`
  }
}

await navigateTo(redirectPath, { redirectCode: 302 })
</script>

<template>
  <div />
</template>
