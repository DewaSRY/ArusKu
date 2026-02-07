export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore()

  // Check if user is authenticated
  if (!authStore.isLoggedIn) {
    // Redirect to login page
    return navigateTo('/login')
  }
})
