<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-4 text-xl font-semibold">跟随节拍点击</div>
      <div class="flex items-center justify-center">
        <div :class="indicatorClass" class="w-24 h-24 rounded-full"></div>
      </div>
      <div class="mt-6 flex justify-center">
        <button @click="tap" class="px-6 py-3 bg-indigo-600 text-white rounded hover:bg-indigo-700 touch-button">点击</button>
      </div>
      <div class="mt-4 text-center text-gray-700">{{ good }}/{{ needed }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  difficulty: { type: Number, default: 3 },
  config: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['success','failure'])

const bpm = props.config.bpm || 120
const tolerance = props.config.tolerance || 150
const needed = Math.max(5, 3 + props.difficulty)
const good = ref(0)
const lastBeat = ref(0)
const active = ref(false)
let intervalId = null

const indicatorClass = computed(() => active.value ? 'bg-green-400 animate-pulse' : 'bg-gray-300')

const start = () => {
  const interval = Math.round(60000 / bpm)
  intervalId = setInterval(() => {
    active.value = true
    lastBeat.value = performance.now()
    setTimeout(() => active.value = false, Math.min(interval-50, 300))
  }, interval)
}

const tap = () => {
  const now = performance.now()
  const diff = Math.abs(now - lastBeat.value)
  if (diff <= tolerance) {
    good.value += 1
    if (good.value >= needed) emit('success', 0)
  } else emit('failure', '节拍不准')
}

onMounted(start)
onUnmounted(() => clearInterval(intervalId))
</script>

<style scoped>
</style>
