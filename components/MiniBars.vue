<script setup>
const props = defineProps({
  data:   { type: Array,  required: true },
  height: { type: Number, default: 60 },
  color:  { type: String, default: "#10B981" },
});

const drawn = ref(false);
onMounted(() => { setTimeout(() => { drawn.value = true; }, 200); });

const max = computed(() => Math.max(...props.data));
</script>

<template>
  <div class="flex items-end gap-1" :style="{ height: height + 'px' }">
    <div v-for="(v, i) in data" :key="i"
      :style="{
        flex: 1,
        height: drawn ? `${(v / max) * 100}%` : '0%',
        background: `linear-gradient(180deg, ${color}, ${color}99)`,
        borderRadius: '3px 3px 0 0',
        transition: `height 0.9s cubic-bezier(.4,0,.2,1) ${i * 0.05}s`,
        minHeight: '2px',
      }" />
  </div>
</template>
