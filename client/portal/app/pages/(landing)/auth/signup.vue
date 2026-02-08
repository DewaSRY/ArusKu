<template>
  <SignupSection />
</template>

<script setup lang="ts">
import SignupSection from '~/components/sections/signup-section.vue'

// Meta tags for SEO
useHead({
  title: 'Sign Up - ArusKu',
  meta: [
    {
      name: 'description',
      content: 'Create your ArusKu account and start managing your finances smartly.'
    }
  ]
})

definePageMeta({
  layout: "landing-layout",
});
</script>
