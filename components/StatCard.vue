<script setup>
const props = defineProps({
  item: { type: Object, required: true },
  start: { type: Boolean, default: false },
});

const v = ref(0);
let raf = null;

watch(() => props.start, (started) => {
  if (!started) return;
  const startTime = performance.now();
  const target = props.item.target;
  const tick = (now) => {
    const p = Math.min(1, (now - startTime) / 2000);
    const eased = 1 - Math.pow(1 - p, 3);
    v.value = target * eased;
    if (p < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
});

onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf);
});

const formatNum = (n, { currency = false, compact = false, decimals = 0 } = {}) => {
  const abs = Math.abs(n);
  const s = currency ? "₺" : "";
  if (compact && abs >= 1e9) return s + (n / 1e9).toFixed(2) + "B";
  if (compact && abs >= 1e6) return s + (n / 1e6).toFixed(2) + "M";
  if (compact && abs >= 1e3) return s + (n / 1e3).toFixed(1) + "K";
  const fixed = n.toFixed(decimals);
  const parts = fixed.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return s + parts.join(",");
};

const display = computed(() => {
  const isBig = props.item.target > 1e6;
  return props.item.currency
    ? formatNum(v.value, { currency: true, compact: isBig, decimals: isBig ? 2 : 0 })
    : formatNum(v.value, { compact: isBig });
});
</script>

<template>
  <div class="card card-hover p-6">
    <div class="flex items-center gap-2 text-[13px] font-medium muted">
      <span class="w-2 h-2 rounded-full" :style="{ background: item.color }" />
      {{ item.label }}
    </div>
    <div class="font-bold text-[34px] leading-none tracking-[-0.03em] mt-3 num" :style="{ color: 'var(--text)' }">{{ display }}</div>
    <div class="mt-2.5 text-[13px] subtle">{{ item.sub }}</div>
  </div>
</template>
