<script setup>
const { t } = useLang();
const { public: { dashboardUrl } } = useRuntimeConfig();
const tab = ref(0);

const kpis = computed(() => [
  { l: t.value.preview.kpi_income,  v: "₺48.200", trend: "+13.2%", up: true,  color: "#10B981", bars: [3,4,3,5,4,6,5,7] },
  { l: t.value.preview.kpi_expense, v: "₺31.500", trend: "+4.8%",  up: false, color: "#EF4444", bars: [4,3,4,5,4,5,4,5] },
  { l: t.value.preview.kpi_net,     v: "₺16.700", trend: "+24.1%", up: true,  color: "#3B82F6", bars: [2,3,2,4,3,5,4,6] },
  { l: t.value.preview.kpi_savings, v: "34.6%",   trend: "+6.2pp", up: true,  color: "#A855F7", bars: [3,3,4,4,5,5,6,6] },
]);

const donutData = [
  { v: 48200, c: "#10B981" },
  { v: 6840,  c: "#F97316" },
  { v: 4120,  c: "#3B82F6" },
  { v: 2950,  c: "#A855F7" },
  { v: 1680,  c: "#EF4444" },
];
</script>

<template>
  <section id="preview" class="py-24" :style="{ background: 'var(--bg-alt)' }">
    <div class="max-w-[1240px] mx-auto px-6">
      <div class="text-center max-w-[680px] mx-auto mb-12">
        <span class="eyebrow">{{ t.preview.eyebrow }}</span>
        <h2 class="font-display font-bold mt-2.5 tracking-[-0.022em]" style="font-size: clamp(28px, 3.6vw, 44px)">
          {{ t.preview.title }}
        </h2>
        <p class="mt-3 text-[18px] leading-[1.55]" :style="{ color: 'var(--text-muted)' }">{{ t.preview.sub }}</p>
      </div>

      <div class="rounded-3xl overflow-hidden card-surface shadow-dashboard">
        <!-- Browser chrome -->
        <div class="flex items-center gap-2 px-4 py-3 border-b"
          :style="{ borderColor: 'var(--border)', background: 'var(--bg-alt)' }">
          <span class="w-2.5 h-2.5 rounded-full" style="background: #EF4444" />
          <span class="w-2.5 h-2.5 rounded-full" style="background: #F97316" />
          <span class="w-2.5 h-2.5 rounded-full" style="background: #10B981" />
          <div class="flex-1 mx-4 text-[11.5px] font-mono text-center px-2.5 py-1 rounded card-surface"
            :style="{ color: 'var(--text-muted)' }">{{ dashboardUrl.replace('https://', '') }} / overview</div>
          <span class="chip" style="padding: 4px 10px; font-size: 11px">
            <span class="live-dot" style="width: 6px; height: 6px" />&nbsp;{{ t.stats.live }}
          </span>
        </div>

        <!-- Toolbar -->
        <div class="px-5 py-4 border-b flex items-center justify-between gap-3 flex-wrap"
          :style="{ borderColor: 'var(--border)' }">
          <div>
            <div class="font-display font-bold text-[17px] tracking-[-0.015em]">{{ t.preview.demo_ledger }}</div>
            <div class="text-xs font-mono" :style="{ color: 'var(--text-muted)' }">{{ t.preview.demo_period }}</div>
          </div>
          <div class="inline-flex gap-1 p-1 rounded-[10px]" :style="{ background: 'var(--bg-muted)' }">
            <button v-for="(x, i) in t.preview.tabs" :key="i"
              @click="tab = i"
              class="px-3 py-1.5 rounded-lg text-[13px] font-semibold"
              :style="{
                color: tab === i ? 'var(--text)' : 'var(--text-muted)',
                background: tab === i ? 'var(--surface)' : 'transparent',
              }">{{ x }}</button>
          </div>
          <div class="flex gap-1.5">
            <button class="w-9 h-9 rounded-[10px] inline-flex items-center justify-center border"
              :style="{ borderColor: 'var(--border)', color: 'var(--text-muted)' }">
              <AppIcon name="filter" :size="14" />
            </button>
            <button class="w-9 h-9 rounded-[10px] inline-flex items-center justify-center border"
              :style="{ borderColor: 'var(--border)', color: 'var(--text-muted)' }">
              <AppIcon name="download" :size="14" />
            </button>
            <button class="btn btn-primary" style="padding: 8px 14px; font-size: 13px">
              <AppIcon name="plus" :size="14" />{{ t.preview.new_tx }}
            </button>
          </div>
        </div>

        <!-- KPI cards -->
        <div class="px-5 pt-[18px] grid gap-3 grid-cols-2 md:grid-cols-4">
          <div v-for="(k, i) in kpis" :key="i" class="relative rounded-xl px-4 py-3.5 card-surface">
            <span class="absolute top-3 right-3 text-[11px] px-1.5 py-0.5 rounded font-mono font-semibold"
              :style="{ color: k.up ? '#10B981' : '#EF4444', background: k.up ? 'var(--primary-50)' : 'var(--danger-50)' }">
              {{ k.trend }}
            </span>
            <div class="text-[11.5px] uppercase tracking-[0.08em] font-mono" :style="{ color: 'var(--text-muted)' }">{{ k.l }}</div>
            <div class="font-display font-bold text-[22px] tracking-[-0.02em] mt-1 num" :style="{ color: k.color }">{{ k.v }}</div>
            <div class="mt-2.5"><MiniBars :data="k.bars" :height="28" :color="k.color" /></div>
          </div>
        </div>

        <!-- Charts -->
        <div class="px-5 pb-5 pt-4 grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <div class="rounded-xl p-4 card-surface">
            <div class="flex justify-between items-center mb-1">
              <div class="text-[11px] uppercase tracking-[0.08em] font-mono" :style="{ color: 'var(--text-muted)' }">
                {{ t.preview.chart_title }}
              </div>
              <div class="flex gap-3.5 text-[11.5px] font-mono" :style="{ color: 'var(--text-muted)' }">
                <span class="inline-flex items-center gap-1.5"><i class="w-2 h-2 rounded-sm" style="background: #10B981" />Gelir</span>
                <span class="inline-flex items-center gap-1.5"><i class="w-2 h-2 rounded-sm" style="background: #EF4444" />Gider</span>
              </div>
            </div>
            <HeroChart :compact="true" />
          </div>

          <div class="rounded-xl p-4 card-surface">
            <div class="text-[11px] uppercase tracking-[0.08em] font-mono mb-2.5" :style="{ color: 'var(--text-muted)' }">
              {{ t.preview.cat_title }}
            </div>
            <div class="flex flex-col items-center gap-2.5">
              <DonutChart :size="140" :data="donutData" />
              <div class="w-full">
                <div v-for="(c, i) in t.preview.categories" :key="i"
                  class="flex items-center gap-3 py-2.5 border-b border-dashed last:border-0"
                  :style="{ borderColor: 'var(--border)' }">
                  <span class="w-2.5 h-2.5 rounded-[3px]" :style="{ background: c.c }" />
                  <span class="flex-1 text-[14px]">{{ c.n }}</span>
                  <span class="font-mono text-[13px] num" :style="{ color: 'var(--text-muted)' }">{{ c.v }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
