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
  <div class="relative overflow-hidden rounded-2xl p-6 card-surface transition hover:-translate-y-0.5 hover:shadow-soft">
    <div class="absolute top-0 right-0 w-20 h-20"
      :style="{ background: `radial-gradient(circle at top right, ${item.tint}, transparent 70%)` }" />
    <div class="text-[12.5px] uppercase tracking-[0.1em] font-mono font-semibold" :style="{ color: 'var(--text-muted)' }">
      {{ item.label }}
    </div>
    <div class="font-display font-bold text-[40px] leading-none tracking-[-0.025em] mt-2.5 num"
      :style="{ color: item.color }">{{ display }}</div>
    <div class="mt-2 text-[13px]" :style="{ color: 'var(--text-muted)' }">{{ item.sub }}</div>
  </div>
</template>
