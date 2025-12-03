<template>
  <dialog ref="dlg" class="rounded-lg p-0 w-full max-w-md">
    <div class="bg-white rounded-lg p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold">红温指数</h2>
        <button @click="close" class="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">关闭</button>
      </div>
      <div class="text-center mb-6">
        <div class="text-5xl font-extrabold" :class="scoreClass">{{ result.score }}</div>
        <div class="mt-2 text-sm text-gray-600">越高表示越红温</div>
      </div>
      <div class="space-y-2 text-sm text-gray-700">
        <div class="flex justify-between"><span>总尝试次数</span><span>{{ result.breakdown.attempts }}</span></div>
        <div class="flex justify-between"><span>成功次数</span><span>{{ result.breakdown.successes }}</span></div>
        <div class="flex justify-between"><span>失败次数</span><span>{{ result.breakdown.failures }}</span></div>
        <div class="flex justify-between"><span>完成挑战数</span><span>{{ result.breakdown.completed }}</span></div>
        <div class="flex justify-between"><span>平均最佳用时</span><span>{{ result.breakdown.avgBestTime ? formatTime(result.breakdown.avgBestTime) : '-' }}</span></div>
      </div>
      <div class="mt-6">
        <div class="w-full bg-gray-200 h-2 rounded">
          <div class="h-2 rounded" :class="barClass" :style="{width: barWidth}"></div>
        </div>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { computeRedWarmIndex } from '@/utils'
import { formatTime } from '@/utils'

const props = defineProps({ open: { type: Boolean, default: false } })
const emit = defineEmits(['close'])

const userStore = useUserStore()
const result = computed(() => computeRedWarmIndex(userStore.challenges))
const dlg = ref(null)

const scoreClass = computed(() => {
  const s = result.value.score
  if (s < 30) return 'text-green-500'
  if (s < 60) return 'text-blue-500'
  if (s < 80) return 'text-yellow-500'
  return 'text-red-600 animate-pulse'
})

const barClass = computed(() => {
  const s = result.value.score
  if (s < 30) return 'bg-green-500'
  if (s < 60) return 'bg-blue-500'
  if (s < 80) return 'bg-yellow-500'
  return 'bg-red-600'
})

const barWidth = computed(() => `${result.value.score}%`)

const openDialog = () => { try { dlg.value?.showModal?.() } catch {} }
const close = () => { try { dlg.value?.close?.() } catch {}; emit('close') }

const onKey = (e) => { if (e.key === 'Escape') close() }

watch(() => props.open, (v) => { v ? openDialog() : close() })
onMounted(() => { if (props.open) openDialog(); window.addEventListener('keydown', onKey) })
onUnmounted(() => { window.removeEventListener('keydown', onKey) })
</script>

<style scoped>
dialog::backdrop { background: rgba(0,0,0,0.5); }
</style>
