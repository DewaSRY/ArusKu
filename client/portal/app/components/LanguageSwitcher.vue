<template>
  <v-menu>
    <template #activator="{ props }">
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
        v-for="loc in availableLocales"
        :key="loc.code"
        :active="loc.code === currentLocale"
        @click="switchLocale(loc.code)"
      >
        <v-list-item-title>{{ loc.name }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n()

const availableLocales = computed(() => locales.value)
const currentLocale = computed(() => locale.value)

const switchLocale = (newLocale: string) => {
  locale.value = newLocale as typeof locale.value
}
</script>
