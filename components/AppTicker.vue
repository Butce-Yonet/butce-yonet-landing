<script setup>
const props = defineProps({ stats: { type: Object, required: true } });
const { t } = useLang();

const fmt = (n, currency = false) => {
  const abs = Math.abs(n);
  const s = currency ? "₺" : "";
  if (abs >= 1e9) return s + (n / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return s + (n / 1e6).toFixed(2) + "M";
  if (abs >= 1e3) return s + (n / 1e3).toFixed(1) + "K";
  return s + n.toLocaleString("tr-TR");
};

const items = computed(() => [
  { k: t.value.stats.books,  v: fmt(props.stats.books),         c: "#10B981" },
  { k: t.value.stats.users,  v: fmt(props.stats.users),         c: "#3B82F6" },
  { k: t.value.stats.tx,     v: fmt(props.stats.tx),            c: "#A855F7" },
  { k: t.value.stats.volume, v: fmt(props.stats.volume, true),  c: "#F97316" },
]);
</script>

<template>
  <div class="py-3.5 border-y overflow-hidden whitespace-nowrap"
    :style="{ background: 'var(--bg-alt)', borderColor: 'var(--border)' }">
    <div class="max-w-[1240px] mx-auto px-6 flex flex-wrap items-center gap-x-7 gap-y-2">
      <span class="chip"><span class="live-dot" />&nbsp;{{ t.stats.live }}</span>
      <span v-for="(it, i) in items" :key="i"
        class="inline-flex items-center gap-2 text-[13px] font-mono" :style="{ color: 'var(--text-muted)' }">
        <span class="w-1.5 h-1.5 rounded-full" :style="{ background: it.c }" />
        <b class="num" :style="{ color: 'var(--text)', fontWeight: 650 }">{{ it.v }}</b>
        &nbsp;{{ it.k }}
      </span>
    </div>
  </div>
</template>
