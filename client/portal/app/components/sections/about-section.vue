<template>
  <v-container id="about" fluid class="py-16 bg-surface">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" lg="10">
          <div class="text-center mb-12">
            <h2 class="text-h2 text-md-h2 font-weight-bold mb-4">
              {{ $t("landing.about.title") }}
            </h2>
            <p class="text-h6 text-primary font-weight-medium mb-6">
              {{ $t("landing.about.subtitle") }}
            </p>
            <p
              class="text-body-1 text-medium-emphasis mx-auto"
              style="max-width: 800px"
            >
              {{ $t("landing.about.description") }}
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
                    {{ $t("landing.about.mission.title") }}
                  </h3>
                </div>
                <p class="text-body-1">
                  {{ $t("landing.about.mission.description") }}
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
                    {{ $t("landing.about.vision.title") }}
                  </h3>
                </div>
                <p class="text-body-1">
                  {{ $t("landing.about.vision.description") }}
                </p>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>
