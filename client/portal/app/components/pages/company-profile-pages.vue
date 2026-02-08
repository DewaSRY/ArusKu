<template>
  <v-app>
    <!-- Hero Section -->
    <HeroSection />
    <!-- About Section -->
    <AboutSection />

    <!-- Features Section -->
    <FeatureSection />

    <!-- Benefits Section -->
    <BenefitsSection />

    <!-- CTA Section -->
    <CtaSection />
  </v-app>
</template>

<script setup lang="ts">
import HeroSection from "~/components/sections/hero-section.vue";
import AboutSection from "~/components/sections/about-section.vue";
import FeatureSection from "~/components/sections/feature-section.vue";
import BenefitsSection from "~/components/sections/benefits-section.vue";
import CtaSection from "~/components/sections/cta-section.vue";
</script>

<style scoped>
.hero-section {
  background: linear-gradient(
    180deg,
    rgb(var(--v-theme-surface-light)) 0%,
    rgb(var(--v-theme-surface)) 100%
  );
  min-height: 600px;
  display: flex;
  align-items: center;
}

.cta-section {
  background: linear-gradient(
    135deg,
    rgb(var(--v-theme-primary)) 0%,
    rgb(var(--v-theme-secondary)) 100%
  );
}

.gap-4 {
  gap: 1rem;
}
</style>
