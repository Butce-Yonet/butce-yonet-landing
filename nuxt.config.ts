export default defineNuxtConfig({
  devtools: { enabled: false },

  devServer: {
    port: 9002,
  },
  modules: ["@nuxtjs/tailwindcss"],
  css: ["~/assets/css/main.css"],

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      htmlAttrs: { lang: "tr", "data-theme": "light" },
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
        },
      ],
    },
  },

  runtimeConfig: {
    // Sadece sunucu tarafında erişilebilir
    apiUrl: process.env.NUXT_API_URL || "https://api.butceyonet.com/api",

    // Hem sunucu hem istemci tarafında erişilebilir
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://butceyonet.com",
      dashboardUrl: process.env.NUXT_PUBLIC_DASHBOARD_URL || "https://dashboard.butceyonet.com",
    },
  },

  routeRules: {
    "/": { isr: 60 },
    "/api/**": { headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=120" } },
  },

  nitro: {
    compressPublicAssets: true,
  },
});
