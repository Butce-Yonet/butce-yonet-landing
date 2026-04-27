<script setup>
const { t } = useLang();

const iconMap = ["ledger", "categories", "compare", "report", "chart", "shield"];
const tintMap = [
  { bg: "var(--primary-50)",   c: "#10B981" },
  { bg: "var(--secondary-50)", c: "#A855F7" },
  { bg: "var(--info-50)",      c: "#3B82F6" },
  { bg: "var(--accent-50)",    c: "#F97316" },
  { bg: "var(--danger-50)",    c: "#EF4444" },
  { bg: "var(--bg-muted)",     c: "var(--text)" },
];
</script>

<template>
  <section id="features" class="py-24">
    <div class="max-w-[1240px] mx-auto px-6">
      <div class="text-center max-w-[680px] mx-auto mb-14">
        <span class="eyebrow">{{ t.features.eyebrow }}</span>
        <h2 class="font-display font-bold mt-2.5 tracking-[-0.022em]" style="font-size: clamp(28px, 3.6vw, 44px)">
          {{ t.features.title }}
        </h2>
        <p class="mt-3 text-[18px] leading-[1.55]" :style="{ color: 'var(--text-muted)' }">{{ t.features.sub }}</p>
      </div>
      <div class="grid gap-4" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))">
        <div v-for="(f, i) in t.features.items" :key="i"
          class="rounded-2xl p-7 card-surface transition hover:-translate-y-0.5 hover:shadow-soft">
          <div class="w-11 h-11 rounded-xl inline-flex items-center justify-center mb-4"
            :style="{ background: tintMap[i].bg, color: tintMap[i].c }">
            <AppIcon :name="iconMap[i]" :size="22" />
          </div>
          <h3 class="text-[17px] font-display font-semibold tracking-[-0.015em] mb-1.5">{{ f.t }}</h3>
          <p class="text-[14px] leading-[1.55]" :style="{ color: 'var(--text-muted)' }">{{ f.d }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
