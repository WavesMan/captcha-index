<template>
  <div class="challenge-container">
    <div class="challenge-content relative">
      <div class="text-center mb-4 text-xl font-semibold">点击目标</div>
      <div class="relative w-full h-64 md:h-80">
        <div v-if="active"
          :style="targetStyle"
          class="absolute rounded-full bg-pink-500 shadow-lg"
          @click="hit" />
      </div>
      <div class="mt-4 text-center text-gray-700">{{ hits }}/{{ total }}</div>
      <div class="mt-6 flex justify-center">
        <button @click="restart" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">重新开始</button>
      </div>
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

const total = props.config.targetCount || 10
const reduction = props.config.sizeReduction || 0.85
const active = ref(false)
const size = ref(80)
const pos = ref({ x: 100, y: 100 })
const hits = ref(0)
let timer = null

const targetStyle = computed(() => ({
  width: `${size.value}px`, height: `${size.value}px`,
  left: `${pos.value.x}px`, top: `${pos.value.y}px`
}))

const spawn = () => {
  size.value = Math.max(24, Math.floor(80 - props.difficulty*8))
  pos.value = {
    x: Math.floor(Math.random() * (600 - size.value)),
    y: Math.floor(Math.random() * (240 - size.value))
  }
  active.value = true
  scheduleShrink()
}

const scheduleShrink = () => {
  clearInterval(timer)
  timer = setInterval(() => {
    size.value = Math.floor(size.value * reduction)
    if (size.value < 16) fail('未点击到目标')
  }, 500)
}

const hit = () => {
  clearInterval(timer)
  active.value = false
  hits.value += 1
  if (hits.value >= total) emit('success', 0)
  else spawn()
}

const fail = (r) => {
  clearInterval(timer)
  active.value = false
  emit('failure', r)
}

const restart = () => {
  clearInterval(timer)
  hits.value = 0
  spawn()
}

onMounted(spawn)
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
</style>
