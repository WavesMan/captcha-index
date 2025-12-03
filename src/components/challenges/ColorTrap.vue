<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-4">
        <div class="text-xl font-semibold">找出不同的色块</div>
      </div>
      <div class="grid gap-2" :style="gridStyle">
        <button v-for="(c,i) in colors" :key="i" :style="{background:c}"
          class="h-12 md:h-16 rounded touch-button focus:outline-none"
          @click="onPick(i)" />
      </div>
      <div class="mt-6 flex justify-center">
        <button @click="reset" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">重新生成</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  difficulty: { type: Number, default: 2 },
  config: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['success','failure'])

const count = ref(props.config.colorCount || 9)
const targetIndex = ref(0)
const baseColor = ref('#3b82f6')
const colors = ref([])

const gridStyle = computed(() => {
  const cols = Math.ceil(Math.sqrt(count.value))
  return { gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }
})

const toHsl = (hex) => {
  const h = hex.replace('#','')
  const r = parseInt(h.substring(0,2),16)/255
  const g = parseInt(h.substring(2,4),16)/255
  const b = parseInt(h.substring(4,6),16)/255
  const max = Math.max(r,g,b), min = Math.min(r,g,b)
  let h1, s, l = (max+min)/2
  if (max===min) { h1=0; s=0 } else {
    const d = max-min
    s = l>0.5 ? d/(2-max-min) : d/(max+min)
    switch(max){
      case r: h1=(g-b)/d+(g<b?6:0); break
      case g: h1=(b-r)/d+2; break
      default: h1=(r-g)/d+4
    }
    h1/=6
  }
  return [Math.round(h1*360), Math.round(s*100), Math.round(l*100)]
}

const fromHsl = (h,s,l) => `hsl(${h}, ${s}%, ${l}%)`

const gen = () => {
  const base = props.config.base || baseColor.value
  const [h,s,l] = toHsl(base)
  const diff = Math.max(6, Math.floor((100 - (props.config.similarity||80)) / 2) + (props.difficulty*2))
  targetIndex.value = Math.floor(Math.random()*count.value)
  const arr = []
  for (let i=0;i<count.value;i++) {
    if (i===targetIndex.value) arr.push(fromHsl(h, s, Math.min(95, l+diff)))
    else arr.push(fromHsl(h, s, l))
  }
  colors.value = arr
}

const onPick = (i) => {
  if (i===targetIndex.value) emit('success', 0)
  else emit('failure', '选择错误')
}

const reset = () => gen()

onMounted(gen)
</script>

<style scoped>
</style>
