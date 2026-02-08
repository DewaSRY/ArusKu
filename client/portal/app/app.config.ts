// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineAppConfig({
  ui: {
    theme: {
      default: "light",
    },
    input: {
      slots: {
        base: "border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
        placeholder: "text-gray-400",
      },
      default: {
        size: "lg", // default size
        color: "primary",
      },
    },
  },
});
