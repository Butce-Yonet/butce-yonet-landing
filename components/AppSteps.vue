<script setup>
const { t } = useLang();
const icons = ["user", "wallet", "sliders"];
</script>

<template>
  <section id="how" class="section">
    <div class="container-x">
      <div class="text-center max-w-[680px] mx-auto mb-14">
        <span class="eyebrow">{{ t.how.eyebrow }}</span>
        <h2 class="h-section mt-4">{{ t.how.title }}</h2>
      </div>
      <ol class="grid gap-4 md:grid-cols-3 relative">
        <li v-for="(s, i) in t.how.steps" :key="i" class="card p-7 relative">
          <div class="flex items-center justify-between mb-5">
            <span class="icon-tile" :style="{ background: 'var(--primary-50)', color: 'var(--primary)' }">
              <AppIcon :name="icons[i]" :size="19" />
            </span>
            <span class="text-[40px] font-extrabold leading-none tracking-tight num" :style="{ color: 'var(--border-strong)' }">
              0{{ i + 1 }}
            </span>
          </div>
          <h3 class="text-[17px] font-semibold tracking-[-0.01em]">{{ s.t }}</h3>
          <p class="text-[14.5px] leading-[1.6] muted mt-1.5">{{ s.d }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
