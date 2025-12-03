<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-4 text-xl font-semibold">快速计算</div>
      <div class="text-center mb-4 text-2xl">{{ a }} {{ op }} {{ b }} = ?</div>
      <div class="flex justify-center mb-4">
        <input v-model="ans" type="number" class="border rounded px-3 py-2 w-40" />
      </div>
      <div class="flex justify-center">
        <button @click="submit" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">确认</button>
      </div>
      <div class="mt-4 text-center text-gray-700">{{ correct }}/{{ total }} 错误 {{ wrong }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  difficulty: { type: Number, default: 2 },
  config: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['success','failure'])

const total = props.config.questionCount || 10
const limit = props.config.timeLimit || 30000
const ops = ['+','-','×','÷']
const a = ref(0)
const b = ref(0)
const op = ref('+')
const ans = ref('')
const correct = ref(0)
const wrong = ref(0)
const startAt = performance.now()

const next = () => {
  op.value = ops[Math.floor(Math.random()*ops.length)]
  const base = 10 + props.difficulty*10
  a.value = Math.floor(Math.random()*base)
  b.value = Math.max(1, Math.floor(Math.random()*base))
  ans.value = ''
}

const evalv = () => {
  switch(op.value){
    case '+': return a.value + b.value
    case '-': return a.value - b.value
    case '×': return a.value * b.value
    default: return Math.floor(a.value / b.value)
  }
}

const submit = () => {
  if (performance.now() - startAt > limit) return emit('failure','超时')
  const val = Number(ans.value)
  const expect = evalv()
  if (val === expect) {
    correct.value += 1
    if (correct.value >= total) emit('success', 0)
    else next()
  } else {
    wrong.value += 1
    if (wrong.value >= 3) emit('failure','错误过多')
    else next()
  }
}

next()
</script>

<style scoped>
</style>
