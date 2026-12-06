<script setup>
const { t } = useLang();
</script>

<template>
  <section id="faq" class="section">
    <div class="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <span class="eyebrow">{{ t.faq.eyebrow }}</span>
        <h2 class="h-section mt-4">{{ t.faq.title }}</h2>
      </div>
      <div class="grid gap-3">
        <details v-for="(f, i) in t.faq.items" :key="i" class="faq card group" :open="i === 0">
          <summary class="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 text-[15px] font-semibold">
            {{ f.q }}
            <span class="faq-chev shrink-0 subtle transition-transform"><AppIcon name="chevron" :size="18" /></span>
          </summary>
          <p class="px-5 pb-5 -mt-1 text-[14.5px] leading-[1.65] muted">{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq summary::-webkit-details-marker { display: none; }
.faq[open] .faq-chev { transform: rotate(180deg); }
</style>
