<template>
  <div id="app" class="min-h-screen flex flex-col">
    <NavBar />
    <router-view class="flex-1" />
    <IcpBadge />
  </div>
</template>

<script setup>
import NavBar from '@/components/core/NavBar.vue'
import IcpBadge from '@/components/core/IcpBadge.vue'
</script>

<style>
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
