<template>
    <!-- Footer -->
    <v-footer :class="footerClass" class="py-8">
      <v-container>
        <v-row>
          <v-col cols="12" md="4">
            <div class="d-flex align-center mb-4">
              <v-icon color="primary" size="32" class="mr-2">mdi-cash-multiple</v-icon>
              <h3 class="text-h6 font-weight-bold">ArusKu</h3>
            </div>
            <p class="text-body-2 text-medium-emphasis">
              {{ $t('landing.hero.subtitle') }}
            </p>
          </v-col>

          <v-col cols="12" md="4">
            <h4 class="text-subtitle-1 font-weight-bold mb-3">Quick Links</h4>
            <v-list density="compact" class="bg-transparent">
              <v-list-item :to="'/'" class="px-0">
                <v-list-item-title>{{ $t('nav.home') }}</v-list-item-title>
              </v-list-item>
              <v-list-item href="#about" class="px-0">
                <v-list-item-title>{{ $t('nav.about') }}</v-list-item-title>
              </v-list-item>
              <v-list-item href="#features" class="px-0">
                <v-list-item-title>{{ $t('nav.features') }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-col>

          <v-col cols="12" md="4">
            <h4 class="text-subtitle-1 font-weight-bold mb-3">Connect</h4>
            <div class="d-flex gap-2">
              <v-btn icon size="small" variant="tonal">
                <v-icon>mdi-facebook</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="tonal">
                <v-icon>mdi-twitter</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="tonal">
                <v-icon>mdi-instagram</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="tonal">
                <v-icon>mdi-linkedin</v-icon>
              </v-btn>
            </div>
          </v-col>
        </v-row>

        <v-divider class="my-6"></v-divider>

        <v-row>
          <v-col cols="12" class="text-center">
            <p class="text-body-2 text-medium-emphasis">
              © {{ new Date().getFullYear() }} ArusKu. All rights reserved.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'

const theme = useTheme()
const colorMode = useColorMode()

// Computed class for footer background based on theme
const footerClass = computed(() => {
  const isDark = colorMode.value === 'dark' || theme.global.current.value.dark
  return isDark ? 'bg-grey-darken-4' : 'bg-grey-lighten-4'
})
</script>