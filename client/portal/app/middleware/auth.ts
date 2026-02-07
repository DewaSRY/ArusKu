export default defineNuxtRouteMiddleware((_to, _from) => {
  const authStore = useAuthStore()

  // Check if user is authenticated
  if (!authStore.isLoggedIn) {
    // Redirect to login page
    return navigateTo('/login')
  }
})
