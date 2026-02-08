<template>
     <!-- App Bar / Navigation -->
    <v-app-bar elevation="2" :color="appBarColor">
      <v-container class="d-flex align-center">
        <v-app-bar-title class="d-flex align-center">
          <v-icon color="primary" size="32" class="mr-2">mdi-cash-multiple</v-icon>
          <NuxtLink to="/" class="text-decoration-none text-primary font-weight-bold text-h5">
            ArusKu
          </NuxtLink>
        </v-app-bar-title>

        <v-spacer></v-spacer>

        <!-- Desktop Navigation -->
        <v-btn
          text
          href="#about"
          class="d-none d-md-flex"
        >
          {{ $t('nav.about') }}
        </v-btn>
        <v-btn
          text
          href="#features"
          class="d-none d-md-flex"
        >
          {{ $t('nav.features') }}
        </v-btn>

        <v-divider vertical class="mx-4 d-none d-md-flex"></v-divider>

        <!-- Auth Buttons -->
        <v-btn
          :to="'/auth/signin'"
          variant="text"
          color="primary"
          class="d-none d-md-flex"
        >
          {{ $t('nav.signIn') }}
        </v-btn>
        <v-btn
          :to="'/auth/signup'"
          color="primary"
          variant="flat"
          rounded="lg"
          class="d-none d-md-flex"
        >
          {{ $t('nav.signUp') }}
        </v-btn>

        <!-- Language Switcher -->
        <v-menu>
          <template v-slot:activator="{ props }">
            <v-btn icon v-bind="props" class="ml-2">
              <v-icon>mdi-translate</v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item @click="switchLocale('en')">
              <v-list-item-title>English</v-list-item-title>
            </v-list-item>
            <v-list-item @click="switchLocale('id')">
              <v-list-item-title>Indonesia</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>

        <!-- Dark Mode Toggle -->
        <v-btn 
          icon 
          @click="toggleTheme" 
          class="ml-2"
        >
          <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
        </v-btn>

        <!-- Mobile Menu -->
        <v-app-bar-nav-icon
          @click="drawer = !drawer"
          class="d-md-none"
        ></v-app-bar-nav-icon>
      </v-container>
    </v-app-bar>

    <!-- Mobile Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      location="right"
      temporary
    >
      <v-list>
        <v-list-item :to="'/'">
          <template v-slot:prepend>
            <v-icon>mdi-home</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.home') }}</v-list-item-title>
        </v-list-item>

        <v-list-item href="#about">
          <template v-slot:prepend>
            <v-icon>mdi-information</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.about') }}</v-list-item-title>
        </v-list-item>

        <v-list-item href="#features">
          <template v-slot:prepend>
            <v-icon>mdi-feature-search</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.features') }}</v-list-item-title>
        </v-list-item>

        <v-divider class="my-2"></v-divider>

        <v-list-item @click="toggleTheme">
          <template v-slot:prepend>
            <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
          </template>
          <v-list-item-title>{{ isDark ? 'Light Mode' : 'Dark Mode' }}</v-list-item-title>
        </v-list-item>

        <v-divider class="my-2"></v-divider>

        <v-list-item :to="'/auth/signin'">
          <template v-slot:prepend>
            <v-icon>mdi-login</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.signIn') }}</v-list-item-title>
        </v-list-item>

        <v-list-item :to="'/auth/signup'">
          <template v-slot:prepend>
            <v-icon>mdi-account-plus</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.signUp') }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { useTheme } from 'vuetify'
  import type {LocaleType} from "$types/common"

  const drawer = ref(false)
  const { locale } = useI18n()
  
  // Nuxt UI color mode
  const colorMode = useColorMode()
  
  // Vuetify theme
  const theme = useTheme()
  
  // Computed property to check if dark mode is active
  const isDark = computed(() => {
    return colorMode.value === 'dark' || theme.global.current.value.dark
  })

  // Computed property for app bar color based on theme
  const appBarColor = computed(() => {
    return isDark.value ? 'grey-darken-4' : 'white'
  })

  const switchLocale = (newLocale: LocaleType) => {
    locale.value = newLocale
  }

  // Toggle theme for both Vuetify and Nuxt UI
  const toggleTheme = () => {
    // Toggle Nuxt UI color mode
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
    
    // Toggle Vuetify theme
    theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
    
    // Also toggle class on document
    if (colorMode.value === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
    }
  }

</script>