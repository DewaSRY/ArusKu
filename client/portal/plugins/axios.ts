export default defineNuxtPlugin(() => {
  const apiClient = useApiClient()

  return {
    provide: {
      api: apiClient,
    },
  }
})
