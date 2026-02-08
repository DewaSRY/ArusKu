<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Header -->
    <UiFormHeader
      :title="$t('signin.title')"
      :subtitle="$t('signin.subtitle')"
    />
    <!-- Sign In Form -->
    <UCard
      :ui="{
        body: 'p-6 sm:p-8 space-y-6',
      }"
      as="div"
      variant="soft"
    >
      <UForm
        :schema="LoginRequestSchema"
        :state="formState"
        class="space-y-4"
        @submit="onSubmit"
      >
        <div class="flex flex-col gap-2">
          <!-- Email Field -->
          <EmailInputUi
            v-model="formState.username"
            :label="$t('signin.email')"
            :placeholder="$t('signin.emailPlaceholder')"
            name="username"
            required
          />

          <!-- Password Field -->
          <PasswordInputUi
            v-model="formState.password"
            :label="$t('signin.password')"
            :placeholder="$t('signin.passwordPlaceholder')"
            name="password"
            required
          />
  
        <!-- Sign In Button -->
        <SubmitButtonUi
          :label="$t('signin.signInButton')"
          :loading="isLoading"
        />
              </div>
      </UForm>
    </UCard>

    <!-- Sign Up Link -->
    <div class="text-center mt-6">
      <span class="text-gray-600 dark:text-gray-400">
        {{ $t("signin.noAccount") }}
      </span>
      <UButton
        :to="'/auth/signin'"
        variant="link"
        color="primary"
        :padded="false"
        class="ml-1"
      >
        {{ $t("signin.signUpLink") }}
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import PasswordInputUi from "../ui/password-input-ui.vue";
// import TextInputUi from "../ui/text-input-ui.vue";
import EmailInputUi from "../ui/email-input-ui.vue";
import SubmitButtonUi from "../ui/submit-button-ui.vue";

import type { LoginRequest } from "$types/requests";
import { LoginRequestSchema } from "$types/requests";
import type { FormSubmitEvent } from "@nuxt/ui";

const { t } = useI18n();

const formState = reactive<Partial<LoginRequest>>({
  password: undefined,
  username: undefined,
});

const toast = useToast();
// const rememberMe = ref(false);
const isLoading = ref(false);

const handleGoogleSignIn = () => {
  toast.add({
    title: "Google Sign In",
    description: "Google authentication coming soon!",
    icon: "i-simple-icons-google",
  });
};

const handleFacebookSignIn = () => {
  toast.add({
    title: "Facebook Sign In",
    description: "Facebook authentication coming soon!",
    icon: "i-simple-icons-facebook",
  });
};

async function onSubmit(event: FormSubmitEvent<LoginRequest>) {
  isLoading.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // TODO: Replace with actual API call
    // const response = await $fetch('/api/auth/login', {
    //   method: 'POST',
    //   body: event.data
    // });

    toast.add({
      title: t("signin.success"),
      description: "Welcome back to ArusKu!",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    // Redirect to dashboard after successful login
    // await navigateTo('/dashboard');
  } catch (error) {
    toast.add({
      title: t("signin.error"),
      description: "Please try again.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  } finally {
    isLoading.value = false;
  }
}
</script>

<style scoped>
/* Add custom animations if needed */
</style>
