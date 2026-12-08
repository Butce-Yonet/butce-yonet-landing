<script setup>
import { I18N } from "~/lib/i18n";
import { getStats } from "~/lib/stats";

const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl;
const ogImage = `${siteUrl}/og-image.png`;

const fallback = await getStats();
const { data: stats } = await useFetch("/api/stats", { default: () => fallback });

const title = "Ücretsiz Gelir Gider ve Bütçe Takip Uygulaması | Bütçe Yönet";
const description =
  "Gelir ve giderlerini takip et, bütçe limitleri koy, abonelik ve faturalarını yönet. Aylık finansal sağlık skoru ve harcama fark analiziyle paranın nereye gittiğini anla. Tamamen ücretsiz.";
const shortDescription = "Finansal sağlık skoru, harcama fark analizi, bütçe limitleri ve akıllı bildirimler. Ücretsiz başla.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: shortDescription,
  ogType: "website",
  ogUrl: siteUrl,
  ogSiteName: "Bütçe Yönet",
  ogLocale: "tr_TR",
  ogImage,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageAlt: "Bütçe Yönet: gelir gider ve bütçe takip uygulaması",
  twitterCard: "summary_large_image",
  twitterTitle: "Bütçe Yönet: Paranın nereye gittiğini bil, bütçeni yönet",
  twitterDescription: shortDescription,
  twitterImage: ogImage,
  twitterSite: "@butceyonet",
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
});

const faq = I18N.tr.faq.items;

useHead({
  link: [{ rel: "canonical", href: siteUrl }],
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
            description: shortDescription,
            inLanguage: ["tr-TR", "en"],
          },
          {
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "Bütçe Yönet",
            url: siteUrl,
            logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png`, width: 512, height: 512 },
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${siteUrl}/#app`,
            name: "Bütçe Yönet",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            url: siteUrl,
            description,
            featureList: I18N.tr.features.items.map((f) => f.t),
            offers: { "@type": "Offer", price: "0", priceCurrency: "TRY", availability: "https://schema.org/InStock" },
            publisher: { "@id": `${siteUrl}/#organization` },
          },
          {
            "@type": "FAQPage",
            "@id": `${siteUrl}/#faq`,
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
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
    <main>
      <AppHero />
      <AppTicker :stats="stats" />
      <AppHighlights />
      <AppFeatures />
      <AppSteps />
      <AppPreview />
      <AppStats :stats="stats" />
      <AppFaq />
      <AppCta />
    </main>
    <AppFooter />
  </div>
</template>
