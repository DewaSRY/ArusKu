<script setup lang="ts">
definePageMeta({
  middleware: 'guest',
})

const { t } = useI18n()
const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleSignup = async () => {
  // Validate passwords match
  if (form.value.password !== form.value.confirmPassword) {
    error.value = t('errors.passwordMismatch')
    return
  }

  // Validate password length
  if (form.value.password.length < 6) {
    error.value = t('errors.minLength', { min: 6 })
    return
  }

  try {
    loading.value = true
    error.value = ''
    
    await authStore.signup({
      username: form.value.username,
      email: form.value.email,
      password: form.value.password,
    })
    
    success.value = true
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (err: any) {
    error.value = err.response?.data?.message || t('errors.networkError')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <!-- Language Switcher -->
    <div class="language-switcher-container">
      <LanguageSwitcher />
    </div>

    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <h1 class="auth-title">{{ $t('auth.createAccount') }}</h1>
          <p class="auth-subtitle">{{ $t('auth.joinArusku') }}</p>
        </div>

        <div v-if="success" class="success-message">
          <div class="success-icon">✓</div>
          <p>{{ $t('auth.accountCreated') }}</p>
        </div>

        <form v-else class="auth-form" @submit.prevent="handleSignup">
          <div class="form-group">
            <label for="username" class="form-label">{{ $t('auth.username') }}</label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              class="form-input"
              :placeholder="$t('auth.chooseUsername')"
              required
              minlength="3"
              maxlength="50"
              autocomplete="username"
            >
          </div>

          <div class="form-group">
            <label for="email" class="form-label">{{ $t('auth.email') }}</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-input"
              :placeholder="$t('auth.enterEmail')"
              required
              maxlength="100"
              autocomplete="email"
            >
          </div>

          <div class="form-group">
            <label for="password" class="form-label">{{ $t('auth.password') }}</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-input"
              :placeholder="$t('auth.createPassword')"
              required
              minlength="6"
              autocomplete="new-password"
            >
          </div>

          <div class="form-group">
            <label for="confirmPassword" class="form-label">{{ $t('auth.confirmPassword') }}</label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              class="form-input"
              :placeholder="$t('auth.confirmYourPassword')"
              required
              autocomplete="new-password"
            >
          </div>

          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
            {{ loading ? $t('auth.creatingAccount') : $t('auth.createAccount') }}
          </button>
        </form>

        <div class="auth-footer">
          <p>
            {{ $t('auth.hasAccount') }}
            <NuxtLink to="/login" class="auth-link">{{ $t('auth.signIn') }}</NuxtLink>
          </p>
          <NuxtLink to="/" class="auth-link">{{ $t('common.back') }} to home</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  position: relative;
}

.language-switcher-container {
  position: fixed;
  top: 2rem;
  right: 2rem;
  z-index: 1000;
}

.auth-container {
  width: 100%;
  max-width: 450px;
}

.auth-card {
  background: white;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.auth-subtitle {
  color: #718096;
  font-size: 1rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 600;
  color: #2d3748;
  font-size: 0.875rem;
}

.form-input {
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.error-message {
  padding: 0.75rem 1rem;
  background: #fed7d7;
  color: #c53030;
  border-radius: 10px;
  font-size: 0.875rem;
}

.success-message {
  padding: 2rem;
  background: #c6f6d5;
  color: #22543d;
  border-radius: 10px;
  text-align: center;
}

.success-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.btn {
  padding: 0.875rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-full {
  width: 100%;
}

.auth-footer {
  margin-top: 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  color: #718096;
}

.auth-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

.auth-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .auth-card {
    padding: 2rem;
  }

  .auth-title {
    font-size: 1.75rem;
  }
}
</style>
