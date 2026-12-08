<script setup>
const { t, lang } = useLang();
const h = computed(() => t.value.highlights);
const locale = computed(() => (lang.value === "en" ? "en-US" : "tr-TR"));

// Finansal sağlık demo
const score = 71;
const ringR = 42;
const ringC = 2 * Math.PI * ringR;
const scoreColor = (v) => (v >= 80 ? "var(--primary)" : v >= 60 ? "var(--info)" : v >= 40 ? "var(--warning)" : "var(--expense)");

// Harcama farkı demo: önceki toplam + etiket farkları = şimdiki toplam.
// Eksen sıfırdan değil, farkların çevresinden başlar (web'deki grafikle aynı).
const PREV = 14500;
const AXIS_MIN = 13500;
const AXIS_MAX = 18200;
const pct = (v) => ((v - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * 100;
const fmt = (v) => "₺" + new Intl.NumberFormat(locale.value).format(Math.abs(v));
const short = (v) => (v < 0 ? "−" : "+") + (Math.abs(v) >= 1000 ? (Math.abs(v) / 1000).toLocaleString(locale.value) + "k" : Math.abs(v));

const waterfall = computed(() => {
  const c = h.value.change;
  const bars = [{ n: c.prev, from: AXIS_MIN, to: PREV, kind: "total", label: fmt(PREV) }];
  let level = PREV;
  for (const b of c.bars) {
    const next = level + b.v;
    bars.push({ n: b.n, from: Math.min(level, next), to: Math.max(level, next), kind: b.v > 0 ? "up" : "down", label: short(b.v) });
    level = next;
  }
  bars.push({ n: c.cur, from: AXIS_MIN, to: level, kind: "total", label: fmt(level) });
  return bars;
});
const barBg = (k) => (k === "up" ? "var(--expense)" : k === "down" ? "var(--income)" : "var(--text-subtle)");
const labelColor = (k) => (k === "up" ? "var(--expense)" : k === "down" ? "var(--income)" : "var(--text-muted)");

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
        <!-- Financial health -->
        <article class="card card-hover p-7 sm:p-8 flex flex-col">
          <span class="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand">
            <AppIcon name="gauge" :size="15" />{{ h.health.tag }}
          </span>
          <h3 class="text-[22px] font-bold tracking-[-0.02em] mt-3">{{ h.health.t }}</h3>
          <p class="muted mt-2 text-[15px] leading-relaxed">{{ h.health.d }}</p>
          <div class="mt-7 rounded-xl p-5 border grid gap-5 sm:grid-cols-[auto_1fr] items-center"
            :style="{ background: 'var(--bg-alt)', borderColor: 'var(--border)' }">
            <div class="flex sm:flex-col items-center gap-4 sm:gap-2">
              <div class="relative w-[104px] h-[104px] shrink-0">
                <svg viewBox="0 0 100 100" class="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" :r="ringR" fill="none" stroke="var(--bg-muted)" stroke-width="9" />
                  <circle cx="50" cy="50" :r="ringR" fill="none" stroke="var(--primary)" stroke-width="9" stroke-linecap="round"
                    :stroke-dasharray="ringC" :stroke-dashoffset="ringC * (1 - score / 100)" />
                </svg>
                <div class="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div class="text-[28px] font-extrabold tracking-tight num leading-none">{{ score }}</div>
                    <div class="text-[11px] font-semibold text-brand mt-1">{{ h.health.band }}</div>
                  </div>
                </div>
              </div>
              <div class="sm:text-center">
                <div class="text-[12.5px] font-semibold">{{ h.health.month }}</div>
                <div class="text-[12px] subtle inline-flex items-center gap-1">
                  <AppIcon name="trend" :size="12" class="text-brand" />{{ h.health.prev }}
                </div>
              </div>
            </div>
            <div class="grid gap-2.5">
              <div v-for="c in h.health.components" :key="c.n">
                <div class="flex justify-between text-[12.5px] mb-1">
                  <span class="font-medium">{{ c.n }}</span>
                  <span class="num subtle">{{ c.v }}</span>
                </div>
                <div class="progress !h-[6px]"><span :style="{ width: c.v + '%', background: scoreColor(c.v) }" /></div>
              </div>
            </div>
          </div>
        </article>

        <!-- Spending change -->
        <article class="card card-hover p-7 sm:p-8 flex flex-col">
          <span class="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand">
            <AppIcon name="waterfall" :size="15" />{{ h.change.tag }}
          </span>
          <h3 class="text-[22px] font-bold tracking-[-0.02em] mt-3">{{ h.change.t }}</h3>
          <p class="muted mt-2 text-[15px] leading-relaxed">{{ h.change.d }}</p>
          <div class="mt-7 rounded-xl p-5 border flex-1 flex flex-col"
            :style="{ background: 'var(--bg-alt)', borderColor: 'var(--border)' }">
            <div class="text-[13.5px] font-semibold leading-snug">
              {{ h.change.headline }}
              <span class="num ml-1" :style="{ color: 'var(--expense)' }">{{ h.change.headline_pct }}</span>
            </div>
            <div class="mt-5 flex-1 min-h-[150px] flex items-stretch gap-1.5 sm:gap-2">
              <div v-for="(b, i) in waterfall" :key="i" class="flex-1 min-w-0 flex flex-col">
                <div class="relative flex-1">
                  <div class="absolute inset-x-0 rounded-[4px]"
                    :style="{ bottom: pct(b.from) + '%', height: Math.max(pct(b.to) - pct(b.from), 1.5) + '%', background: barBg(b.kind), opacity: b.kind === 'total' ? 0.45 : 0.9 }" />
                  <div class="absolute inset-x-[-6px] text-center text-[10.5px] font-semibold num whitespace-nowrap"
                    :style="{ bottom: `calc(${pct(b.to)}% + 3px)`, color: labelColor(b.kind) }">
                    {{ b.label }}
                  </div>
                </div>
                <div class="text-[10.5px] subtle text-center truncate mt-1.5">{{ b.n }}</div>
              </div>
            </div>
          </div>
        </article>

        <!-- Wrapped -->
        <article class="card card-hover p-7 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
          <div class="flex-1 min-w-0">
            <span class="inline-flex items-center gap-2 text-[12.5px] font-semibold" :style="{ color: 'var(--saving)' }">
              <AppIcon name="gift" :size="15" />{{ h.wrapped.tag }}
            </span>
            <h3 class="text-[20px] font-bold tracking-[-0.015em] mt-3">{{ h.wrapped.t }}</h3>
            <p class="muted mt-2 text-[14.5px] leading-relaxed">{{ h.wrapped.d }}</p>
          </div>
          <div class="w-[150px] h-[210px] shrink-0 rounded-2xl p-4 text-white self-center"
            style="background: linear-gradient(150deg, #10b981 0%, #0ea5e9 55%, #8b5cf6 100%); box-shadow: var(--shadow-lg)">
            <div class="h-full flex flex-col justify-between">
              <div class="flex gap-1">
                <span v-for="n in 5" :key="n" class="h-[3px] flex-1 rounded-full" :style="{ background: n <= 3 ? '#fff' : 'rgba(255,255,255,.35)' }" />
              </div>
              <div>
                <div class="text-[10.5px] font-medium opacity-85 leading-tight">{{ h.wrapped.persona_eyebrow }}</div>
                <div class="text-[19px] font-extrabold tracking-tight leading-tight mt-1">{{ h.wrapped.persona }}</div>
              </div>
            </div>
          </div>
        </article>

        <!-- Budgets & alerts -->
        <article class="card card-hover p-7 sm:p-8 flex flex-col">
          <span class="inline-flex items-center gap-2 text-[12.5px] font-semibold" :style="{ color: 'var(--warning)' }">
            <AppIcon name="sliders" :size="15" />{{ h.budgets.tag }}
          </span>
          <h3 class="text-[20px] font-bold tracking-[-0.015em] mt-3">{{ h.budgets.t }}</h3>
          <p class="muted mt-2 text-[14.5px] leading-relaxed">{{ h.budgets.d }}</p>
          <div class="mt-5 grid gap-3">
            <div v-for="b in budgetDemo" :key="b.n">
              <div class="flex justify-between text-[12.5px] mb-1.5">
                <span class="font-medium">{{ b.n }}</span>
                <span class="num subtle"><b :style="{ color: 'var(--text)', fontWeight: 600 }">{{ b.spent }}</b> / {{ b.limit }} · %{{ b.p }}</span>
              </div>
              <div class="progress"><span :style="{ width: Math.min(b.p, 100) + '%', background: barColor(b.p) }" /></div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
