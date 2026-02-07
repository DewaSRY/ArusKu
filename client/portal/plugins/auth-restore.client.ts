export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  
  // Restore auth state from localStorage on client side
  if (process.client) {
    authStore.restoreAuthState()
  }
})
