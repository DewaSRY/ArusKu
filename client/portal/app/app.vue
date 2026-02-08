<template>
  <VApp>
    <UApp>
      <NuxtRouteAnnouncer />
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UApp>
  </VApp>
</template>

<script setup>
// Initialize color mode but don't force it
const colorMode = useColorMode()

// Sync with system preference on mount
onMounted(() => {
  // Check if user has a saved preference
  const savedPreference = localStorage.getItem('nuxt-color-mode')
  if (savedPreference) {
    colorMode.preference = savedPreference
  }
})
</script>
