<script setup>
const { t } = useLang();
const { public: { dashboardUrl } } = useRuntimeConfig();

</script>

<template>
  <section class="relative overflow-hidden pt-16" style="padding-bottom: 72px">
    <div class="absolute inset-0 grid-bg pointer-events-none" />
    <div class="relative max-w-[1240px] mx-auto px-6">
      <div class="grid gap-14 items-center lg:grid-cols-[1.05fr_1fr]">

        <!-- Left: Copy -->
        <div>
          <span class="chip mb-5"><AppIcon name="sparkle" :size="12" />{{ t.hero.badge }}</span>
          <h1 class="font-display font-bold tracking-[-0.028em] leading-[1.02]"
            style="font-size: clamp(40px, 5.6vw, 68px)">
            {{ t.hero.title_1 }}<br />
            <span class="bg-clip-text text-transparent"
              style="background-image: linear-gradient(135deg, #10B981 0%, #059669 100%)">
              {{ t.hero.title_2 }}
            </span>
          </h1>
          <p class="mt-5 text-[18px] leading-[1.55] max-w-[520px]" :style="{ color: 'var(--text-muted)' }">
            {{ t.hero.sub }}
          </p>
          <div class="flex flex-wrap gap-3 mt-8">
            <a :href="dashboardUrl" class="btn btn-primary btn-lg">{{ t.hero.cta_primary }} <AppIcon name="arrow" :size="16" /></a>
            <a href="#preview" class="btn btn-ghost btn-lg">{{ t.hero.cta_secondary }}</a>
          </div>
        </div>

        <!-- Right: Dashboard preview -->
        <div class="relative">
          <div class="rounded-2xl overflow-hidden shadow-dashboard card-surface">
            <div class="px-5 pt-[18px] pb-2.5">
              <div class="flex justify-between items-center">
                <div>
                  <div class="text-[11px] uppercase tracking-[0.08em] font-mono" :style="{ color: 'var(--text-muted)' }">
                    {{ t.preview.chart_title }}
                  </div>
                  <div class="flex items-baseline gap-2.5 mt-1.5">
                    <div class="font-display font-bold text-[28px] tracking-[-0.025em]">₺48.200</div>
                    <span class="text-xs font-mono font-semibold px-1.5 py-0.5 rounded"
                      style="color: #10B981; background: var(--primary-50)">+13.2%</span>
                  </div>
                </div>
                <div class="flex gap-3.5 text-xs font-mono" :style="{ color: 'var(--text-muted)' }">
                  <span class="inline-flex items-center gap-1.5">
                    <i class="w-2 h-2 rounded-sm" style="background: #10B981" />Gelir
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <i class="w-2 h-2 rounded-sm" style="background: #EF4444" />Gider
                  </span>
                </div>
              </div>
            </div>
            <HeroChart :compact="true" />
          </div>

          <!-- Float: Net balance -->
          <div class="absolute -top-5 -right-3 w-[180px] rounded-xl shadow-lift card-surface p-3 floaty">
            <div class="text-[10.5px] uppercase tracking-[0.08em] font-mono" :style="{ color: 'var(--text-muted)' }">Net Bakiye</div>
            <div class="font-display font-bold text-[22px] tracking-[-0.02em] mt-1" style="color: #3B82F6">₺16.700</div>
            <div class="flex items-center gap-1 mt-0.5 text-[11px] font-mono" style="color: #10B981">
              <AppIcon name="arrow" :size="10" />+8.4%
            </div>
          </div>

          <!-- Float: Category summary -->
          <div class="absolute -bottom-6 -left-5 w-[200px] rounded-xl shadow-lift card-surface p-3 floaty"
            style="animation-delay: 1.5s">
            <div class="text-[10.5px] uppercase tracking-[0.08em] font-mono mb-1.5" :style="{ color: 'var(--text-muted)' }">
              Kategori Özeti
            </div>
            <div v-for="(r, i) in [{ n: 'Market', v: '₺6.840', c: '#F97316' }, { n: 'Fatura', v: '₺4.120', c: '#3B82F6' }]"
              :key="i" class="flex items-center gap-2" :style="{ marginTop: i === 0 ? 0 : '4px' }">
              <span class="w-1.5 h-1.5 rounded-sm" :style="{ background: r.c }" />
              <span class="text-xs flex-1">{{ r.n }}</span>
              <span class="font-mono text-[11.5px]" :style="{ color: 'var(--text-muted)' }">{{ r.v }}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
