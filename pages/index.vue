<script setup>
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl;
const ogImage = `${siteUrl}/og-image.png`;

const { data: stats } = await useFetch("/api/stats", {
  default: () => ({
    books:    12,
    newBooks: 3,
    users:    5,
    newUsers: 0,
    tx:       506,
    newTx:    208,
    volume:   9328373.66,
    income:   5529126.16,
    expense:  3799247.5,
    subs:     16,
    newSubs:  1,
    goals:    1,
    newGoals: 0,
    recurring:   75,
    goalSavings: 3000,
    avgGoalSavings: 3000,
  }),
});

useSeoMeta({
  title: "Ücretsiz Gelir Gider Takip Uygulaması | Bütçe Yönet",
  description:
    "Gelir gider takibini çoklu defter ve kategori bazlı raporlarla kolaylaştırın. Kişisel ve işletme bütçenizi tek ekranda yönetin. Ücretsiz, KVKK uyumlu.",
  ogTitle: "Ücretsiz Gelir Gider Takip Uygulaması | Bütçe Yönet",
  ogDescription: "Çoklu defter, kategori analizi ve profesyonel raporlama. Ücretsiz başlayın.",
  ogType: "website",
  ogUrl: siteUrl,
  ogSiteName: "Bütçe Yönet",
  ogImage,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageAlt: "Bütçe Yönet — Gelir gider takip uygulaması",
  twitterCard: "summary_large_image",
  twitterTitle: "Bütçe Yönet — Finansal netlik, tek ekranda",
  twitterDescription: "Çoklu defter, kategori analizi ve profesyonel raporlama. Ücretsiz başlayın.",
  twitterImage: ogImage,
  twitterSite: "@butceyonet",
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
});

useHead({
  link: [
    { rel: "canonical", href: siteUrl },
    { rel: "alternate", hreflang: "tr", href: siteUrl },
    { rel: "alternate", hreflang: "en", href: `${siteUrl}/en` },
    { rel: "alternate", hreflang: "x-default", href: siteUrl },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: "Bütçe Yönet",
            description: "Finansal netlik, herkes için.",
            inLanguage: "tr-TR",
            potentialAction: {
              "@type": "SearchAction",
              target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/?s={search_term_string}` },
              "query-input": "required name=search_term_string",
            },
          },
          {
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "Bütçe Yönet",
            url: siteUrl,
            logo: {
              "@type": "ImageObject",
              url: `${siteUrl}/logo.png`,
              width: 512,
              height: 512,
            },
            sameAs: [],
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${siteUrl}/#app`,
            name: "Bütçe Yönet",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            url: siteUrl,
            description: "Gelir ve giderlerinizi çoklu defter, kategori bazlı raporlama ve dönemsel analizlerle yönetin.",
            featureList: [
              "Çoklu Defter Yönetimi",
              "Kategori Bazlı Analiz",
              "Dönemsel Karşılaştırma",
              "PDF/Excel Raporları",
              "KVKK Uyumlu",
            ],
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "TRY",
              availability: "https://schema.org/InStock",
            },
            publisher: { "@id": `${siteUrl}/#organization` },
          },
        ],
      }),
    },
  ],
});
</script>

<template>
  <div>
    <AppNavbar />
    <AppHero />
    <AppTicker :stats="stats" />
    <AppStats :stats="stats" />
    <AppFeatures />
    <AppPreview />
    <AppCta />
    <AppFooter />
  </div>
</template>
