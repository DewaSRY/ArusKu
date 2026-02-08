<template>
  <CompanyProfilePages />
</template>

<script setup lang="ts">
import CompanyProfilePages from "~/components/pages/company-profile-pages.vue";

definePageMeta({
  layout: "landing-layout",
});

useHead({
  title: "ArusKu - Smart Transaction Management",
  meta: [
    {
      name: "description",
      content:
        "Track every transaction, understand your spending patterns, and make wiser financial decisions with ArusKu.",
    },
  ],
});
</script>
