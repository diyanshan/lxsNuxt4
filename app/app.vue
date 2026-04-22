<script setup lang="ts">
import { appName } from '~/constants'

useHead({
  title: appName,
})
</script>

<template>
  <NuxtLoadingIndicator color="repeating-linear-gradient(to right,#0056b8 0%,#2c7be5 100%)" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
