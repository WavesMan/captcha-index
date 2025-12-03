<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
    <div class="container mx-auto px-4 py-8">
      <header class="text-center mb-8">
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-4">
          🔥 红温挑战 🔥
        </h1>
        <p class="text-xl text-gray-300 mb-4">
          娱乐向人机验证挑战平台
        </p>
        <div v-if="!userStore.isNewUser" class="flex items-center justify-center space-x-4">
          <span class="text-lg text-yellow-300">欢迎回来，{{ userStore.username }}！</span>
          <button @click="showIndex=true" class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">查看红温指数</button>
        </div>
      </header>

      <UsernameModal v-if="userStore.isNewUser" />
      <RedWarmIndex v-if="showIndex" :open="showIndex" @close="showIndex=false" />

      <main v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ChallengeCard
          v-for="challenge in challenges"
          :key="challenge.id"
          :challenge="challenge"
          :progress="userStore.getChallengeProgress(challenge.id)"
          @start="startChallenge"
        />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import UsernameModal from '@/components/UsernameModal.vue'
import ChallengeCard from '@/components/ChallengeCard.vue'
import RedWarmIndex from '@/components/user/RedWarmIndex.vue'

const router = useRouter()
const userStore = useUserStore()
const showIndex = ref(false)

// 加载用户数据
userStore.loadFromCookie()

const challenges = ref([
  {
    id: 'flicker-maze',
    name: '闪烁迷宫',
    description: '在闪烁的背景中找到正确路径',
    difficulty: 3,
    category: '视觉挑战',
    icon: '🌀'
  },
  {
    id: 'color-trap',
    name: '颜色陷阱',
    description: '在相似颜色中找出正确答案',
    difficulty: 2,
    category: '视觉挑战',
    icon: '🎨'
  },
  {
    id: 'precision-click',
    name: '精准点击',
    description: '点击越来越小的目标',
    difficulty: 4,
    category: '精度挑战',
    icon: '🎯'
  },
  {
    id: 'balance-drag',
    name: '平衡拖拽',
    description: '保持小球平衡不落地',
    difficulty: 3,
    category: '精度挑战',
    icon: '⚖️'
  },
  {
    id: 'rhythm-tap',
    name: '节奏点击',
    description: '按照节奏点击屏幕',
    difficulty: 3,
    category: '节奏挑战',
    icon: '🎵'
  },
  {
    id: 'memory-sequence',
    name: '记忆序列',
    description: '记住并复现图案序列',
    difficulty: 4,
    category: '记忆挑战',
    icon: '🧠'
  },
  {
    id: 'math-trap',
    name: '数学陷阱',
    description: '简单但容易出错的算术题',
    difficulty: 2,
    category: '认知挑战',
    icon: '🔢'
  },
  {
    id: 'pattern-recognition',
    name: '模式识别',
    description: '找出隐藏的规律',
    difficulty: 5,
    category: '认知挑战',
    icon: '🔍'
  }
])

const startChallenge = (challengeId) => {
  router.push(`/challenge/${challengeId}`)
}
</script>
