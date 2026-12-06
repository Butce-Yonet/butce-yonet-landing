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

const items = computed(() => {
  const s = t.value.stats;
  const d = props.stats;
  return [
    { key: "users", label: s.users, target: d.users, color: "var(--info)", sub: fmtNew(d.newUsers, s.this_month) },
    { key: "tx", label: s.tx, target: d.tx, color: "var(--primary)", sub: fmtNew(d.newTx, s.last_month) },
    { key: "volume", label: s.volume, target: d.volume, color: "var(--text)", sub: s.live_api, currency: true },
    { key: "income", label: s.income, target: d.income, color: "var(--income)", sub: s.all_time, currency: true },
    { key: "expense", label: s.expense, target: d.expense, color: "var(--expense)", sub: s.all_time, currency: true },
    { key: "subs", label: s.subs, target: d.subs, color: "var(--warning)", sub: fmtNew(d.newSubs, s.this_month) },
    { key: "goals", label: s.goals, target: d.goals, color: "var(--saving)", sub: fmtNew(d.newGoals, s.this_month) },
    { key: "recurring", label: s.recurring, target: d.recurring, color: "var(--info)", sub: s.all_time },
    {
      key: "goalSavings", label: s.goal_savings, target: d.goalSavings, color: "var(--saving)", currency: true,
      sub: `${s.avg} ₺${(d.avgGoalSavings ?? 0).toLocaleString("tr-TR", { maximumFractionDigits: 0 })}`,
    },
  ];
});
</script>

<template>
  <section id="stats" ref="sectionRef" class="section" :style="{ background: 'var(--bg-alt)' }">
    <div class="container-x">
      <div class="flex justify-between items-end flex-wrap gap-5 mb-10">
        <div>
          <span class="eyebrow">{{ t.stats.eyebrow }}</span>
          <h2 class="h-section mt-4">{{ t.stats.title }}</h2>
          <p class="lead mt-3 max-w-[560px]">{{ t.stats.sub }}</p>
        </div>
        <span class="chip"><span class="live-dot" />{{ t.stats.live }} · API</span>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard v-for="item in items" :key="item.key" :item="item" :start="inView" />
      </div>
    </div>
  </section>
</template>
