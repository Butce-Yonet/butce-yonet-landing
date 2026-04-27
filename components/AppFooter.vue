<script setup>
const { t } = useLang();

const cols = computed(() => [
  { h: t.value.footer.product, l: t.value.footer.links_product },
  { h: t.value.footer.company, l: t.value.footer.links_company },
  { h: t.value.footer.legal,   l: t.value.footer.links_legal },
]);
</script>

<template>
  <footer class="pt-16 pb-8 border-t" :style="{ background: 'var(--bg-alt)', borderColor: 'var(--border)' }">
    <div class="max-w-[1240px] mx-auto px-6">
      <div class="grid gap-10 grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] mb-10">
        <div>
          <a href="#" class="inline-flex items-center gap-2.5 font-display font-bold text-[17px] tracking-tight"
            :style="{ color: 'var(--text)' }">
            <span class="relative inline-block w-7 h-7 rounded-lg"
              style="background: linear-gradient(135deg, #10B981 0%, #047857 100%)">
              <span class="absolute left-[6px] bottom-[6px] w-[3px] h-[10px] rounded-[1.5px] bg-white/60" />
              <span class="absolute left-[12px] bottom-[6px] w-[3px] h-[16px] rounded-[1.5px] bg-white" />
            </span>
            <span>Bütçe Yönet</span>
          </a>
          <p class="text-[14px] mt-3 leading-[1.55] max-w-[280px]" :style="{ color: 'var(--text-muted)' }">
            {{ t.footer.tagline }}
          </p>
        </div>

        <div v-for="(col, ci) in cols" :key="ci">
          <h5 class="text-xs uppercase tracking-[0.12em] font-mono font-semibold mb-3.5">{{ col.h }}</h5>
          <a v-for="(link, i) in col.l" :key="i" href="#"
            class="block text-[14px] py-1 hover:text-current" :style="{ color: 'var(--text-muted)' }">{{ link }}</a>
        </div>
      </div>

      <div class="pt-6 border-t flex justify-between flex-wrap gap-2.5" :style="{ borderColor: 'var(--border)' }">
        <span class="text-[13px]" :style="{ color: 'var(--text-muted)' }">{{ t.footer.rights }}</span>
        <span class="text-xs font-mono" :style="{ color: 'var(--text-subtle)' }">Built with Nuxt 3 · SSR optimized</span>
      </div>
    </div>
  </footer>
</template>
