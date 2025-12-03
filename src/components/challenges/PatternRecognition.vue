<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-4 text-xl font-semibold">找出下一个数字</div>
      <div class="flex justify-center space-x-3 mb-4">
        <div v-for="(n,i) in series" :key="i" class="w-12 h-12 flex items-center justify-center bg-gray-100 rounded text-lg">{{ n }}</div>
        <div class="w-12 h-12 flex items-center justify-center bg-yellow-100 rounded text-lg">?</div>
      </div>
      <div class="flex justify-center mb-4">
        <input v-model="answer" type="number" class="border rounded px-3 py-2 w-32" />
      </div>
      <div class="flex justify-center">
        <button @click="submit" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">确认</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  difficulty: { type: Number, default: 3 },
  config: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['success','failure'])

const complexity = props.config.patternComplexity || 3
const series = ref([])
const answer = ref('')
let rule = null

const gen = () => {
  const type = Math.random() < 0.5 ? 'arith' : 'geom'
  if (type==='arith') {
    const start = Math.floor(Math.random()*5)+2
    const step = Math.floor(Math.random()*complexity)+1
    rule = (i)=> start + step*i
  } else {
    const start = Math.floor(Math.random()*3)+2
    const ratio = Math.floor(Math.random()*complexity)+2
    rule = (i)=> start * Math.pow(ratio,i)
  }
  series.value = Array.from({length: 4}, (_,i)=> rule(i))
}

const submit = () => {
  const val = Number(answer.value)
  const ok = val === rule(4)
  if (ok) emit('success', 0)
  else emit('failure', '答案错误')
}

gen()
</script>

<style scoped>
</style>
