<template>
  <v-app>
    <!-- header -->
    <landingHeader/>
    <!-- Main Content -->
    <v-main>
      <slot />
    </v-main>
    <!-- Footer -->
    <landingFooter/>
  </v-app>
</template>

<script setup lang="ts">
  import landingHeader from '~/components/layouts/landing-header.vue'
  import landingFooter from '~/components/layouts/landing-footer.vue'
</script>
