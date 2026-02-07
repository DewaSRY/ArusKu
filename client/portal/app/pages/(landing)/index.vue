<template>
  <v-app>
    <!-- Hero Section -->
    <v-container fluid class="hero-section py-16">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="10" lg="8">
            <div class="text-center">
              <h1 class="text-h1 text-md-h1 font-weight-bold mb-6">
                {{ $t('landing.hero.title') }}
              </h1>
              <p class="text-h5 text-primary font-weight-medium mb-4">
                {{ $t('landing.hero.subtitle') }}
              </p>
              <p class="text-h6 text-md-h5 mb-8">
                {{ $t('landing.hero.tagline') }}
              </p>
              <p class="text-body-1 text-medium-emphasis mb-12">
                {{ $t('landing.hero.description') }}
              </p>
              <div class="d-flex flex-column flex-sm-row gap-4 justify-center">
                <v-btn
                  :to="'/auth/signin'"
                  color="primary"
                  size="x-large"
                  elevation="8"
                  rounded="lg"
                >
                  {{ $t('landing.hero.cta.getStarted') }}
                </v-btn>
                <v-btn
                  href="#about"
                  color="primary"
                  size="x-large"
                  variant="outlined"
                  elevation="8"
                  rounded="lg"
                >
                  {{ $t('landing.hero.cta.learnMore') }}
                </v-btn>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-container>

    <!-- About Section -->
    <v-container id="about" fluid class="py-16 bg-surface">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" lg="10">
            <div class="text-center mb-12">
              <h2 class="text-h2 text-md-h2 font-weight-bold mb-4">
                {{ $t('landing.about.title') }}
              </h2>
              <p class="text-h6 text-primary font-weight-medium mb-6">
                {{ $t('landing.about.subtitle') }}
              </p>
              <p class="text-body-1 text-medium-emphasis mx-auto" style="max-width: 800px">
                {{ $t('landing.about.description') }}
              </p>
            </div>

            <v-row class="mt-12">
              <!-- Mission Card -->
              <v-col cols="12" md="6">
                <v-card
                  class="pa-8 h-100"
                  elevation="8"
                  rounded="xl"
                  color="blue-lighten-5"
                >
                  <div class="d-flex align-center mb-4">
                    <v-avatar color="primary" size="56" class="mr-4">
                      <v-icon size="32" color="white">mdi-lightning-bolt</v-icon>
                    </v-avatar>
                    <h3 class="text-h5 font-weight-bold">
                      {{ $t('landing.about.mission.title') }}
                    </h3>
                  </div>
                  <p class="text-body-1">
                    {{ $t('landing.about.mission.description') }}
                  </p>
                </v-card>
              </v-col>

              <!-- Vision Card -->
              <v-col cols="12" md="6">
                <v-card
                  class="pa-8 h-100"
                  elevation="8"
                  rounded="xl"
                  color="purple-lighten-5"
                >
                  <div class="d-flex align-center mb-4">
                    <v-avatar color="secondary" size="56" class="mr-4">
                      <v-icon size="32" color="white">mdi-eye</v-icon>
                    </v-avatar>
                    <h3 class="text-h5 font-weight-bold">
                      {{ $t('landing.about.vision.title') }}
                    </h3>
                  </div>
                  <p class="text-body-1">
                    {{ $t('landing.about.vision.description') }}
                  </p>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-container>

    <!-- Features Section -->
    <v-container fluid class="py-16">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" lg="10">
            <div class="text-center mb-12">
              <h2 class="text-h2 text-md-h2 font-weight-bold mb-4">
                {{ $t('landing.features.title') }}
              </h2>
              <p class="text-h6 text-medium-emphasis">
                {{ $t('landing.features.subtitle') }}
              </p>
            </div>

            <v-row>
              <!-- Feature: Tracking -->
              <v-col cols="12" sm="6" lg="4">
                <v-card class="pa-6 h-100" elevation="4" rounded="xl" hover>
                  <v-avatar color="blue-lighten-4" size="64" class="mb-4">
                    <v-icon size="40" color="primary">mdi-clipboard-check</v-icon>
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold mb-2">
                    {{ $t('landing.features.items.tracking.title') }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis">
                    {{ $t('landing.features.items.tracking.description') }}
                  </p>
                </v-card>
              </v-col>

              <!-- Feature: Insights -->
              <v-col cols="12" sm="6" lg="4">
                <v-card class="pa-6 h-100" elevation="4" rounded="xl" hover>
                  <v-avatar color="green-lighten-4" size="64" class="mb-4">
                    <v-icon size="40" color="success">mdi-chart-bar</v-icon>
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold mb-2">
                    {{ $t('landing.features.items.insights.title') }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis">
                    {{ $t('landing.features.items.insights.description') }}
                  </p>
                </v-card>
              </v-col>

              <!-- Feature: Categories -->
              <v-col cols="12" sm="6" lg="4">
                <v-card class="pa-6 h-100" elevation="4" rounded="xl" hover>
                  <v-avatar color="yellow-lighten-4" size="64" class="mb-4">
                    <v-icon size="40" color="warning">mdi-tag-multiple</v-icon>
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold mb-2">
                    {{ $t('landing.features.items.categories.title') }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis">
                    {{ $t('landing.features.items.categories.description') }}
                  </p>
                </v-card>
              </v-col>

              <!-- Feature: Budget -->
              <v-col cols="12" sm="6" lg="4">
                <v-card class="pa-6 h-100" elevation="4" rounded="xl" hover>
                  <v-avatar color="purple-lighten-4" size="64" class="mb-4">
                    <v-icon size="40" color="secondary">mdi-currency-usd</v-icon>
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold mb-2">
                    {{ $t('landing.features.items.budget.title') }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis">
                    {{ $t('landing.features.items.budget.description') }}
                  </p>
                </v-card>
              </v-col>

              <!-- Feature: Reports -->
              <v-col cols="12" sm="6" lg="4">
                <v-card class="pa-6 h-100" elevation="4" rounded="xl" hover>
                  <v-avatar color="red-lighten-4" size="64" class="mb-4">
                    <v-icon size="40" color="error">mdi-file-chart</v-icon>
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold mb-2">
                    {{ $t('landing.features.items.reports.title') }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis">
                    {{ $t('landing.features.items.reports.description') }}
                  </p>
                </v-card>
              </v-col>

              <!-- Feature: Secure -->
              <v-col cols="12" sm="6" lg="4">
                <v-card class="pa-6 h-100" elevation="4" rounded="xl" hover>
                  <v-avatar color="indigo-lighten-4" size="64" class="mb-4">
                    <v-icon size="40" color="indigo">mdi-shield-lock</v-icon>
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold mb-2">
                    {{ $t('landing.features.items.secure.title') }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis">
                    {{ $t('landing.features.items.secure.description') }}
                  </p>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-container>

    <!-- Benefits Section -->
    <v-container fluid class="py-16 bg-surface">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="10" lg="8">
            <h2 class="text-h2 text-md-h2 font-weight-bold mb-12 text-center">
              {{ $t('landing.benefits.title') }}
            </h2>
            <v-row>
              <v-col
                v-for="(benefit, key) in $tm('landing.benefits.items')"
                :key="key"
                cols="12"
                md="6"
              >
                <div class="d-flex align-start">
                  <v-avatar color="success" size="32" class="mr-4 mt-1 shrink-0">
                    <v-icon size="20" color="white">mdi-check-bold</v-icon>
                  </v-avatar>
                  <p class="text-body-1">{{ benefit }}</p>
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-container>

    <!-- CTA Section -->
    <v-container fluid class="cta-section py-16">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="10" lg="8">
            <div class="text-center">
              <h2 class="text-h2 text-md-h2 font-weight-bold text-white mb-6">
                {{ $t('landing.cta.title') }}
              </h2>
              <p class="text-h6 text-blue-lighten-4 mb-8">
                {{ $t('landing.cta.description') }}
              </p>
              <v-btn
                :to="'/auth/signin'"
                color="white"
                size="x-large"
                elevation="12"
                rounded="lg"
                class="text-primary"
              >
                {{ $t('landing.cta.button') }}
              </v-btn>
              <p class="text-body-2 text-blue-lighten-4 mt-6">
                {{ $t('landing.cta.note') }}
              </p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-container>
  </v-app>
</template>

<script setup lang="ts">

definePageMeta({
  layout: "landing-layout"
})

useHead({
  title: 'ArusKu - Smart Transaction Management',
  meta: [
    {
      name: 'description',
      content: 'Track every transaction, understand your spending patterns, and make wiser financial decisions with ArusKu.'
    }
  ]
})

</script>

<style scoped>
.hero-section {
  background: linear-gradient(180deg, rgb(var(--v-theme-surface-light)) 0%, rgb(var(--v-theme-surface)) 100%);
  min-height: 600px;
  display: flex;
  align-items: center;
}

.cta-section {
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, rgb(var(--v-theme-secondary)) 100%);
}

.gap-4 {
  gap: 1rem;
}
</style>
