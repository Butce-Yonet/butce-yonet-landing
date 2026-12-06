<script setup>
// butce-yonet-web BrandLogo.vue ile aynı işaret
defineProps({ href: { type: String, default: "#" } });
</script>

<template>
  <a :href="href" class="inline-flex items-center gap-2.5 no-underline" :style="{ color: 'var(--text)' }" aria-label="Bütçe Yönet">
    <span class="w-[34px] h-[34px] rounded-[10px] inline-flex items-center justify-center text-white shrink-0"
      style="background: linear-gradient(135deg, #10b981, #047857); box-shadow: 0 4px 12px -2px rgba(5,150,105,.45)">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="13" width="4" height="8" rx="1.2" fill="currentColor" opacity="0.55" />
        <rect x="10" y="9" width="4" height="12" rx="1.2" fill="currentColor" opacity="0.8" />
        <rect x="17" y="4" width="4" height="17" rx="1.2" fill="currentColor" />
      </svg>
    </span>
    <span class="text-[17px] font-bold tracking-[-0.03em]">Bütçe<span class="text-brand">Yönet</span></span>
  </a>
</template>
