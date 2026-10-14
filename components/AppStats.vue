<script setup>
const props = defineProps({ stats: { type: Object, required: true } });
const { t } = useLang();

const sectionRef = ref(null);
const inView = ref(false);
let observer = null;

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        inView.value = true;
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  observer.observe(sectionRef.value);
});

onUnmounted(() => observer?.disconnect());

const fmtNew = (n, period) => {
  if (n === undefined || n === null) return period;
  const sign = n >= 0 ? "+" : "";
  return `${sign}${n.toLocaleString("tr-TR")} ${period}`;
};

const items = computed(() => [
  { key: "books",   label: t.value.stats.books,   target: props.stats.books,   color: "#10B981", tint: "var(--primary-50)",   sub: fmtNew(props.stats.newBooks, t.value.stats.this_month) },
  { key: "users",   label: t.value.stats.users,   target: props.stats.users,   color: "#3B82F6", tint: "var(--info-50)",      sub: fmtNew(props.stats.newUsers, t.value.stats.this_month) },
  { key: "tx",      label: t.value.stats.tx,      target: props.stats.tx,      color: "#A855F7", tint: "var(--secondary-50)", sub: fmtNew(props.stats.newTx,    t.value.stats.last_month) },
  { key: "volume",  label: t.value.stats.volume,  target: props.stats.volume,  color: "#F97316", tint: "var(--accent-50)",    sub: t.value.stats.live_api, currency: true },
  { key: "income",  label: t.value.stats.income,  target: props.stats.income,  color: "#10B981", tint: "var(--primary-50)",   sub: t.value.stats.all_time, currency: true },
  { key: "expense", label: t.value.stats.expense, target: props.stats.expense, color: "#EF4444", tint: "var(--danger-50)",    sub: t.value.stats.all_time, currency: true },
  { key: "subs",      label: t.value.stats.subs,      target: props.stats.subs,      color: "#3B82F6", tint: "var(--info-50)",      sub: fmtNew(props.stats.newSubs,  t.value.stats.this_month) },
  { key: "goals",     label: t.value.stats.goals,     target: props.stats.goals,     color: "#A855F7", tint: "var(--secondary-50)", sub: fmtNew(props.stats.newGoals, t.value.stats.this_month) },
  { key: "recurring", label: t.value.stats.recurring, target: props.stats.recurring, color: "#F97316", tint: "var(--accent-50)",    sub: t.value.stats.all_time },
  { key: "goalSavings", label: t.value.stats.goal_savings, target: props.stats.goalSavings, color: "#10B981", tint: "var(--primary-50)", sub: `${t.value.stats.avg} ₺${(props.stats.avgGoalSavings ?? 0).toLocaleString("tr-TR", { maximumFractionDigits: 2 })}`, currency: true },
]);
</script>

<template>
  <section id="stats" ref="sectionRef" class="py-24" :style="{ background: 'var(--bg-alt)' }">
    <div class="max-w-[1240px] mx-auto px-6">
      <div class="flex justify-between items-end flex-wrap gap-5 mb-10">
        <div>
          <span class="eyebrow">{{ t.stats.eyebrow }}</span>
          <h2 class="font-display font-bold mt-2.5 tracking-[-0.022em]" style="font-size: clamp(28px, 3.6vw, 44px)">
            {{ t.stats.title }}
          </h2>
          <p class="mt-2.5 text-[18px] leading-[1.55] max-w-[560px]" :style="{ color: 'var(--text-muted)' }">
            {{ t.stats.sub }}
          </p>
        </div>
        <span class="chip"><span class="live-dot" />&nbsp;{{ t.stats.live }} · API</span>
      </div>
      <div class="grid gap-4" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))">
        <StatCard v-for="item in items" :key="item.key" :item="item" :start="inView" />
      </div>
    </div>
  </section>
</template>
