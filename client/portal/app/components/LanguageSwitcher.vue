<template>
  <v-menu>
    <template v-slot:activator="{ props }">
      <v-btn
        v-bind="props"
        icon
        variant="text"
        :aria-label="$t('common.language')"
      >
        <v-icon>mdi-translate</v-icon>
      </v-btn>
    </template>
    <v-list>
      <v-list-item
        v-for="locale in availableLocales"
        :key="locale.code"
        :active="locale.code === currentLocale"
        @click="switchLocale(locale.code)"
      >
        <v-list-item-title>{{ locale.name }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n()

const availableLocales = computed(() => locales.value)
const currentLocale = computed(() => locale.value)

const switchLocale = (newLocale: string) => {
  locale.value = newLocale
}
</script>
