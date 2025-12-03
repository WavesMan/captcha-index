<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-4">
        <div class="text-xl font-semibold">保持小球平衡不落地</div>
        <div class="text-sm text-gray-600">拖拽小球并让它在绿色安全区内持续停留</div>
      </div>

      <div ref="arena" class="relative w-full h-72 md:h-80 bg-gray-100 rounded overflow-hidden select-none">
        <div class="absolute rounded-full bg-green-200 border border-green-400"
             :style="safeStyle" />
        <div class="absolute rounded-full bg-purple-500 shadow-lg"
             :style="ballStyle"
             @pointerdown="onDown" />
      </div>

      <div class="mt-4 text-center text-gray-700">在安全区停留: {{ hold }}/{{ need }}s</div>
      <div class="mt-2 text-center text-gray-500">重力: {{ gravity.toFixed(2) }} | 灵敏度: {{ sensitivity.toFixed(2) }}</div>
      <div class="mt-6 flex justify-center">
        <button @click="reset" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">重新开始</button>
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

const arena = ref(null)
const ballR = ref(16)
const ball = ref({ x: 40, y: 40, vx: 0, vy: 0 })
const safe = ref({ x: 0, y: 0, r: 40 })
const dragging = ref(false)
const hold = ref(0)
const need = Math.max(2, 2 + Math.floor(props.difficulty))
let rafId = null

const gravity = props.config.gravity ?? 0.4
const sensitivity = props.config.sensitivity ?? 0.8

const safeStyle = computed(() => ({
  width: `${safe.value.r*2}px`, height: `${safe.value.r*2}px`,
  left: `${safe.value.x-safe.value.r}px`, top: `${safe.value.y-safe.value.r}px`
}))

const ballStyle = computed(() => ({
  width: `${ballR.value*2}px`, height: `${ballR.value*2}px`,
  left: `${ball.value.x-ballR.value}px`, top: `${ball.value.y-ballR.value}px`,
  touchAction: 'none', cursor: 'grab'
}))

const inSafe = () => {
  const dx = ball.value.x - safe.value.x
  const dy = ball.value.y - safe.value.y
  return Math.sqrt(dx*dx+dy*dy) <= (safe.value.r - ballR.value)
}

const reset = () => {
  hold.value = 0
  ball.value = { x: safe.value.x, y: Math.max(20, safe.value.y-60), vx: 0, vy: 0 }
}

const onDown = (e) => {
  dragging.value = true
}

const onMove = (e) => {
  if (!dragging.value) return
  const rect = arena.value.getBoundingClientRect()
  const px = (e.clientX ?? e.touches?.[0]?.clientX) - rect.left
  const py = (e.clientY ?? e.touches?.[0]?.clientY) - rect.top
  ball.value.x = Math.min(rect.width-ballR.value, Math.max(ballR.value, px))
  ball.value.y = Math.min(rect.height-ballR.value, Math.max(ballR.value, py))
}

const onUp = () => { dragging.value = false }

const step = () => {
  const el = arena.value
  if (!el) return
  const w = el.clientWidth
  const h = el.clientHeight
  ball.value.vy += gravity
  if (!dragging.value) {
    ball.value.x += ball.value.vx
    ball.value.y += ball.value.vy
  } else {
    ball.value.vx *= 0.9
    ball.value.vy *= 0.6
  }

  // 边界
  if (ball.value.x < ballR.value) { ball.value.x = ballR.value; ball.value.vx *= -0.3 }
  if (ball.value.x > w-ballR.value) { ball.value.x = w-ballR.value; ball.value.vx *= -0.3 }
  if (ball.value.y < ballR.value) { ball.value.y = ballR.value; ball.value.vy = 0 }
  if (ball.value.y > h-ballR.value) { emit('failure','小球掉落'); cancelAnimationFrame(rafId); return }

  // 计时
  if (inSafe()) {
    hold.value += 0.016 * sensitivity
    if (hold.value >= need) { emit('success', 0); cancelAnimationFrame(rafId); return }
  }

  rafId = requestAnimationFrame(step)
}

onMounted(() => {
  const rect = arena.value.getBoundingClientRect()
  safe.value = { x: rect.width/2, y: rect.height/2, r: Math.max(40, 50 - props.difficulty*4) }
  ball.value = { x: safe.value.x, y: Math.max(ballR.value+4, safe.value.y-80), vx: 0, vy: 0 }
  arena.value.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  rafId = requestAnimationFrame(step)
})

onUnmounted(() => {
  arena.value?.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<style scoped>
</style>
