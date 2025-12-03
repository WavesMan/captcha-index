<template>
  <footer v-if="show" class="w-full">
    <div class="mx-auto max-w-5xl px-4 py-2 rounded-md shadow bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm flex items-center justify-center space-x-3">
      <a v-if="icp" :href="icpLink" target="_blank" rel="noopener" class="hover:underline flex items-center space-x-1">
        <span>ICP备案号</span>
        <span class="font-semibold">{{ icp }}</span>
      </a>
      <span v-if="icp && mps" class="opacity-70">|</span>
      <a v-if="mps" :href="mpsLink" target="_blank" rel="noopener" class="hover:underline flex items-center space-x-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M12 2l7 4v5c0 5-3.8 9.1-7 11-3.2-1.9-7-6-7-11V6l7-4z"/></svg>
        <span>公网安备</span>
        <span class="font-semibold">{{ mps }}</span>
      </a>
    </div>
  </footer>
  <div v-else></div>
  </template>

<script setup>
import { computed } from 'vue'

const icp = import.meta.env.VITE_ICP_NUMBER || ''
const icpLink = import.meta.env.VITE_ICP_LINK || 'https://beian.miit.gov.cn/'
const mps = import.meta.env.VITE_MPS_NUMBER || ''
const mpsLink = import.meta.env.VITE_MPS_LINK || (mps ? `https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=${encodeURIComponent(mps)}` : '')

const show = computed(() => Boolean(icp || mps))
</script>

<style scoped>
</style>
