// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@pinia/nuxt",
    "@nuxtjs/tailwindcss",
    "@nuxtjs/i18n",
    "@nuxt/eslint",
    "vuetify-nuxt-module",
  ],

  i18n: {
    vueI18n: "./i18n.config.ts",
    locales: [
      {
        code: "en",
        iso: "en-US",
        name: "English",
        file: "en.json",
      },
      {
        code: "id",
        iso: "id-ID",
        name: "Bahasa Indonesia",
        file: "id.json",
      },
    ],
    defaultLocale: "en",
    strategy: "no_prefix",
    langDir: "locales/",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
  },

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

  // Vuetify configuration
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

  // Tailwind CSS configuration
  tailwindcss: {
    cssPath: "~/assets/css/tailwind.css",
    configPath: "tailwind.config.js",
  },

  alias: {
    "@utils": "./app/utils",
    "@components": "./app/components",
    "@stores": "./app/stores",
    "@composables": "./app/composables",
    "@types": "./app/types",
  },
});
