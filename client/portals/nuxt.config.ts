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
  ],
  alias: {
    "$types": resolve(__dirname, "types"),
    "$components": resolve(__dirname, "components"),
    "$utils": resolve(__dirname, "utils"),
    "$lib": resolve(__dirname, "lib"),
  },
});