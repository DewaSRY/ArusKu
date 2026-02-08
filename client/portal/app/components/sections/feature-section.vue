<template>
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
</template>