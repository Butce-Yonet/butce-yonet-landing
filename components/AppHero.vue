<script setup>
const { t } = useLang();
const { public: { dashboardUrl } } = useRuntimeConfig();

const navIcons = ["pie", "repeat", "sliders", "chart", "bill", "target", "calendar"];
const barColor = (p) => (p >= 100 ? "var(--expense)" : p >= 80 ? "var(--warning)" : "var(--primary)");
</script>

<template>
  <section class="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
    <div class="absolute inset-0 grid-bg pointer-events-none" />
    <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
      style="background: radial-gradient(closest-side, rgba(16,185,129,.16), transparent)" />

    <div class="relative container-x">
      <!-- Copy -->
      <div class="text-center max-w-[820px] mx-auto">
        <a href="#highlights" class="chip hover:border-[color:var(--border-strong)]">
          <span class="text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full text-white"
            style="background: var(--primary)">{{ t.hero.badge_new }}</span>
          <span :style="{ color: 'var(--text)' }">{{ t.hero.badge }}</span>
          <AppIcon name="arrow" :size="13" />
        </a>

        <h1 class="mt-6 font-extrabold tracking-[-0.035em] leading-[1.05]" style="font-size: clamp(40px, 6.4vw, 72px)">
          {{ t.hero.title_1 }}<br />
          <span class="text-brand">{{ t.hero.title_2 }}</span>
        </h1>

        <p class="lead mt-6 max-w-[640px] mx-auto" style="font-size: clamp(16px, 1.6vw, 18.5px)">{{ t.hero.sub }}</p>

        <div class="flex flex-wrap justify-center gap-3 mt-9">
          <a :href="dashboardUrl" class="btn btn-primary btn-lg">{{ t.hero.cta_primary }} <AppIcon name="arrow" :size="16" /></a>
          <a href="#features" class="btn btn-ghost btn-lg">{{ t.hero.cta_secondary }}</a>
        </div>

        <ul class="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-7 text-[13.5px] muted">
          <li v-for="x in t.hero.trust" :key="x" class="inline-flex items-center gap-1.5">
            <AppIcon name="check" :size="15" :stroke="2.4" class="text-brand" />{{ x }}
          </li>
        </ul>
      </div>

      <!-- Product mock (web dashboard görünümü) -->
      <div class="relative mt-16 max-w-[1040px] mx-auto">
        <div class="card overflow-hidden" style="box-shadow: var(--shadow-lg)">
          <div class="flex">
            <!-- Sidebar -->
            <aside class="hidden md:flex flex-col gap-1 w-[200px] shrink-0 p-4 border-r"
              :style="{ borderColor: 'var(--border)', background: 'var(--surface-2)' }">
              <div class="mb-3 scale-90 origin-left"><BrandLogo /></div>
              <div v-for="(it, i) in t.mock.nav" :key="i"
                class="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium"
                :style="i === 0
                  ? { background: 'var(--primary-50)', color: 'var(--primary)' }
                  : { color: 'var(--text-muted)' }">
                <AppIcon :name="navIcons[i]" :size="15" />
                <span class="truncate">{{ it }}</span>
              </div>
            </aside>

            <!-- Content -->
            <div class="flex-1 min-w-0 p-4 sm:p-6" :style="{ background: 'var(--bg-alt)' }">
              <div class="flex items-center justify-between mb-4">
                <div>
                  <div class="text-[16px] font-bold tracking-tight">{{ t.mock.greeting }}</div>
                  <div class="text-[12px] subtle">{{ t.mock.period }}</div>
                </div>
                <span class="btn btn-primary !h-8 !text-[12.5px] !px-3 pointer-events-none">
                  <AppIcon name="plus" :size="13" />{{ t.mock.new_tx }}
                </span>
              </div>

              <!-- KPIs -->
              <div class="grid grid-cols-3 gap-3">
                <div v-for="k in [
                    { l: t.mock.income, v: '₺48.200', c: 'var(--income)' },
                    { l: t.mock.expense, v: '₺31.500', c: 'var(--expense)' },
                    { l: t.mock.net, v: '₺16.700', c: 'var(--text)' },
                  ]" :key="k.l" class="card !rounded-xl p-3 sm:p-4">
                  <div class="text-[11.5px] font-medium subtle">{{ k.l }}</div>
                  <div class="text-[15px] sm:text-[20px] font-bold tracking-tight num mt-1" :style="{ color: k.c }">{{ k.v }}</div>
                </div>
              </div>

              <div class="grid gap-3 mt-3 sm:grid-cols-[1.35fr_1fr]">
                <!-- Budgets -->
                <div class="card !rounded-xl p-4">
                  <div class="flex items-center justify-between mb-3">
                    <div class="text-[13px] font-semibold">{{ t.mock.budgets }}</div>
                    <AppIcon name="sliders" :size="14" class="subtle" />
                  </div>
                  <div v-for="b in t.mock.budget_rows" :key="b.n" class="mb-3 last:mb-0">
                    <div class="flex justify-between text-[12.5px] mb-1.5">
                      <span class="font-medium">{{ b.n }}</span>
                      <span class="num subtle"><b :style="{ color: 'var(--text)', fontWeight: 600 }">{{ b.spent }}</b> / {{ b.limit }}</span>
                    </div>
                    <div class="progress"><span :style="{ width: Math.min(b.p, 100) + '%', background: barColor(b.p) }" /></div>
                  </div>
                </div>

                <!-- Upcoming + goal -->
                <div class="grid gap-3">
                  <div class="card !rounded-xl p-4">
                    <div class="text-[13px] font-semibold mb-2.5">{{ t.mock.upcoming }}</div>
                    <div v-for="b in t.mock.bills" :key="b.n" class="flex items-center gap-2.5 py-1.5">
                      <span class="icon-tile !w-8 !h-8 !rounded-lg" :style="{ background: 'var(--warning-50)', color: 'var(--warning)' }">
                        <AppIcon name="bill" :size="14" />
                      </span>
                      <div class="flex-1 min-w-0">
                        <div class="text-[12.5px] font-medium truncate">{{ b.n }}</div>
                        <div class="text-[11px] subtle">{{ b.d }}</div>
                      </div>
                      <span class="text-[12.5px] font-semibold num">{{ b.v }}</span>
                    </div>
                  </div>
                  <div class="card !rounded-xl p-4">
                    <div class="flex items-center gap-2.5">
                      <span class="icon-tile !w-8 !h-8 !rounded-lg" :style="{ background: 'var(--saving-50)', color: 'var(--saving)' }">
                        <AppIcon name="target" :size="14" />
                      </span>
                      <div class="flex-1">
                        <div class="text-[12.5px] font-medium">{{ t.mock.goal_title }}</div>
                        <div class="text-[11px] subtle">{{ t.mock.goal_sub }}</div>
                      </div>
                    </div>
                    <div class="progress mt-3"><span :style="{ width: '72%', background: 'var(--saving)' }" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Floating notification -->
        <div class="hidden lg:flex absolute -left-12 bottom-5 w-[290px] card !rounded-xl p-3.5 gap-3 floaty"
          style="box-shadow: var(--shadow-lg)">
          <span class="icon-tile !w-9 !h-9" :style="{ background: 'var(--primary-50)', color: 'var(--primary)' }">
            <AppIcon name="gauge" :size="16" />
          </span>
          <div class="min-w-0">
            <div class="text-[13px] font-semibold">{{ t.mock.toast_title }}</div>
            <div class="text-[12.5px] muted leading-snug">{{ t.mock.toast_body }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
