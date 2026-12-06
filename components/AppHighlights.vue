<script setup>
const { t } = useLang();
const h = computed(() => t.value.highlights);

const alertTones = [
  { bg: "var(--warning-50)", c: "var(--warning)", i: "sliders" },
  { bg: "var(--danger-50)", c: "var(--expense)", i: "alert" },
  { bg: "var(--saving-50)", c: "var(--saving)", i: "target" },
];

const budgetDemo = computed(() => t.value.mock.budget_rows);
const barColor = (p) => (p >= 100 ? "var(--expense)" : p >= 80 ? "var(--warning)" : "var(--primary)");
</script>

<template>
  <section id="highlights" class="section">
    <div class="container-x">
      <div class="text-center max-w-[680px] mx-auto mb-14">
        <span class="eyebrow"><AppIcon name="sparkle" :size="13" />{{ h.eyebrow }}</span>
        <h2 class="h-section mt-4">{{ h.title }}</h2>
        <p class="lead mt-4">{{ h.sub }}</p>
      </div>

      <div class="grid gap-4 lg:grid-cols-2">
        <!-- Budgets -->
        <article class="card card-hover p-7 sm:p-8 flex flex-col">
          <span class="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand">
            <AppIcon name="sliders" :size="15" />{{ h.budgets.tag }}
          </span>
          <h3 class="text-[22px] font-bold tracking-[-0.02em] mt-3">{{ h.budgets.t }}</h3>
          <p class="muted mt-2 text-[15px] leading-relaxed">{{ h.budgets.d }}</p>
          <div class="mt-7 rounded-xl p-5 border" :style="{ background: 'var(--bg-alt)', borderColor: 'var(--border)' }">
            <div v-for="b in budgetDemo" :key="b.n" class="mb-4 last:mb-0">
              <div class="flex justify-between text-[13px] mb-1.5">
                <span class="font-medium">{{ b.n }}</span>
                <span class="num subtle"><b :style="{ color: 'var(--text)', fontWeight: 600 }">{{ b.spent }}</b> / {{ b.limit }} · %{{ b.p }}</span>
              </div>
              <div class="progress"><span :style="{ width: Math.min(b.p, 100) + '%', background: barColor(b.p) }" /></div>
            </div>
          </div>
        </article>

        <!-- Alerts -->
        <article class="card card-hover p-7 sm:p-8 flex flex-col">
          <span class="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand">
            <AppIcon name="bell" :size="15" />{{ h.alerts.tag }}
          </span>
          <h3 class="text-[22px] font-bold tracking-[-0.02em] mt-3">{{ h.alerts.t }}</h3>
          <p class="muted mt-2 text-[15px] leading-relaxed">{{ h.alerts.d }}</p>
          <div class="mt-7 grid gap-2.5">
            <div v-for="(a, i) in h.alerts.items" :key="i"
              class="flex items-center gap-3 rounded-xl p-3.5 border"
              :style="{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)', marginLeft: (i * 16) + 'px', marginRight: ((2 - i) * 16) + 'px' }">
              <span class="icon-tile !w-9 !h-9" :style="{ background: alertTones[i].bg, color: alertTones[i].c }">
                <AppIcon :name="alertTones[i].i" :size="16" />
              </span>
              <div class="min-w-0">
                <div class="text-[13.5px] font-semibold">{{ a.t }}</div>
                <div class="text-[12.5px] muted truncate">{{ a.d }}</div>
              </div>
            </div>
          </div>
        </article>

        <!-- Subscriptions -->
        <article class="card card-hover p-7 sm:p-8">
          <div class="flex items-start gap-4">
            <span class="icon-tile" :style="{ background: 'var(--warning-50)', color: 'var(--warning)' }">
              <AppIcon name="bill" :size="19" />
            </span>
            <div>
              <span class="text-[12.5px] font-semibold" :style="{ color: 'var(--warning)' }">{{ h.subs.tag }}</span>
              <h3 class="text-[18px] font-bold tracking-[-0.015em] mt-1">{{ h.subs.t }}</h3>
              <p class="muted mt-1.5 text-[14.5px] leading-relaxed">{{ h.subs.d }}</p>
            </div>
          </div>
        </article>

        <!-- Goals -->
        <article class="card card-hover p-7 sm:p-8">
          <div class="flex items-start gap-4">
            <span class="icon-tile" :style="{ background: 'var(--saving-50)', color: 'var(--saving)' }">
              <AppIcon name="target" :size="19" />
            </span>
            <div>
              <span class="text-[12.5px] font-semibold" :style="{ color: 'var(--saving)' }">{{ h.goals.tag }}</span>
              <h3 class="text-[18px] font-bold tracking-[-0.015em] mt-1">{{ h.goals.t }}</h3>
              <p class="muted mt-1.5 text-[14.5px] leading-relaxed">{{ h.goals.d }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
