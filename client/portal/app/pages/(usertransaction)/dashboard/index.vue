<template>
  <UserDashboardPages />
</template>

<script setup lang="ts">
import UserDashboardPages from "~/components/pages/user-dashboard-pages.vue";

definePageMeta({
  layout: "user-layout",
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
