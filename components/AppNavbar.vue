<script setup>
const { t, lang, setLang } = useLang();
const { theme, setTheme } = useTheme();
const { public: { dashboardUrl } } = useRuntimeConfig();
</script>

<template>
  <nav class="sticky top-0 z-50 backdrop-blur-md border-b"
    :style="{ background: 'color-mix(in srgb, var(--bg) 78%, transparent)', borderColor: 'var(--border)' }">
    <div class="max-w-[1240px] mx-auto px-6 flex items-center justify-between py-3.5">

      <a href="#" class="inline-flex items-center gap-2.5 font-display font-bold text-[17px] tracking-tight"
        :style="{ color: 'var(--text)' }">
        <span class="relative inline-block w-7 h-7 rounded-lg"
          style="background: linear-gradient(135deg, #10B981 0%, #047857 100%); box-shadow: 0 2px 8px -2px rgba(16,185,129,0.5)">
          <span class="absolute left-[6px] bottom-[6px] w-[3px] h-[10px] rounded-[1.5px] bg-white/60" />
          <span class="absolute left-[12px] bottom-[6px] w-[3px] h-[16px] rounded-[1.5px] bg-white" />
        </span>
        <span>Bütçe Yönet</span>
      </a>

      <div class="hidden md:flex gap-7 items-center">
        <a href="#features" class="text-sm font-medium" :style="{ color: 'var(--text-muted)' }">{{ t.nav.features }}</a>
        <a href="#stats"    class="text-sm font-medium" :style="{ color: 'var(--text-muted)' }">{{ t.nav.stats }}</a>
        <a href="#preview"  class="text-sm font-medium" :style="{ color: 'var(--text-muted)' }">{{ t.nav.preview }}</a>
      </div>

      <div class="flex gap-2.5 items-center">
        <div class="hidden md:inline-flex bg-[color:var(--bg-muted)] rounded-lg p-[3px]">
          <button v-for="l in ['tr', 'en']" :key="l" @click="setLang(l)"
            class="px-2.5 py-1 rounded-md text-xs font-semibold"
            :style="{
              background: lang === l ? 'var(--surface)' : 'transparent',
              color: lang === l ? 'var(--text)' : 'var(--text-muted)',
              boxShadow: lang === l ? '0 1px 2px 0 rgba(17,24,39,0.04)' : 'none',
            }">{{ l.toUpperCase() }}</button>
        </div>

        <button aria-label="Tema değiştir"
          @click="setTheme(theme === 'dark' ? 'light' : 'dark')"
          class="w-9 h-9 rounded-[10px] inline-flex items-center justify-center border hover:bg-[color:var(--bg-muted)]"
          :style="{ borderColor: 'var(--border)', color: 'var(--text-muted)' }">
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="16" />
        </button>

        <a :href="dashboardUrl" class="btn btn-ghost hidden md:inline-flex">{{ t.nav.login }}</a>
        <a :href="dashboardUrl" class="btn btn-primary">{{ t.nav.cta }} <AppIcon name="arrow" :size="14" /></a>
      </div>
    </div>
  </nav>
</template>
