<script setup>
const props = defineProps({ compact: { type: Boolean, default: false } });

const hoverIdx = ref(null);
const drawn = ref(false);

onMounted(() => {
  setTimeout(() => { drawn.value = true; }, 100);
});

const { lang } = useLang();
const months = computed(() => lang.value === "en"
  ? ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  : ["Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"]);
const income  = [32400, 35200, 38800, 36100, 42600, 48200];
const expense = [24800, 27100, 25600, 29400, 28900, 31500];

const W = 560;
const H = props.compact ? 220 : 280;
const pad = { l: 40, r: 20, t: 20, b: 30 };
const IW = W - pad.l - pad.r;
const IH = H - pad.t - pad.b;
const MAX = 55000, MIN = 0;

const x = (i) => pad.l + (IW * i) / (6 - 1);
const y = (v) => pad.t + IH - ((v - MIN) / (MAX - MIN)) * IH;
const linePath = (arr) => arr.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`).join(" ");
const areaPath = (arr) => `${linePath(arr)} L ${x(arr.length - 1)} ${pad.t + IH} L ${x(0)} ${pad.t + IH} Z`;

const tooltipX = computed(() =>
  hoverIdx.value !== null ? Math.min(x(hoverIdx.value) + 10, W - 140) : 0
);

const gridRows = [0, 1, 2, 3, 4];
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" style="width: 100%; height: auto; display: block"
    @mouseleave="hoverIdx = null">
    <defs>
      <linearGradient id="incomeGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%"   stop-color="#10B981" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#10B981" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="expenseGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%"   stop-color="#F43F5E" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#F43F5E" stop-opacity="0" />
      </linearGradient>
    </defs>

    <line v-for="i in gridRows" :key="'g'+i"
      :x1="pad.l" :x2="W - pad.r"
      :y1="pad.t + (IH * i) / 4" :y2="pad.t + (IH * i) / 4"
      stroke="var(--border)" stroke-dasharray="3 4" />
    <text v-for="i in gridRows" :key="'l'+i"
      :x="pad.l - 6" :y="pad.t + (IH * i) / 4 + 4"
      text-anchor="end" font-size="10" fill="var(--text-subtle)" font-family="Inter, sans-serif">
      {{ (MAX - ((MAX - MIN) / 4) * i) / 1000 }}k
    </text>
    <text v-for="(m, i) in months" :key="'m'+i"
      :x="x(i)" :y="H - 10"
      text-anchor="middle" font-size="11" fill="var(--text-muted)" font-family="Inter, sans-serif">{{ m }}</text>

    <path :d="areaPath(income)" fill="url(#incomeGrad)"
      :style="{ clipPath: drawn ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: 'clip-path 1.6s cubic-bezier(.4,0,.2,1)' }" />
    <path :d="areaPath(expense)" fill="url(#expenseGrad)"
      :style="{ clipPath: drawn ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: 'clip-path 1.8s cubic-bezier(.4,0,.2,1) .1s' }" />
    <path :d="linePath(income)" fill="none" stroke="#10B981" stroke-width="2.5"
      stroke-linejoin="round" stroke-linecap="round"
      stroke-dasharray="1400" :stroke-dashoffset="drawn ? 0 : 1400"
      :style="{ transition: 'stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)' }" />
    <path :d="linePath(expense)" fill="none" stroke="#F43F5E" stroke-width="2.5"
      stroke-linejoin="round" stroke-linecap="round"
      stroke-dasharray="1400" :stroke-dashoffset="drawn ? 0 : 1400"
      :style="{ transition: 'stroke-dashoffset 1.8s cubic-bezier(.4,0,.2,1) .1s' }" />

    <g v-for="(_, i) in months" :key="'dot'+i">
      <rect :x="x(i) - IW / (6 - 1) / 2" :y="pad.t"
        :width="IW / (6 - 1)" :height="IH"
        fill="transparent" style="cursor: crosshair"
        @mouseenter="hoverIdx = i" />
      <circle :cx="x(i)" :cy="y(income[i])"  :r="hoverIdx === i ? 5 : 3" fill="#fff" stroke="#10B981" stroke-width="2" />
      <circle :cx="x(i)" :cy="y(expense[i])" :r="hoverIdx === i ? 5 : 3" fill="#fff" stroke="#F43F5E" stroke-width="2" />
    </g>

    <g v-if="hoverIdx !== null">
      <line :x1="x(hoverIdx)" :x2="x(hoverIdx)" :y1="pad.t" :y2="pad.t + IH"
        stroke="var(--border-strong)" stroke-dasharray="2 3" />
      <g :transform="`translate(${tooltipX}, ${pad.t + 10})`">
        <rect width="130" height="58" rx="8" fill="var(--surface)" stroke="var(--border)" />
        <text x="10" y="16" font-size="10" fill="var(--text-muted)" font-family="Inter, sans-serif">{{ months[hoverIdx] }} 2026</text>
        <circle cx="14" cy="32" r="3" fill="#10B981" />
        <text x="22" y="35" font-size="11" fill="var(--text)" font-family="Inter, sans-serif">₺{{ (income[hoverIdx] / 1000).toFixed(1) }}k</text>
        <circle cx="14" cy="48" r="3" fill="#F43F5E" />
        <text x="22" y="51" font-size="11" fill="var(--text)" font-family="Inter, sans-serif">₺{{ (expense[hoverIdx] / 1000).toFixed(1) }}k</text>
      </g>
    </g>
  </svg>
</template>
