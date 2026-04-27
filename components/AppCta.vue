<script setup>
const { t } = useLang();
const { public: { dashboardUrl } } = useRuntimeConfig();
</script>

<template>
  <section style="padding: 72px 0">
    <div class="max-w-[1240px] mx-auto px-6">
      <div class="relative overflow-hidden rounded-3xl px-12 py-14 text-center text-white"
        style="background: linear-gradient(135deg, #065F46 0%, #047857 50%, #10B981 100%)">
        <div class="absolute inset-0 opacity-25" style="
          background-image:
            radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25) 0%, transparent 40%),
            radial-gradient(circle at 80% 80%, rgba(249,115,22,0.4) 0%, transparent 40%)" />
        <div class="relative">
          <h2 class="font-display font-bold tracking-[-0.022em] text-white" style="font-size: clamp(28px, 3.6vw, 44px)">
            {{ t.cta.title }}
          </h2>
          <p class="mt-3 text-white/85 text-base">{{ t.cta.sub }}</p>
          <a :href="dashboardUrl" class="btn btn-lg inline-flex mt-7 bg-white font-semibold hover:bg-white/90"
            style="color: #1F2937">
            {{ t.cta.btn }} <AppIcon name="arrow" :size="16" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
