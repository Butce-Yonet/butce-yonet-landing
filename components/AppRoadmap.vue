<script setup>
const { t } = useLang();
const icons = ["trend", "pie", "sliders", "sparkle"];
</script>

<template>
  <section id="roadmap" class="section !pt-0">
    <div class="container-x">
      <div class="card p-7 sm:p-10" :style="{ background: 'var(--bg-alt)' }">
        <div class="grid gap-10 lg:grid-cols-[1fr_1.6fr] items-start">
          <div>
            <span class="eyebrow">{{ t.roadmap.eyebrow }}</span>
            <h2 class="text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] leading-tight mt-4">{{ t.roadmap.title }}</h2>
            <p class="lead mt-3 !text-[15.5px]">{{ t.roadmap.sub }}</p>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div v-for="(r, i) in t.roadmap.items" :key="i" class="card p-5">
              <div class="flex items-center justify-between mb-3">
                <span class="icon-tile !w-9 !h-9" :style="{ background: 'var(--bg-muted)', color: 'var(--text-muted)' }">
                  <AppIcon :name="icons[i]" :size="16" />
                </span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border subtle" :style="{ borderColor: 'var(--border)' }">
                  {{ t.roadmap.soon }}
                </span>
              </div>
              <div class="text-[15px] font-semibold">{{ r.t }}</div>
              <div class="text-[13.5px] muted mt-1 leading-relaxed">{{ r.d }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
