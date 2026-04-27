<script setup>
const props = defineProps({
  size:        { type: Number, default: 160 },
  data:        { type: Array,  required: true },
  centerLabel: { type: String, default: "Toplam" },
  centerValue: { type: String, default: "₺63.7k" },
});

const drawn = ref(false);
onMounted(() => { setTimeout(() => { drawn.value = true; }, 150); });

const cx = computed(() => props.size / 2);
const cy = computed(() => props.size / 2);
const r  = computed(() => props.size / 2 - 14);
const ir = computed(() => r.value - 22);

const segments = computed(() => {
  const total = props.data.reduce((s, d) => s + d.v, 0);
  let angle = -Math.PI / 2;
  return props.data.map((d) => {
    const frac = d.v / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const p0x = cx.value + Math.cos(a0) * r.value;
    const p0y = cy.value + Math.sin(a0) * r.value;
    const p1x = cx.value + Math.cos(a1) * r.value;
    const p1y = cy.value + Math.sin(a1) * r.value;
    const i1x = cx.value + Math.cos(a1) * ir.value;
    const i1y = cy.value + Math.sin(a1) * ir.value;
    const i0x = cx.value + Math.cos(a0) * ir.value;
    const i0y = cy.value + Math.sin(a0) * ir.value;
    return {
      path: `M ${p0x} ${p0y} A ${r.value} ${r.value} 0 ${large} 1 ${p1x} ${p1y} L ${i1x} ${i1y} A ${ir.value} ${ir.value} 0 ${large} 0 ${i0x} ${i0y} Z`,
      color: d.c,
    };
  });
});
</script>

<template>
  <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size">
    <path v-for="(seg, i) in segments" :key="i"
      :d="seg.path" :fill="seg.color"
      :opacity="drawn ? 1 : 0"
      :style="{ transition: `opacity 0.6s ease ${i * 0.08}s` }" />
    <text :x="cx" :y="cy - 4" text-anchor="middle" font-size="11"
      fill="var(--text-muted)" font-family="var(--font-mono)">{{ centerLabel }}</text>
    <text :x="cx" :y="cy + 14" text-anchor="middle" font-size="16" font-weight="700"
      fill="var(--text)" font-family="var(--font-display)">{{ centerValue }}</text>
  </svg>
</template>
