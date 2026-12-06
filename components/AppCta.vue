<script setup>
const { t } = useLang();
const { public: { dashboardUrl } } = useRuntimeConfig();
</script>

<template>
  <section class="section">
    <div class="container-x">
      <div class="relative overflow-hidden rounded-3xl px-6 sm:px-12 py-16 text-center"
        style="background: #0b0f14; color: #e8ecf1">
        <div class="absolute inset-0 pointer-events-none" style="
          background:
            radial-gradient(600px 300px at 15% 0%, rgba(16,185,129,.28), transparent 70%),
            radial-gradient(500px 260px at 90% 100%, rgba(79,70,229,.22), transparent 70%)" />
        <div class="relative max-w-[640px] mx-auto">
          <h2 class="font-bold tracking-[-0.03em] leading-[1.1] text-white" style="font-size: clamp(28px, 4vw, 44px)">
            {{ t.cta.title }}
          </h2>
          <p class="mt-4 text-[16.5px]" style="color: #a8b3c2">{{ t.cta.sub }}</p>
          <div class="flex flex-wrap justify-center gap-3 mt-8">
            <a :href="dashboardUrl" class="btn btn-primary btn-lg">{{ t.cta.btn }} <AppIcon name="arrow" :size="16" /></a>
            <a :href="dashboardUrl" class="btn btn-lg"
              style="background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.14); color: #e8ecf1">{{ t.cta.secondary }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
