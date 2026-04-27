<script setup>
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl;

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
  }),
});

useSeoMeta({
  title: "Bütçe Yönet — Finansal netlik, tek ekranda",
  description:
    "Gelir ve giderlerinizi dönemlik ve kategori bazında yönetin. Profesyonel raporlarla finansal kontrolünüzü Bütçe Yönet ile sağlayın.",
  keywords: "bütçe yönetimi, gelir gider takip, kişisel finans, çoklu defter, muhasebe",
  ogTitle: "Bütçe Yönet — Finansal netlik, tek ekranda",
  ogDescription: "Gelir-gider takibi, çoklu defter ve profesyonel raporlama.",
  ogType: "website",
  ogUrl: siteUrl,
  ogSiteName: "Bütçe Yönet",
  twitterCard: "summary_large_image",
  twitterTitle: "Bütçe Yönet — Finansal netlik, tek ekranda",
  twitterDescription: "Gelir-gider takibi, çoklu defter ve profesyonel raporlama.",
  robots: "index, follow",
});

useHead({
  link: [{ rel: "canonical", href: siteUrl }],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Bütçe Yönet",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        url: siteUrl,
        description: "Gelir ve giderlerinizi dönemlik ve kategori bazında yönetin.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
        author: { "@type": "Organization", name: "Bütçe Yönet", url: siteUrl },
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
