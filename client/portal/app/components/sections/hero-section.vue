<template>
  <v-container fluid class="hero-section py-16">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="8">
          <div class="text-center">
            <h1 class="text-h1 text-md-h1 font-weight-bold mb-6">
              {{ $t("landing.hero.title") }}
            </h1>
            <p class="text-h5 text-primary font-weight-medium mb-4">
              {{ $t("landing.hero.subtitle") }}
            </p>
            <p class="text-h6 text-md-h5 mb-8">
              {{ $t("landing.hero.tagline") }}
            </p>
            <p class="text-body-1 text-medium-emphasis mb-12">
              {{ $t("landing.hero.description") }}
            </p>
            <div class="d-flex flex-column flex-sm-row gap-4 justify-center">
              <v-btn
                :to="'/auth/signin'"
                color="primary"
                size="x-large"
                elevation="8"
                rounded="lg"
              >
                {{ $t("landing.hero.cta.getStarted") }}
              </v-btn>
              <v-btn
                href="#about"
                color="primary"
                size="x-large"
                variant="outlined"
                elevation="8"
                rounded="lg"
              >
                {{ $t("landing.hero.cta.learnMore") }}
              </v-btn>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>
