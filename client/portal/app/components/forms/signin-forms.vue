<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Header -->
    <FormHeaderUi
      :title="$t('signin.title')"
      :subtitle="$t('signin.subtitle')"
    />
    <!-- Sign In Form -->
    <UCard
      :ui="{
        body: 'p-6 sm:p-8 space-y-6',
      }"
      as="div"
      variant="subtle"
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
            v-model="formState.email"
            :label="$t('signin.email')"
            :placeholder="$t('signin.emailPlaceholder')"
            name="email"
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
import FormHeaderUi from "../ui/form-header-ui.vue";
import type { FormSubmitEvent, FormError, Form } from "@nuxt/ui";

import type { LoginRequest } from "$types/requests";
import { LoginRequestSchema } from "$types/requests";
import { API_AUTH_SIGNIN } from "$constants/api-path";
const { t } = useI18n();

const defaultState: Partial<LoginRequest> = {};
const formState = reactive<Partial<LoginRequest>>({
  password: undefined,
  email: undefined,
});

const toast = useToast();
const isLoading = ref(false);
const formRef = ref<Form<LoginRequest> | null>(null);

const isFormInvalid = computed<boolean>(() => {
  if (!formRef.value?.dirty) {
    return false;
  }
  return (formRef.value?.errors?.length ?? 0) > 0;
});

async function onSubmit(event: FormSubmitEvent<LoginRequest>) {
  isLoading.value = true;

  try {
    const body: LoginRequest = {
      email: event.data.email,
      password: event.data.password,
    };

    await $fetch(API_AUTH_SIGNIN, {
      method: "POST",
      body,
    });

    toast.add({
      title: t("signin.success"),
      description: "Welcome back to ArusKu!",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    await navigateTo("/dashboard");
  } catch (error) {
    toast.add({
      title: t("signin.error"),
      description: "Please try again.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
  } finally {
    isLoading.value = false;
    Object.assign(formState, defaultState);
  }
}
</script>

<style scoped>
/* Add custom animations if needed */
</style>
