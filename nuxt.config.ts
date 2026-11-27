// nuxt.config.ts

// Runs before first paint so the correct theme is on <html> immediately and
// there is no flash of the wrong palette.
//
// Light is the brand default. A visitor's explicit theme selection takes precedence.
const themeScript = `
(function(){try{
  var s=localStorage.getItem('ms-theme');
  var t=(s==='light'||s==='dark')?s:'light';
  document.documentElement.dataset.theme=t;
  document.documentElement.style.colorScheme=t;
}catch(e){document.documentElement.dataset.theme='light';}})();
`.trim()

export default defineNuxtConfig({
  css: [
    "@fontsource-variable/inter",
    "vuetify/styles",
    "@mdi/font/css/materialdesignicons.css",
    "~/assets/css/tokens.css",
    "~/assets/css/portfolio.css",
  ],

  build: {
    transpile: ["vuetify"],
  },

  app: {
    head: {
      title: "Matina Safaei | Full-Stack Developer & Team Lead",
      htmlAttrs: { lang: "en", "data-theme": "light" },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Matina Safaei is a frontend-focused full-stack developer and team lead building dashboards and real-time interfaces with React, Vue, and TypeScript.",
        },
        { name: "theme-color", content: "#f7f1e8" },
      ],
      script: [{ innerHTML: themeScript, tagPosition: "head" }],
    },
  },

  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["vuetify-nuxt-module"],

  runtimeConfig: {
    feedbackApiKey: process.env.FEEDBACK_API_KEY,
    feedbackToEmail: process.env.FEEDBACK_TO_EMAIL,
    feedbackFromEmail: process.env.FEEDBACK_FROM_EMAIL,

    public: {
      // Set NUXT_PUBLIC_CALENDLY_URL to your booking link and the "Book a call"
      // button appears as the primary contact CTA. Left empty, it stays hidden
      // rather than rendering a button that goes nowhere.
      calendlyUrl: process.env.NUXT_PUBLIC_CALENDLY_URL || "",
    },
  },

  vuetify: {
    // NOTE: this module reads Vuetify config from `vuetifyOptions`. The previous
    // top-level `theme` key here was silently ignored.
    vuetifyOptions: {
      theme: {
        defaultTheme: "portfolioLight",
        themes: {
          portfolioLight: {
            dark: false,
            colors: {
              background: "#f7f1e8",
              surface: "#fffbf5",
              primary: "#764627",
              secondary: "#b78d6b",
              error: "#a92318",
              success: "#1a6f2b",
              warning: "#8a5a00",
              "on-background": "#2d1e16",
              "on-surface": "#2d1e16",
              "on-primary": "#fffbf5",
            },
          },
          portfolioDark: {
            dark: true,
            colors: {
              background: "#1b1410",
              surface: "#251b15",
              primary: "#eab98c",
              secondary: "#f6cfaa",
              error: "#f4776b",
              success: "#4ec77a",
              warning: "#e8b054",
              "on-background": "#f8eee1",
              "on-surface": "#f8eee1",
              "on-primary": "#2e1c11",
            },
          },
        },
      },
    },
  },
})
