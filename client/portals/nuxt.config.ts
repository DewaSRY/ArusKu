// https://nuxt.com/docs/api/configuration/nuxt-config
import { resolve } from "pathe";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/test-utils",
    "@nuxt/ui",
    "@nuxt/a11y",
    "vuetify-nuxt-module",
    "@nuxtjs/tailwindcss",
  ],
  alias: {
    $types: resolve(__dirname, "types"),
    $components: resolve(__dirname, "components"),
    $utils: resolve(__dirname, "utils"),
    $lib: resolve(__dirname, "lib"),
    $assets: resolve(__dirname, "assets"),
  },
  css: ["@/assets/css/main.css"],
  runtimeConfig: {
    public: {
      apiBaseUrl:
        process.env.NUXT_PUBLIC_API_BASE_URL || "http://localhost:8080",
    },
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },
  vuetify: {
    moduleOptions: {
      /* module specific options */
    },
    vuetifyOptions: {
      /* vuetify options */
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            colors: {
              primary: "#667eea",
              secondary: "#764ba2",
              accent: "#ffd700",
              error: "#ff5252",
              info: "#2196F3",
              success: "#4CAF50",
              warning: "#FFC107",
            },
          },
        },
      },
    },
  },
});
