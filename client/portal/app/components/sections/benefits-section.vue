<template>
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

</template>