<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
    <div class="container mx-auto px-4 py-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl md:text-5xl font-bold text-white mb-4">
          {{ currentChallenge?.name }}
        </h1>
        <div class="flex items-center justify-center space-x-4 text-white">
          <span>时间: {{ formatTime(timer) }}</span>
          <span>难度: {{ '🔥'.repeat(currentChallenge?.difficulty || 1) }}</span>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-2xl p-8 max-w-4xl mx-auto">
        <component
          :is="challengeComponent"
          :difficulty="currentChallenge?.difficulty"
          :config="challengeConfig"
          @success="handleSuccess"
          @failure="handleFailure"
        />
      </div>

      <div class="text-center mt-8">
        <button
          @click="goHome"
          class="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
        >
          返回首页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, defineAsyncComponent } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useChallengeStore } from '@/stores/challenge'
import { formatTime } from '@/utils'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const challengeStore = useChallengeStore()

const challengeComponents = {
  'flicker-maze': defineAsyncComponent(() => import('@/components/challenges/FlickerMaze.vue')),
  'color-trap': defineAsyncComponent(() => import('@/components/challenges/ColorTrap.vue')),
  'precision-click': defineAsyncComponent(() => import('@/components/challenges/PrecisionClick.vue')),
  'balance-drag': defineAsyncComponent(() => import('@/components/challenges/BalanceDrag.vue')),
  'rhythm-tap': defineAsyncComponent(() => import('@/components/challenges/RhythmTap.vue')),
  'memory-sequence': defineAsyncComponent(() => import('@/components/challenges/MemorySequence.vue')),
  'math-trap': defineAsyncComponent(() => import('@/components/challenges/MathTrap.vue')),
  'pattern-recognition': defineAsyncComponent(() => import('@/components/challenges/PatternRecognition.vue'))
}

const currentChallenge = ref(null)
const challengeComponent = computed(() => {
  return challengeComponents[route.params.id]
})

const challengeConfig = computed(() => {
  return challengeStore.challengeConfig
})

const timer = computed(() => {
  return challengeStore.timer
})

onMounted(() => {
  // 获取挑战配置
  const challenges = [
    {
      id: 'flicker-maze',
      name: '闪烁迷宫',
      difficulty: 3,
      config: {
        mazeSize: getDeviceType() === 'mobile' ? 8 : 12,
        flickerSpeed: 800
      }
    },
    {
      id: 'color-trap',
      name: '颜色陷阱',
      difficulty: 2,
      config: {
        colorCount: getDeviceType() === 'mobile' ? 6 : 9,
        similarity: 0.8
      }
    },
    {
      id: 'precision-click',
      name: '精准点击',
      difficulty: 4,
      config: {
        targetCount: 10,
        sizeReduction: 0.85
      }
    },
    {
      id: 'balance-drag',
      name: '平衡拖拽',
      difficulty: 3,
      config: {
        gravity: getDeviceType() === 'mobile' ? 0.3 : 0.5,
        sensitivity: 0.8
      }
    },
    {
      id: 'rhythm-tap',
      name: '节奏点击',
      difficulty: 3,
      config: {
        bpm: 120,
        tolerance: getDeviceType() === 'mobile' ? 200 : 150
      }
    },
    {
      id: 'memory-sequence',
      name: '记忆序列',
      difficulty: 4,
      config: {
        sequenceLength: getDeviceType() === 'mobile' ? 5 : 7,
        displayTime: 1000
      }
    },
    {
      id: 'math-trap',
      name: '数学陷阱',
      difficulty: 2,
      config: {
        questionCount: 10,
        timeLimit: getDeviceType() === 'mobile' ? 30000 : 20000
      }
    },
    {
      id: 'pattern-recognition',
      name: '模式识别',
      difficulty: 5,
      config: {
        patternComplexity: getDeviceType() === 'mobile' ? 3 : 5,
        timeLimit: 45000
      }
    }
  ]

  currentChallenge.value = challenges.find(c => c.id === route.params.id)
  
  if (!currentChallenge.value) {
    router.push('/')
    return
  }

  // 开始挑战
  challengeStore.startChallenge(route.params.id, currentChallenge.value.config)
})

const handleSuccess = (timeTaken) => {
  const totalTime = challengeStore.endChallenge()
  userStore.updateChallengeProgress(route.params.id, true, totalTime)
  
  alert(`🎉 恭喜完成挑战！\n用时: ${formatTime(totalTime)}\n尝试次数: ${userStore.getChallengeProgress(route.params.id).attempts}`)
  goHome()
}

const handleFailure = (reason) => {
  userStore.updateChallengeProgress(route.params.id, false, 0)
  
  if (confirm(`💢 挑战失败！\n${reason}\n\n是否重新挑战？`)) {
    challengeStore.resetChallenge()
    challengeStore.startChallenge(route.params.id, currentChallenge.value.config)
  } else {
    goHome()
  }
}

const goHome = () => {
  challengeStore.resetChallenge()
  router.push('/')
}

const getDeviceType = () => {
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}
</script>
