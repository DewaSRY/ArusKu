// https://nuxt.com/docs/api/configuration/nuxt-config
import { resolve } from "pathe";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxt/a11y",
    "@nuxt/eslint",
    "@nuxt/hints",
    "@nuxt/image",
    "@nuxt/test-utils",
    "vuetify-nuxt-module",
    "@nuxtjs/i18n",
    "@nuxt/fonts",
    "@nuxt/ui",
    "@nuxtjs/color-mode",
  ],
  css: [
    "vuetify/styles", // Vuetify base styles
    "$assets/css/main.css",
  ],

  build: {
    transpile: ["vuetify"],
  },

  alias: {
    $types: resolve(__dirname, "types"),
    $components: resolve(__dirname, "components"),
    $utils: resolve(__dirname, "utils"),
    $lib: resolve(__dirname, "lib"),
    $assets: resolve(__dirname, "assets"),
  },

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: "dark",
        themes: {
          light: {
            colors: {
              primary: "#667eea",
              secondary: "#764ba2",
              success: "#4CAF50",
              warning: "#FFC107",
              error: "#FF5252",
            },
          },
          dark: {
            dark: true,
            colors: {
              primary: "#667eea",
              secondary: "#764ba2",
              success: "#4CAF50",
              warning: "#FFC107",
              error: "#FF5252",
            },
          },
        },
      },
    },
  },
  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", file: "en.json" },
      { code: "id", file: "id.json" },
    ],
  },
  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
        weights: ["400", "500", "700"],
        styles: ["normal", "italic"],
      },
      {
        name: "Inter",
        provider: "local",
        src: [
          "fonts/Inter-VariableFont_opsz,wght.ttf",
          "/fonts/Inter-Italic-VariableFont_opsz,wght.ttf",
          "/fonts/Inter-Medium.woff2",
          "/fonts/Inter-Bold.woff2",
        ],
      },
    ],
  },
  colorMode: {
    preference: "system", // Respect system preference
    fallback: "light", // fallback value if not system preference found
    hid: "nuxt-color-mode-script",
    globalName: "__NUXT_COLOR_MODE__",
    componentName: "ColorScheme",
    classPrefix: "",
    classSuffix: "", // Nuxt UI works best with an empty suffix
    storageKey: "nuxt-color-mode",
    dataValue: "theme", // This is important for Nuxt UI
  },
});
