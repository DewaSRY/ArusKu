<template>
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
</template>