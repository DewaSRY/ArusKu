<template>
  <v-container fluid class="fill-height pa-0">
    <v-row no-gutters class="fill-height">
      <!-- Left Side - Hero Section (Hidden on mobile) -->
      <v-col cols="12" md="6" class="d-none d-md-flex">
        <v-sheet class="hero-section w-100 h-100 d-flex flex-column justify-center align-center pa-12">
          <v-icon size="80" color="white" class="mb-6">mdi-cash-multiple</v-icon>
          <h2 class="text-h3 font-weight-bold text-white mb-4 text-center">
            {{ $t('landing.hero.title') }}
          </h2>
          <p class="text-h6 text-white text-center mb-4">
            {{ $t('landing.hero.subtitle') }}
          </p>
          <p class="text-body-1 text-white text-center" style="max-width: 400px">
            {{ $t('landing.hero.description') }}
          </p>
        </v-sheet>
      </v-col>

      <!-- Right Side - Sign Up Form -->
      <v-col cols="12" md="6">
        <v-sheet class="form-section w-100 h-100 d-flex align-center justify-center pa-6">
          <v-card
            class="sign-up-card pa-8"
            elevation="0"
            max-width="480"
            width="100%"
          >
            <SignupForms/>
          </v-card>
        </v-sheet>
      </v-col>
    </v-row>

    <!-- Snackbar for notifications -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="3000"
      location="top"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn
          variant="text"
          @click="snackbar.show = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import SignupForms from "../forms/signup-forms.vue"

const { t } = useI18n()

const snackbar = reactive({
  show: false,
  message: '',
  color: 'success'
})
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, rgb(var(--v-theme-secondary)) 100%);
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -100px;
  left: -100px;
}

.hero-section::after {
  content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  bottom: -50px;
  right: -50px;
}

.form-section {
  background: rgb(var(--v-theme-surface));
}

.sign-up-card {
  animation: slideInUp 0.5s ease-out;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 960px) {
  .sign-up-card {
    max-width: 100% !important;
  }
}
</style>
