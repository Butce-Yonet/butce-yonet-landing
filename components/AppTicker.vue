<script setup>
const props = defineProps({ stats: { type: Object, required: true } });
const { t } = useLang();

const fmt = (n, currency = false) => {
  n = n ?? 0;
  const abs = Math.abs(n);
  const s = currency ? "₺" : "";
  if (abs >= 1e9) return s + (n / 1e9).toFixed(1) + "B";
  if (abs >= 1e6) return s + (n / 1e6).toFixed(1) + "M";
  if (abs >= 1e3) return s + (n / 1e3).toFixed(1) + "K";
  return s + n.toLocaleString("tr-TR");
};

const items = computed(() => [
  { k: t.value.stats.users, v: fmt(props.stats.users) },
  { k: t.value.stats.tx, v: fmt(props.stats.tx) },
  { k: t.value.stats.volume, v: fmt(props.stats.volume, true) },
  { k: t.value.stats.subs, v: fmt(props.stats.subs) },
  { k: t.value.stats.goals, v: fmt(props.stats.goals) },
]);
</script>

<template>
  <div class="border-y" :style="{ background: 'var(--bg-alt)', borderColor: 'var(--border)' }">
    <div class="container-x py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
      <span class="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.08em] text-brand">
        <span class="live-dot" />{{ t.stats.live }}
      </span>
      <span v-for="(it, i) in items" :key="i" class="inline-flex items-baseline gap-2 text-[13.5px] muted">
        <b class="num text-[17px] font-bold tracking-tight" :style="{ color: 'var(--text)' }">{{ it.v }}</b>{{ it.k }}
      </span>
    </div>
  </div>
</template>
