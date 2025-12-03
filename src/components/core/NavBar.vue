<template>
  <header class="w-full bg-gradient-to-r from-purple-700 to-pink-600 text-white shadow">
    <div class="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between">
      <div class="font-bold tracking-wide">红温挑战</div>
      <nav class="flex items-center space-x-3 flex-wrap">
        <a v-for="(link,idx) in links" :key="idx" :href="link.href" target="_blank" rel="noopener"
           class="px-3 py-1 rounded hover:bg-white/10 text-sm">
          {{ link.title }}
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup>
const env = import.meta.env
const links = []
for (let i=1;i<=5;i++) {
  const title = env[`VITE_URL${i}_TITTLE`] || env[`VITE_URL${i}_TITLE`]
  const href = env[`VITE_URL${i}`]
  if (title && href) links.push({ title, href })
}
</script>

<style scoped>
</style>
