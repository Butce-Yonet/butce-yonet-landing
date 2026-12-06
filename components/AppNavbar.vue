<script setup>
const { t, lang, setLang } = useLang();
const { theme, setTheme } = useTheme();
const { public: { dashboardUrl } } = useRuntimeConfig();

const links = computed(() => [
  { h: "#features", l: t.value.nav.features },
  { h: "#how", l: t.value.nav.how },
  { h: "#stats", l: t.value.nav.stats },
  { h: "#faq", l: t.value.nav.faq },
]);

const scrolled = ref(false);
const onScroll = () => { scrolled.value = window.scrollY > 8; };
onMounted(() => { onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); });
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <nav class="sticky top-0 z-50 backdrop-blur-md border-b transition-colors"
    :style="{
      background: 'color-mix(in srgb, var(--bg) 82%, transparent)',
      borderColor: scrolled ? 'var(--border)' : 'transparent',
    }">
    <div class="container-x flex items-center justify-between h-16">
      <BrandLogo />

      <div class="hidden lg:flex gap-1 items-center">
        <a v-for="x in links" :key="x.h" :href="x.h" class="nav-link">{{ x.l }}</a>
      </div>

      <div class="flex gap-2 items-center">
        <div class="hidden sm:inline-flex segmented">
          <button v-for="l in ['tr', 'en']" :key="l" type="button" :class="{ active: lang === l }" @click="setLang(l)">
            {{ l.toUpperCase() }}
          </button>
        </div>

        <button type="button" :aria-label="theme === 'dark' ? 'Light theme' : 'Dark theme'" class="icon-btn"
          @click="setTheme(theme === 'dark' ? 'light' : 'dark')">
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="16" />
        </button>

        <a :href="dashboardUrl" class="btn btn-ghost hidden md:inline-flex">{{ t.nav.login }}</a>
        <a :href="dashboardUrl" class="btn btn-primary">{{ t.nav.cta }}</a>
      </div>
    </div>
  </nav>
</template>
