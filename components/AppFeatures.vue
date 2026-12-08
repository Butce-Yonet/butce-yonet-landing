<script setup>
const { t } = useLang();

// t.features.items ile aynı sırada
const meta = [
  { i: "wallet", c: "var(--primary)", bg: "var(--primary-50)" },
  { i: "sliders", c: "var(--warning)", bg: "var(--warning-50)" },
  { i: "bill", c: "var(--info)", bg: "var(--info-50)" },
  { i: "target", c: "var(--saving)", bg: "var(--saving-50)" },
  { i: "repeat", c: "var(--primary)", bg: "var(--primary-50)" },
  { i: "calendar", c: "var(--info)", bg: "var(--info-50)" },
  { i: "gauge", c: "var(--primary)", bg: "var(--primary-50)" },
  { i: "waterfall", c: "var(--expense)", bg: "var(--danger-50)" },
  { i: "gift", c: "var(--saving)", bg: "var(--saving-50)" },
  { i: "pie", c: "var(--info)", bg: "var(--info-50)" },
  { i: "bell", c: "var(--warning)", bg: "var(--warning-50)" },
  { i: "globe", c: "var(--text-muted)", bg: "var(--bg-muted)" },
];
</script>

<template>
  <section id="features" class="section" :style="{ background: 'var(--bg-alt)' }">
    <div class="container-x">
      <div class="text-center max-w-[680px] mx-auto mb-14">
        <span class="eyebrow">{{ t.features.eyebrow }}</span>
        <h2 class="h-section mt-4">{{ t.features.title }}</h2>
        <p class="lead mt-4">{{ t.features.sub }}</p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(f, i) in t.features.items" :key="i" class="card card-hover p-6">
          <span class="icon-tile mb-4" :style="{ background: meta[i].bg, color: meta[i].c }">
            <AppIcon :name="meta[i].i" :size="19" />
          </span>
          <h3 class="text-[16px] font-semibold tracking-[-0.01em]">{{ f.t }}</h3>
          <p class="text-[14px] leading-[1.6] muted mt-1.5">{{ f.d }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
