<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Header -->
    <UiFormHeader
      :title="$t('signup.title')"
      :subtitle="$t('signup.subtitle')"
    />


    <!-- <UDivider :label="$t('signup.orContinueWith')" class="my-6" /> -->

    <!-- Sign Up Form -->
    <UCard
      :ui="{
        body: 'p-6 sm:p-8 space-y-6',
      }"
      as="div"
      variant="soft"
    >
      <UForm
        ref="formRef"
        :state="formState"
        class="space-y-4"
        @submit="onSubmit"
      >
        <div class="flex flex-col gap-2">
          <!-- Full Name Field -->
          <TextInputUi
            v-model="formState.fullName"
            :label="$t('signup.fullName')"
            :placeholder="$t('signup.fullNamePlaceholder')"
            name="fullName"
            required
          />

          <!-- Email Field -->
          <EmailInputUi
            v-model="formState.email"
            :label="$t('signup.email')"
            :placeholder="$t('signup.emailPlaceholder')"
            name="email"
            required
          />

          <!-- Password Field -->
          <PasswordInputUi
            v-model="formState.password"
            :label="$t('signup.password')"
            :placeholder="$t('signup.passwordPlaceholder')"
            name="password"
            :help="$t('signup.passwordStrength')"
            required
          />

          <!-- Confirm Password Field -->
          <PasswordInputUi
            v-model="formState.confirmPassword"
            :label="$t('signup.confirmPassword')"
            :placeholder="$t('signup.confirmPasswordPlaceholder')"
            name="confirmPassword"
            required
          />

          <!-- Sign Up Button -->
          <SubmitButtonUi
            :label="$t('signup.signUpButton')"
            :loading="isLoading"
            :disabled="!agreeToTerms"
          />
        </div>
      </UForm>
    </UCard>

    <!-- Sign In Link -->
    <div class="text-center mt-6">
      <span class="text-gray-600 dark:text-gray-400">
        {{ $t("signup.hasAccount") }}
      </span>
      <UButton
        :to="'/auth/sign-in'"
        variant="link"
        color="primary"
        :padded="false"
        class="ml-1"
      >
        {{ $t("signup.signInLink") }}
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import PasswordInputUi from "../ui/password-input-ui.vue";
import TextInputUi from "../ui/text-input-ui.vue";
import EmailInputUi from "../ui/email-input-ui.vue";
import SubmitButtonUi from "../ui/submit-button-ui.vue";
import type { FormSubmitEvent } from "@nuxt/ui";

const { t } = useI18n();

// const formRef = ref();
const agreeToTerms = ref(false);
const isLoading = ref(false);

interface SignUpForm {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const formState = reactive<SignUpForm>({
  fullName: undefined,
  email: undefined,
  password: undefined,
  confirmPassword: undefined,
});

const toast = useToast();

const handleGoogleSignUp = () => {
  toast.add({
    title: "Google Sign Up",
    description: "Google authentication coming soon!",
    icon: "i-simple-icons-google",
  });
};

const handleFacebookSignUp = () => {
  toast.add({
    title: "Facebook Sign Up",
    description: "Facebook authentication coming soon!",
    icon: "i-simple-icons-facebook",
  });
};

async function onSubmit(event: FormSubmitEvent<SignUpForm>) {
  // Validate passwords match
  if (formState.password !== formState.confirmPassword) {
    toast.add({
      title: t("signup.passwordMismatch"),
      description: "Please make sure your passwords match.",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  // Validate terms agreement
  if (!agreeToTerms.value) {
    toast.add({
      title: t("signup.termsRequired"),
      color: "warning",
      icon: "i-heroicons-exclamation-triangle",
    });
    return;
  }

  isLoading.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // TODO: Replace with actual API call
    // const response = await $fetch('/api/auth/register', {
    //   method: 'POST',
    //   body: {
    //     name: formState.fullName,
    //     email: formState.email,
    //     password: formState.password
    //   }
    // })

    toast.add({
      title: t("signup.success"),
      description: "Welcome to ArusKu!",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    // Redirect to sign in or dashboard after successful registration
    // await navigateTo('/auth/sign-in')
  } catch (error) {
    toast.add({
      title: t("signup.error"),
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
