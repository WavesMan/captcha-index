<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-800">
        欢迎来到红温挑战！
      </h2>
      <p class="text-gray-600 mb-6 text-center">
        请输入你的昵称开始挑战之旅
      </p>
      <div class="space-y-4">
        <input
          v-model="username"
          type="text"
          placeholder="输入你的昵称"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          @keyup.enter="submitUsername"
        />
        <button
          @click="submitUsername"
          :disabled="!username.trim()"
          class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          开始挑战
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { generateId } from '@/utils'

const emit = defineEmits(['close'])

const userStore = useUserStore()
const username = ref('')

const submitUsername = () => {
  if (!username.value.trim()) return

  const newUser = {
    userId: generateId(),
    username: username.value.trim(),
    createdAt: Date.now(),
    lastActive: Date.now(),
    challenges: {}
  }

  userStore.setUserData(newUser)
}
</script>