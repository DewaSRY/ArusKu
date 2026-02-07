<template>
  <v-app>
    <!-- App Bar / Navigation -->
    <v-app-bar elevation="2" color="white">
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
          :to="'/auth/login'"
          variant="text"
          color="primary"
          class="d-none d-md-flex"
        >
          {{ $t('nav.signIn') }}
        </v-btn>
        <v-btn
          :to="'/auth/signin'"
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

        <v-list-item :to="'/auth/login'">
          <template v-slot:prepend>
            <v-icon>mdi-login</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.signIn') }}</v-list-item-title>
        </v-list-item>

        <v-list-item :to="'/auth/signin'">
          <template v-slot:prepend>
            <v-icon>mdi-account-plus</v-icon>
          </template>
          <v-list-item-title>{{ $t('nav.signUp') }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <slot />
    </v-main>

    <!-- Footer -->
    <v-footer class="bg-grey-lighten-4 py-8">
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
  </v-app>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import type {LocaleType} from "$types/common"

  const drawer = ref(false)
  const { locale } = useI18n()

  const switchLocale = (newLocale: LocaleType) => {
    locale.value = newLocale
  }

</script>

<style scoped>
.gap-2 {
  gap: 0.5rem;
}
</style>