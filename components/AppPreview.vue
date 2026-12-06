<script setup>
const { t, lang } = useLang();

const kpis = computed(() => [
  { l: t.value.preview.kpi_income, v: "₺48.200", trend: "+13.2%", up: true, color: "#10B981", bars: [3, 4, 3, 5, 4, 6, 5, 7] },
  { l: t.value.preview.kpi_expense, v: "₺31.500", trend: "+4.8%", up: false, color: "#F43F5E", bars: [4, 3, 4, 5, 4, 5, 4, 5] },
  { l: t.value.preview.kpi_net, v: "₺16.700", trend: "+24.1%", up: true, color: "#3B82F6", bars: [2, 3, 2, 4, 3, 5, 4, 6] },
  { l: t.value.preview.kpi_savings, v: "34.6%", trend: "+6.2pp", up: true, color: "#6366F1", bars: [3, 3, 4, 4, 5, 5, 6, 6] },
]);

const donutData = computed(() =>
  t.value.preview.categories.map((c, i) => ({ v: [48200, 6840, 4120, 2950, 1680][i], c: c.c }))
);
</script>

<template>
  <section id="preview" class="section">
    <div class="container-x">
      <div class="text-center max-w-[680px] mx-auto mb-12">
        <span class="eyebrow">{{ t.preview.eyebrow }}</span>
        <h2 class="h-section mt-4">{{ t.preview.title }}</h2>
        <p class="lead mt-4">{{ t.preview.sub }}</p>
      </div>

      <div class="card overflow-hidden p-4 sm:p-5" :style="{ background: 'var(--bg-alt)', boxShadow: 'var(--shadow-lg)' }">
        <!-- KPI cards -->
        <div class="grid gap-3 grid-cols-2 md:grid-cols-4">
          <div v-for="(k, i) in kpis" :key="i" class="card !rounded-xl relative px-4 py-3.5">
            <span class="absolute top-3 right-3 text-[11px] px-1.5 py-0.5 rounded font-semibold num"
              :style="{ color: k.up ? 'var(--income)' : 'var(--expense)', background: k.up ? 'var(--primary-50)' : 'var(--danger-50)' }">
              {{ k.trend }}
            </span>
            <div class="text-[12px] font-medium subtle">{{ k.l }}</div>
            <div class="font-bold text-[21px] tracking-[-0.02em] mt-1 num">{{ k.v }}</div>
            <div class="mt-2.5"><MiniBars :data="k.bars" :height="28" :color="k.color" /></div>
          </div>
        </div>

        <!-- Charts -->
        <div class="pt-3 grid gap-3 md:grid-cols-[1.5fr_1fr]">
          <div class="card !rounded-xl p-4">
            <div class="flex justify-between items-center mb-1">
              <div class="text-[13px] font-semibold">{{ t.preview.chart_title }}</div>
              <div class="flex gap-3.5 text-[12px] subtle">
                <span class="inline-flex items-center gap-1.5"><i class="w-2 h-2 rounded-sm" style="background: #10B981" />{{ t.preview.legend_income }}</span>
                <span class="inline-flex items-center gap-1.5"><i class="w-2 h-2 rounded-sm" style="background: #F43F5E" />{{ t.preview.legend_expense }}</span>
              </div>
            </div>
            <HeroChart :compact="true" />
          </div>

          <div class="card !rounded-xl p-4">
            <div class="text-[13px] font-semibold mb-2.5">{{ t.preview.cat_title }}</div>
            <div class="flex flex-col items-center gap-2.5">
              <DonutChart :size="140" :data="donutData" :center-label="lang === 'en' ? 'Total' : 'Toplam'" />
              <div class="w-full">
                <div v-for="(c, i) in t.preview.categories" :key="i"
                  class="flex items-center gap-3 py-2 border-b border-dashed last:border-0"
                  :style="{ borderColor: 'var(--border)' }">
                  <span class="w-2.5 h-2.5 rounded-[3px]" :style="{ background: c.c }" />
                  <span class="flex-1 text-[13.5px]">{{ c.n }}</span>
                  <span class="text-[13px] num muted">{{ c.v }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
