<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Header -->
    <FormHeaderUi
      :title="$t('signup.title')"
      :subtitle="$t('signup.subtitle')"
    />


    <UCard
      :ui="{
        body: 'p-6 sm:p-8 space-y-6',
      }"
      as="div"
      variant="soft"
    >
      <UForm
        ref="formRef"
        :schema="SignupRequestFormSchema"
        :state="formState"
        class="space-y-4"
         :validate="validate"
        :validate-on="['blur', 'change', 'input']""
        @submit="onSubmit"
      >
        <div class="flex flex-col gap-2">
          <!-- Full Name Field -->
          <TextInputUi
            v-model="formState.username"
            :label="$t('signup.fullName')"
            :placeholder="$t('signup.fullNamePlaceholder')"
            name="username"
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
            :disabled="isFormInvalid || isLoading"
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
import FormHeaderUi from "../ui/form-header-ui.vue";
import type { FormSubmitEvent, FormError, Form  } from "@nuxt/ui";
import { API_AUTH_SIGNUP } from "$constants/api-path";

import type { SignupRequest , SignupRequestForm} from "$types/requests";
import { SignupRequestFormSchema } from "$types/requests";

const { t } = useI18n();
const formRef = ref<Form<SignupRequestForm> | null>(null)
const defaultState: Partial<SignupRequestForm> = {};
const isLoading = ref(false);
const formState = reactive<Partial<SignupRequestForm> >(defaultState);
  
const isFormInvalid = computed<boolean>(() => {
  if(!formRef.value?.dirty){
    return false
  }
  return (formRef.value?.errors?.length ?? 0) > 0
})

const toast = useToast();


function validate(state: Partial<SignupRequestForm>): FormError[] {
  const errors:FormError<string>[] = []
  if (!state.email) errors.push({ name: 'email', message: 'Required' })
  if (!state.password) errors.push({ name: 'password', message: 'Required' })
  if(state.password && state.confirmPassword){
    if(state.password !== state.confirmPassword){
      errors.push({name: 'confirmPassword', message: "password confirmation don\'t match'"})
    }
  } 
  return errors
}


async function onSubmit(event: FormSubmitEvent<SignupRequestForm>) {
  isLoading.value = true;

  try {
    const body: SignupRequest = {
      email: event.data.email,
      password: event.data.password,
      username: event.data.username,
    };

    await $fetch(API_AUTH_SIGNUP, {
      method: "POST",
      body,
    });

    toast.add({
      title: t("signup.success"),
      description: "Welcome to ArusKu!",
      color: "success",
      icon: "i-heroicons-check-circle",
    });

    await navigateTo("/dashboard");
  } catch (error) {
    toast.add({
      title: t("signup.error"),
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
