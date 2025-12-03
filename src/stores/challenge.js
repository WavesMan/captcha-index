import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useChallengeStore = defineStore('challenge', () => {
  const currentChallenge = ref(null)
  const challengeConfig = ref({})
  const timer = ref(0)
  const isActive = ref(false)
  let rafId = null

  const startTimer = () => {
    const start = performance.now()
    const step = (t) => {
      if (!isActive.value) return
      timer.value = Math.floor(t - start)
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
  }

  const startChallenge = (challengeId, config = {}) => {
    currentChallenge.value = challengeId
    challengeConfig.value = config
    timer.value = 0
    isActive.value = true
    startTimer()
    try { sessionStorage.setItem('challenge_state', JSON.stringify({ id: challengeId, config, t: Date.now() })) } catch {}
  }

  const endChallenge = () => {
    isActive.value = false
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    try { sessionStorage.removeItem('challenge_state') } catch {}
    const timeTaken = timer.value
    return timeTaken
  }

  const resetChallenge = () => {
    currentChallenge.value = null
    challengeConfig.value = {}
    timer.value = 0
    isActive.value = false
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    try { sessionStorage.removeItem('challenge_state') } catch {}
  }

  return {
    currentChallenge,
    challengeConfig,
    timer,
    isActive,
    startTimer,
    startChallenge,
    endChallenge,
    resetChallenge
  }
})
