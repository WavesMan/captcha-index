<template>
  <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center space-x-3">
        <span class="text-3xl">{{ challenge.icon }}</span>
        <div>
          <h3 class="text-xl font-bold text-gray-800">{{ challenge.name }}</h3>
          <p class="text-sm text-gray-500">{{ challenge.category }}</p>
        </div>
      </div>
      <div class="flex items-center space-x-2">
        <div class="flex space-x-1">
          <span
            v-for="i in 5"
            :key="i"
            class="w-3 h-3 rounded-full"
            :class="i <= challenge.difficulty ? 'bg-red-500' : 'bg-gray-200'"
          />
        </div>
        <span class="text-xs text-gray-500">难度{{ challenge.difficulty }}</span>
      </div>
    </div>

    <p class="text-gray-600 mb-4">{{ challenge.description }}</p>

    <div v-if="progress.completed" class="mb-4 p-3 bg-green-50 rounded-lg">
      <div class="flex items-center justify-between">
        <span class="text-sm text-green-700">✅ 已完成</span>
        <span v-if="progress.bestTime" class="text-sm text-green-700">
          最佳时间: {{ formatTime(progress.bestTime) }}
        </span>
      </div>
      <div class="text-xs text-gray-500 mt-1">
        尝试次数: {{ progress.attempts }}
      </div>
    </div>

    <button
      @click="$emit('start', challenge.id)"
      class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
    >
      {{ progress.completed ? '再次挑战' : '开始挑战' }}
    </button>
  </div>
</template>

<script setup>
import { formatTime } from '@/utils'

defineProps({
  challenge: {
    type: Object,
    required: true
  },
  progress: {
    type: Object,
    required: true
  }
})

defineEmits(['start'])
</script>