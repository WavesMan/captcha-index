<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-4 text-xl font-semibold">记住并复现序列</div>
      <div class="grid grid-cols-4 gap-2 mb-6">
        <button v-for="(c,i) in palette" :key="i" :style="{background:c}"
          class="h-14 rounded focus:outline-none"
          @click="pick(i)" />
      </div>
      <div class="flex space-x-2 justify-center">
        <div v-for="(i,idx) in sequence" :key="idx" :class="boxClass(idx)" class="w-6 h-6 rounded"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  difficulty: { type: Number, default: 3 },
  config: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['success','failure'])

const palette = ['#ef4444','#22c55e','#3b82f6','#f59e0b','#06b6d4','#a78bfa','#ec4899','#10b981']
const length = props.config.sequenceLength || (props.difficulty + 3)
const displayTime = props.config.displayTime || 800
const sequence = ref([])
const input = ref([])
const showing = ref(true)

const gen = () => {
  input.value = []
  sequence.value = Array.from({length}, () => Math.floor(Math.random()*Math.min(8, palette.length)))
  showing.value = true
  let idx = 0
  const timer = setInterval(() => {
    idx += 1
    if (idx>=length) { clearInterval(timer); showing.value = false }
  }, displayTime)
}

const pick = (i) => {
  if (showing.value) return
  input.value.push(i)
  if (input.value.length === length) {
    const ok = input.value.every((v,idx)=>v===sequence.value[idx])
    if (ok) emit('success', 0)
    else emit('failure', '序列错误')
  }
}

const boxClass = (idx) => {
  if (showing.value) return 'bg-yellow-300'
  return input.value[idx]===sequence.value[idx] ? 'bg-green-400' : 'bg-gray-300'
}

onMounted(gen)
</script>

<style scoped>
</style>
